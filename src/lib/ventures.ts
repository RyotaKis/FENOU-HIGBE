/** Initiatives de l'écosystème Fenou (valeurs par défaut, modifiables depuis l'admin). */
export type Venture = Record<string, string> & {
  name: string;
  year: string;
  description: string;
  category: "marque" | "concours" | "autre";
  image?: string;
  darkImage?: string;
  applyHref?: string;
};

export const DEFAULT_VENTURES: Venture[] = [
  {
    name: "Fenou Foods & Packaging",
    year: "2016",
    category: "marque",
    description:
      "La première startup de Sonita Tossou : réinventer la consommation de l'igname avec le couscous d'igname à cuisson express, « Wassa Wassa Tchigan ». Aujourd'hui, un acteur majeur de l'agroalimentaire béninois — produits locaux naturels et emballages biodégradables au service de l'environnement et des agriculteurs.",
    image: "/images/initiatives/initiative-foods-packaging.jpg",
  },
  {
    name: "Fenou Moments",
    year: "",
    category: "marque",
    description:
      "La marque médias du Fenou Higbé : captation photo et vidéo des temps forts de chaque édition, partagée avec toute la communauté.",
    image: "/images/initiatives/initiative-fenou-moments.png",
  },
  {
    name: "Le Gala des Fenouloves",
    year: "édition 3",
    category: "marque",
    description:
      "La grande soirée de gala qui célèbre les couples et les belles histoires nées au sein de la communauté entrepreneuriale Fenou.",
    image: "/images/initiatives/gala-fenouloves-v2.png",
  },
  {
    name: "Fenou Startup Challenge",
    year: "",
    category: "concours",
    description:
      "Le concours qui repère et récompense les startups les plus prometteuses du marché Fenou Higbé.",
    image: "/images/initiatives/initiative-startup-challenge.png",
    darkImage: "true",
    applyHref: "/contact",
  },
  {
    name: "African Food Challenge",
    year: "",
    category: "concours",
    description:
      "Le concours culinaire qui met à l'honneur la gastronomie africaine et ses jeunes chefs.",
    image: "/images/initiatives/initiative-africa-food-challenge.jpg",
    applyHref: "https://forms.gle/MrbUT4UezGFQQhQS7",
  },
  {
    name: "Fenou Xwé",
    year: "",
    category: "concours",
    description:
      "La grande fête de clôture du marché Fenou — concerts, animations et ambiance festive pour clore chaque édition en beauté.",
    image: "/images/initiatives/initiative-fenou-xwe.png",
    darkImage: "true",
  },
  {
    name: "agripack.store",
    year: "2019",
    category: "autre",
    description:
      "Une plateforme e-commerce dédiée aux produits locaux, présentée au salon VivaTech à Paris.",
  },
  {
    name: "Afripreneur",
    year: "",
    category: "autre",
    description:
      "Un programme d'accompagnement et de mise en réseau qui outille les jeunes entrepreneurs africains — formation, mentorat et visibilité au service de leurs projets.",
  },
];
