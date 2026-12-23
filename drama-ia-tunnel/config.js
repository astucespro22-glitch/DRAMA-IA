/**
 * CONFIGURATION CENTRALE DU TUNNEL — DRAMA IA (façon Systeme.io)
 * Modifiez vos prix, liens ou IDs de suivi ici : toutes les pages se mettent à jour automatiquement.
 */
window.TUNNEL_CONFIG = {
  brand: "ASTUCES DES PRO",
  productName: "DRAMA IA — LE KIT COMPLET™",
  productShort: "DRAMA IA",
  domainBase: "https://astucespro22-glitch.github.io/drama-ia-tunnel",

  // Tarification & offre
  currency: "F CFA",
  priceCurrent: "12 500 F CFA",
  priceApproxEur: "≈ 19 €",
  priceOfficial: "35 000 F CFA",
  priceTotalValue: "175 000 F CFA",
  offerDeadlineISO: "2027-01-10T23:59:59+01:00",
  offerDeadlineLabel: "dimanche 10 janvier 2027 à minuit",

  // Liens commerciaux & cadeaux
  chariowUrl: "https://boutique.astucesdespro.com/dramaia",
  courseAccessUrl: "https://boutique.astucesdespro.com/dramaia", // Remplacer par le lien direct d'espace membre si différent
  giftName: "Cadeau gratuit : Pack / Guide CapCut",
  telegramGiftUrl: "https://t.me/astucesdespro",
  whatsappNumber: "2290194058759",
  whatsappSupportUrl: "https://wa.me/2290194058759?text=Bonjour%20ASTUCES%20DES%20PRO%2C%20j%27ai%20une%20question%20sur%20le%20Kit%20complet%20DRAMA%20IA.",

  // Intégration Brevo (formulaire DRAMA IA -> liste "DRAMA IA - Prospects")
  brevo: {
    formAction: "https://4fc4f6f4.sibforms.com/serve/MUIFAPJ22_7XGRHrn0VHysfB9I1Ac9Tb4llEJ9OaecwF6XSUk9buto_7jJ72UxB3U7iXcAjsspeOKAtTml4BKyGN9tNWTPZ9J9RSDnuYJNWxT2_hWKctGbMTqW_hm1ac1HZR9Z1YsPCylfi_8gFQ_z-miFctCPhKJuqRbX0i_Z5sY_isVTLzrln-FL_RPvNTZqzw2zLYXCzc3hmd",
    recaptchaSiteKey: "6LfKX08uAAAAAM-fHaf6fMAPdx60uElXebNMcF4P",
    redirectAfterCapture: "merci-capture.html"
  },

  // Optionnel : Tracking publicitaire (laissez vide tant que non utilisé)
  tracking: {
    metaPixelId: "",
    tiktokPixelId: "",
    ga4MeasurementId: ""
  }
};
