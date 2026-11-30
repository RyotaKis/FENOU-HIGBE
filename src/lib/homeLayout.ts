export type ChapterKey =
  | "manifeste"
  | "chiffres"
  | "comment_exposer"
  | "pourquoi_projet"
  | "concept"
  | "choix_fort"
  | "impact"
  | "programme"
  | "editions_passees"
  | "fondatrice"
  | "tour_teaser"
  | "partenaires"
  | "cta_finale";

export const CHAPTER_LABELS: Record<ChapterKey, string> = {
  manifeste: "Manifeste (citation plein écran)",
  chiffres: "Chiffres clés",
  comment_exposer: "Comment exposer (4 étapes)",
  pourquoi_projet: "Pourquoi ce projet",
  concept: "Le concept (qu'est-ce que le Fenou Higbé)",
  choix_fort: "Un choix fort",
  impact: "Ce que ça change (citation + impact)",
  programme: "Programme du Grand Fenou Higbé",
  editions_passees: "Ce qu'on a vécu (éditions passées en photos)",
  fondatrice: "Teaser fondatrice",
  tour_teaser: "Teaser Tour 2026",
  partenaires: "Partenaires",
  cta_finale: "CTA finale",
};

export const DEFAULT_CHAPTER_ORDER: ChapterKey[] = [
  "chiffres",
  "manifeste",
  "comment_exposer",
  "pourquoi_projet",
  "concept",
  "choix_fort",
  "impact",
  "programme",
  "editions_passees",
  "fondatrice",
  "tour_teaser",
  "partenaires",
  "cta_finale",
];

/**
 * Ordre enregistré depuis l'admin, complété avec les chapitres ajoutés
 * depuis (sinon une nouvelle section n'apparaîtrait jamais pour qui a déjà
 * réordonné la page) et nettoyé des clés qui n'existent plus. Chaque
 * nouveau chapitre est inséré juste après son prédécesseur habituel.
 */
export function normalizeChapterOrder(stored: string[] | undefined | null): ChapterKey[] {
  if (!stored?.length) return [...DEFAULT_CHAPTER_ORDER];
  const known = new Set<string>(DEFAULT_CHAPTER_ORDER);
  const order = stored.filter((key): key is ChapterKey => known.has(key));
  DEFAULT_CHAPTER_ORDER.forEach((key, index) => {
    if (order.includes(key)) return;
    const previous = DEFAULT_CHAPTER_ORDER.slice(0, index).reverse().find((k) => order.includes(k));
    const insertAt = previous ? order.indexOf(previous) + 1 : 0;
    order.splice(insertAt, 0, key);
  });
  return order;
}
