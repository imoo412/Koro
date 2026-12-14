// Kōro : agenda partagé avec Google Agenda (ou Apple Calendrier, Outlook).
//   GET  ?t=JETON&k=all|class|exam|hw|other → flux iCal privé de l'élève (Google l'interroge tout seul)
//   POST { action: "token", tz, rotate }     → crée (ou change) le jeton secret de l'élève connecté
//   POST { action: "fetch", url }            → lit l'adresse iCal secrète d'un agenda Google pour l'importer dans Kōro
// À déployer SANS vérification JWT (Google n'envoie pas de jeton) :
//   supabase functions deploy calendar --no-verify-jwt
// Les appels POST vérifient eux-mêmes la session de l'élève.
import { createClient } from "npm:@supabase/supabase-js@2";

const CORS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
};
const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { ...CORS, "Content-Type": "application/json" } });
const admin = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!);

// Adresses d'agenda qu'on accepte de lire (jamais une adresse interne ou quelconque)
const OK_HOSTS = [/^calendar\.google\.com$/, /^outlook\.(live|office365)\.com$/, /^p\d+-caldav\.icloud\.com$/, /(^|\.)icloud\.com$/];

type Ev = { id: string; t?: string; l?: string; s: string; e: string; r?: string; iv?: number; u?: string; ex?: string[]; ty?: string; n?: string; cl?: { t: string; d?: boolean }[]; lk?: string; src?: string };
type Task = { id: string; t: string; d?: string; tm?: string; st?: string; sj?: string; n?: string };

const parse = (v: unknown) => { try { return typeof v === "string" ? JSON.parse(v) : v; } catch (_) { return null; } };
const esc = (s: string) => String(s || "").replace(/\\/g, "\\\\").replace(/;/g, "\;").replace(/,/g, "\\,").replace(/\r?\n/g, "\\n");
const loc = (s: string) => s.replace(/[-:]/g, "").slice(0, 13) + "00"; // 2026-12-14T08:30 → 20261214T083000
const day = (s: string) => s.replace(/-/g, "").slice(0, 8);
const stamp = new Date().toISOString().replace(/[-:]/g, "").replace(/\.\d+/, "");
// Lignes de 75 octets max, comme le veut la norme iCal
const fold = (line: string) => {
  const out: string[] = []; let cur = "";
  for (const ch of line) {
    if (new TextEncoder().encode(cur + ch).length > (out.length ? 74 : 75)) { out.push(cur); cur = ch; } else cur += ch;
  }
  out.push(cur); return out.join("\r\n ");
};
const kindOf = (ty?: string) => ty === "class" ? "class" : ty === "exam" ? "exam" : ty === "hw" ? "hw" : "other";
const NAMES: Record<string, string> = { all: "Kōro", class: "Kōro · Cours", exam: "Kōro · Examens", hw: "Kōro · Devoirs", other: "Kōro · Révisions et perso" };

function buildICS(data: Record<string, unknown>, k: string, tz: string) {
  const cal = parse(data.cal) || {}, todo = parse(data.todo) || {}, subj = parse(data.subj) || {};
  const sname = new Map<string, string>((subj.list || []).map((s: { id: string; n: string }) => [s.id, s.n]));
  const L = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Koro//Agenda//FR", "CALSCALE:GREGORIAN", "METHOD:PUBLISH",
    `X-WR-CALNAME:${esc(NAMES[k] || "Kōro")}`, `X-WR-TIMEZONE:${tz}`, "REFRESH-INTERVAL;VALUE=DURATION:PT6H", "X-PUBLISHED-TTL:PT6H"];
  for (const ev of (cal.ev || []) as Ev[]) {
    if (!ev.s || !ev.e || ev.src === "gcal") continue; // on ne renvoie pas à Google ce qui vient de Google
    if (k !== "all" && kindOf(ev.ty) !== k) continue;
    const sub = ev.lk && ev.lk.startsWith("s:") ? sname.get(ev.lk.slice(2)) : "";
    L.push("BEGIN:VEVENT", `UID:${ev.id}@koroapp.fr`, `DTSTAMP:${stamp}`,
      `DTSTART;TZID=${tz}:${loc(ev.s)}`, `DTEND;TZID=${tz}:${loc(ev.e)}`, fold(`SUMMARY:${esc(ev.t || "—")}`));
    if (ev.l) L.push(fold(`LOCATION:${esc(ev.l)}`));
    const list = (ev.cl || []).map((c) => (c.d ? "☑ " : "☐ ") + c.t).join("\n");
    const d = [sub, ev.n, list].filter(Boolean).join("\n");
    if (d) L.push(fold(`DESCRIPTION:${esc(d)}`));
    if (sub) L.push(fold(`CATEGORIES:${esc(sub)}`));
    if (ev.r === "w") {
      L.push(`RRULE:FREQ=WEEKLY;INTERVAL=${ev.iv || 1}${ev.u ? `;UNTIL=${day(ev.u)}T235959Z` : ""}`);
      for (const x of ev.ex || []) L.push(`EXDATE;TZID=${tz}:${day(x)}T${loc(ev.s).slice(9)}`);
    }
    L.push("END:VEVENT");
  }
  if (k === "all" || k === "hw") {
    for (const x of (todo.t || []) as Task[]) {
      if (!x.d || x.st === "done") continue;
      const sub = x.sj ? sname.get(x.sj) : "";
      L.push("BEGIN:VEVENT", `UID:task-${x.id}@koroapp.fr`, `DTSTAMP:${stamp}`);
      if (x.tm) {
        const s = `${x.d}T${x.tm}`, end = new Date(`${s}:00Z`); end.setUTCMinutes(end.getUTCMinutes() + 30);
        L.push(`DTSTART;TZID=${tz}:${loc(s)}`, `DTEND;TZID=${tz}:${loc(end.toISOString().slice(0, 16))}`);
      } else {
        const n = new Date(`${x.d}T00:00:00Z`); n.setUTCDate(n.getUTCDate() + 1);
        L.push(`DTSTART;VALUE=DATE:${day(x.d)}`, `DTEND;VALUE=DATE:${day(n.toISOString())}`, "TRANSP:TRANSPARENT");
      }
      L.push(fold(`SUMMARY:${esc(x.t)}`));
      const d = [sub, x.n].filter(Boolean).join("\n");
      if (d) L.push(fold(`DESCRIPTION:${esc(d)}`));
      L.push("END:VEVENT");
    }
  }
  L.push("END:VCALENDAR");
  return L.join("\r\n") + "\r\n";
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: CORS });
  const url = new URL(req.url);

  // ---- flux iCal (lu par Google Agenda) ----
  if (req.method === "GET") {
    const tok = url.searchParams.get("t") || "";
    const k = url.searchParams.get("k") || "all";
    if (!/^[A-Za-z0-9_-]{24,64}$/.test(tok) || !NAMES[k]) return new Response("Lien invalide", { status: 404 });
    const { data: p } = await admin.from("profiles").select("id, ics_tz").eq("ics_token", tok).maybeSingle();
    if (!p) return new Response("Lien invalide", { status: 404 });
    const { data: prog } = await admin.from("progress").select("data").eq("user_id", p.id).maybeSingle();
    const ics = buildICS((prog?.data || {}) as Record<string, unknown>, k, p.ics_tz || "Europe/Paris");
    return new Response(ics, { headers: { "Content-Type": "text/calendar; charset=utf-8", "Cache-Control": "private, max-age=900", "Content-Disposition": `inline; filename="koro-${k}.ics"` } });
  }
  if (req.method !== "POST") return json({ error: "method" }, 405);

  // ---- appels de l'app : élève connecté ----
  const jwt = (req.headers.get("Authorization") || "").replace(/^Bearer\s+/i, "");
  const { data: who } = await admin.auth.getUser(jwt);
  if (!who?.user) return json({ error: "auth" }, 401);
  const uid = who.user.id;
  let body: { action?: string; tz?: string; rotate?: boolean; url?: string } = {};
  try { body = await req.json(); } catch (_) { /* vide */ }

  if (body.action === "token") {
    const tz = /^[A-Za-z_]+(\/[A-Za-z0-9_+-]+){0,2}$/.test(body.tz || "") ? body.tz! : "Europe/Paris";
    const { data: p } = await admin.from("profiles").select("ics_token").eq("id", uid).maybeSingle();
    let tok = p?.ics_token;
    if (!tok || body.rotate) {
      const b = crypto.getRandomValues(new Uint8Array(24));
      tok = btoa(String.fromCharCode(...b)).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
    }
    const { error } = await admin.from("profiles").upsert({ id: uid, ics_token: tok, ics_tz: tz, updated_at: new Date().toISOString() });
    if (error) return json({ error: "db" }, 500);
    return json({ token: tok });
  }

  if (body.action === "fetch") {
    let u: URL;
    try { u = new URL(String(body.url || "").replace(/^webcal:/i, "https:")); } catch (_) { return json({ error: "url" }, 400); }
    if (u.protocol !== "https:" || !OK_HOSTS.some((r) => r.test(u.hostname))) return json({ error: "host" }, 400);
    try {
      const r = await fetch(u, { redirect: "follow", headers: { "User-Agent": "Koro-Agenda/1.0" } });
      if (!r.ok) return json({ error: "remote", status: r.status }, 502);
      const txt = await r.text();
      if (txt.length > 4_000_000 || !txt.includes("BEGIN:VCALENDAR")) return json({ error: "format" }, 422);
      return json({ ics: txt });
    } catch (_) {
      return json({ error: "remote" }, 502);
    }
  }
  return json({ error: "action" }, 400);
});
