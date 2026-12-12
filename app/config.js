// Réglages du serveur Kōro. Laisse vide : l'app marche sans compte, tout reste sur l'appareil.
window.KORO_CFG = {
  // Supabase → Project Settings → API : « Project URL » et clé « anon public »
  supabaseUrl: "",
  supabaseAnonKey: "",
  // Stripe → Payment Links : colle les 4 liens de paiement
  stripePlusMonthly: "",
  stripePlusYearly: "",
  stripeMaxMonthly: "",
  stripeMaxYearly: "",
  // Prix affichés dans l'app (garde-les identiques à Stripe)
  pricePlusMonthly: "5,99 €",
  pricePlusYearly: "49,99 €",
  priceMaxMonthly: "11,99 €",
  priceMaxYearly: "99,99 €",
  // Stripe → Paramètres → Portail client : lien du portail (résilier, changer d'offre ou de carte)
  stripePortal: ""
};
