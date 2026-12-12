// Réglages du serveur Kōro. Laisse vide : l'app marche sans compte, tout reste sur l'appareil.
window.KORO_CFG = {
  // Supabase → Project Settings → API : « Project URL » et clé « anon public »
  supabaseUrl: "https://wrbxebpbzmbxfvszbgkp.supabase.co",
  supabaseAnonKey: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6IndyYnhlYnBiem1ieGZ2c3piZ2twIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTcwOTIzMDYsImV4cCI6MjExMjY2ODMwNn0.nbPRD9e5ul4Vk_K2764pgtL0oPMVL53qaKbUgPjmuQQ",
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
