// Kōro : compte et facturation de l'élève connecté.
//   action "portal"   → lien vers le portail client Stripe (flow : "pay", "cancel", "plan" ou rien)
//   action "invoices" → les 24 dernières factures (date, montant, lien)
//   action "delete"   → résilie l'abonnement Stripe en cours puis supprime le compte et ses données
// Secrets (Supabase → Edge Functions → Secrets) : STRIPE_SECRET_KEY (déjà là pour le webhook)
//   APP_URL (facultatif, défaut https://koroapp.fr) : adresse de retour après le portail.
// À déployer AVEC vérification JWT : supabase functions deploy account
import Stripe from "npm:stripe@17";
import { createClient } from "npm:@supabase/supabase-js@2";

const CORS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};
const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { ...CORS, "Content-Type": "application/json" } });

const URL_ = Deno.env.get("SUPABASE_URL")!;
const admin = createClient(URL_, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!);
const key = Deno.env.get("STRIPE_SECRET_KEY");
const stripe = key ? new Stripe(key) : null;
const APP = (Deno.env.get("APP_URL") || "https://koroapp.fr").replace(/\/$/, "");
// Le retour ne peut viser que le site Kōro ou un serveur local de test.
const safeReturn = (u: unknown) => {
  try {
    const x = new URL(String(u));
    if (x.origin === new URL(APP).origin || ["localhost", "127.0.0.1"].includes(x.hostname)) return x.toString();
  } catch (_) { /* adresse invalide */ }
  return APP + "/app/#bill";
};

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: CORS });
  if (req.method !== "POST") return json({ error: "method" }, 405);

  // Qui appelle ? (jeton de session Supabase)
  const jwt = (req.headers.get("Authorization") || "").replace(/^Bearer\s+/i, "");
  const { data: who, error: werr } = await admin.auth.getUser(jwt);
  if (werr || !who?.user) return json({ error: "auth" }, 401);
  const uid = who.user.id;

  let body: { action?: string; flow?: string; return_url?: string } = {};
  try { body = await req.json(); } catch (_) { /* corps vide */ }
  const { data: prof } = await admin.from("profiles").select("stripe_customer, stripe_sub").eq("id", uid).maybeSingle();
  const customer = prof?.stripe_customer || null;

  if (body.action === "portal") {
    if (!stripe) return json({ error: "stripe_off" }, 503);
    if (!customer) return json({ error: "no_customer" }, 404);
    const params: Stripe.BillingPortal.SessionCreateParams = { customer, return_url: safeReturn(body.return_url) };
    const sub = prof?.stripe_sub;
    if (body.flow === "pay") params.flow_data = { type: "payment_method_update" };
    else if (body.flow === "cancel" && sub) params.flow_data = { type: "subscription_cancel", subscription_cancel: { subscription: sub } };
    else if (body.flow === "plan" && sub) params.flow_data = { type: "subscription_update", subscription_update: { subscription: sub } };
    try {
      const s = await stripe.billingPortal.sessions.create(params);
      return json({ url: s.url });
    } catch (_) {
      // Parcours non activé dans le portail : on ouvre l'accueil du portail.
      delete params.flow_data;
      const s = await stripe.billingPortal.sessions.create(params);
      return json({ url: s.url });
    }
  }

  if (body.action === "invoices") {
    if (!stripe) return json({ error: "stripe_off" }, 503);
    if (!customer) return json({ invoices: [] });
    const list = await stripe.invoices.list({ customer, limit: 24 });
    return json({
      invoices: list.data.filter((i) => i.status !== "draft").map((i) => ({
        n: i.number, d: i.created, a: i.amount_paid || i.amount_due, c: i.currency, st: i.status,
        url: i.hosted_invoice_url, pdf: i.invoice_pdf,
      })),
    });
  }

  if (body.action === "delete") {
    // 1. plus aucun prélèvement : on résilie tout de suite les abonnements en cours
    if (stripe && customer) {
      const subs = await stripe.subscriptions.list({ customer, status: "all", limit: 20 });
      for (const s of subs.data) {
        if (!["canceled", "incomplete_expired"].includes(s.status)) await stripe.subscriptions.cancel(s.id);
      }
    }
    // 2. le compte : progress et profiles partent avec (on delete cascade)
    const { error } = await admin.auth.admin.deleteUser(uid);
    if (error) return json({ error: "delete_failed" }, 500);
    return json({ deleted: true });
  }

  return json({ error: "action" }, 400);
});
