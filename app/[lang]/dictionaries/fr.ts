export const fr = {
  tagline: "Ingénierie numérique, Conseil stratégique & IA appliquée.",
  productsTitle: "NOS PRODUITS",
  products: [
    { name: "Valorix", type: "Web" },
    { name: "Yua", type: "Mobile" },
  ],
  teamTitle: "L'ÉQUIPE CORE",
  team: [
    { name: "Jonathan ZELI", role: "Commercial" },
    { name: "Sylvère KOBA", role: "Ingénieur Réseau" },
    { name: "Modeste KOUASSI", role: "Développeur d’Apps Web & Mobiles (Android, iOS)" },
  ],
  worksTitle: "NOS RÉALISATIONS",
  works: [
    { name: "Sparkline Groupe", url: "https://www.sparklinegroupe.com", type: "Site Web" },
    { name: "Voix de Femme", url: "https://voixdefemme.org/", type: "Site Web" },
    { name: "Ayou Consult", url: "https://ayouconsult.com/", type: "Site Web" },
    { name: "Nature Saine", url: "https://natursaine.com", type: "Site Web" },
  ],
  email: "contact@thelabyrinth.africa",
  phone: "+225 01 01 01 4650",
  address: "Côte d'Ivoire, Abidjan - 2 Plateaux Vallon",
  poweredBy: "Powered by",
} as const;

export type Dictionary = typeof fr;
