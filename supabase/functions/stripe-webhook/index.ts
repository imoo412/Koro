// Kōro : reçoit les évènements Stripe et active ou coupe Kōro Plus / Kōro Max.
// L'offre se lit sur le prix Stripe : ajoute la métadonnée plan=plus ou plan=max à chaque prix.
// Sans métadonnée : un prix de 9 € ou plus par mois (75 € ou plus par an) compte comme Max.
// Secrets (Supabase → Edge Functions → Secrets) :
//   STRIPE_SECRET_KEY      (Stripe → Développeurs → Clés API, clé secrète sk_live_…)
//   STRIPE_WEBHOOK_SECRET  (Stripe → Développeurs → Webhooks → ton endpoint → whsec_…)
// À déployer SANS vérification JWT : supabase functions deploy stripe-webhook --no-verify-jwt
import Stripe from "npm:stripe@17";
import { createClient } from "npm:@supabase/supabase-js@2";

const stripe = new Stripe(Deno.env.get("STRIPE_SECRET_KEY")!);
const crypto = Stripe.createSubtleCryptoProvider();
const admin = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!);

const periodEnd = (s: Stripe.Subscription) => {
  const t = (s as unknown as { current_period_end?: number }).current_period_end ?? s.items?.data?.[0]?.current_period_end;
  return t ? new Date(t * 1000).toISOString() : null;
};
const planOf = (s: Stripe.Subscription): "plus" | "max" => {
  const price = s.items?.data?.[0]?.price;
  const meta = (price?.metadata?.plan || "").toLowerCase();
  if (meta === "max" || meta === "plus") return meta;
  const amount = price?.unit_amount ?? 0, yearly = price?.recurring?.interval === "year";
  return amount >= (yearly ? 7500 : 900) ? "max" : "plus";
};
// Détails affichés dans Réglages → Facturation
const details = (s: Stripe.Subscription) => {
  const price = s.items?.data?.[0]?.price;
  return {
    stripe_sub: s.id, plan_cancel: !!(s.cancel_at_period_end || s.cancel_at),
    plan_interval: price?.recurring?.interval ?? null, plan_amount: price?.unit_amount ?? null, plan_currency: price?.currency ?? null,
  };
};
const active = (s: Stripe.Subscription) => s.status === "active" || s.status === "trialing" || s.status === "past_due";

Deno.serve(async (req) => {
  const sig = req.headers.get("Stripe-Signature");
  const raw = await req.text();
  let ev: Stripe.Event;
  try {
    ev = await stripe.webhooks.constructEventAsync(raw, sig!, Deno.env.get("STRIPE_WEBHOOK_SECRET")!, undefined, crypto);
  } catch (e) {
    return new Response(`Signature invalide : ${(e as Error).message}`, { status: 400 });
  }

  if (ev.type === "checkout.session.completed") {
    const s = ev.data.object as Stripe.Checkout.Session;
    const uid = s.client_reference_id;
    if (uid && s.subscription) {
      const sub = await stripe.subscriptions.retrieve(String(s.subscription));
      await admin.from("profiles").upsert({
        id: uid, plan: active(sub) ? planOf(sub) : "free", plan_until: periodEnd(sub),
        stripe_customer: String(s.customer), updated_at: new Date().toISOString(), ...details(sub),
      });
    }
  } else if (ev.type === "customer.subscription.updated" || ev.type === "customer.subscription.deleted") {
    const sub = ev.data.object as Stripe.Subscription;
    const on = ev.type === "customer.subscription.updated" && active(sub);
    await admin.from("profiles").update({
      plan: on ? planOf(sub) : "free", plan_until: on ? periodEnd(sub) : null, updated_at: new Date().toISOString(),
      ...(on ? details(sub) : { stripe_sub: null, plan_cancel: false }),
    }).eq("stripe_customer", String(sub.customer));
  }
  return new Response(JSON.stringify({ received: true }), { headers: { "Content-Type": "application/json" } });
});
