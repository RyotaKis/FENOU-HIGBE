import type { EditionPhoto } from "@/lib/types";

// Photos affichées tant qu'aucune photo n'a été ajoutée depuis l'admin
// (Galerie photo). Elles disparaissent dès la première édition illustrée.
export const HIGHLIGHT_PHOTOS: EditionPhoto[] = [
  ["neon-fenou.jpg", 1400, 1743, "L'enseigne lumineuse du Fenou Higbé, le soir"],
  ["marche-fenou.jpg", 2200, 1237, "Foule de visiteurs au marché Fenou Higbé"],
  ["caravane.jpg", 1600, 1067, "La Caravane des Entrepreneurs dans les rues de Cotonou"],
  ["startup-challenge.jpg", 1600, 1067, "Pitch sur scène au Fenou Startup Challenge"],
  ["food-challenge.jpg", 1600, 1067, "Concurrents de l'African Food Challenge"],
  ["marche-stands-jour.jpg", 2200, 1320, "Allées de stands en journée"],
  ["prestation-artiste.jpg", 1600, 1067, "Artiste en concert sur le grand podium"],
  ["fenou-xwe-photo.jpg", 1600, 1067, "Ambiance de la soirée de clôture Fenou Xwé"],
  ["hero.jpg", 2200, 1209, "Le public rassemblé devant la statue de l'Amazone"],
].map(([file, width, height, alt], index) => ({
  id: `highlight-${index}`,
  edition_id: "highlights",
  url: `/images/${file}`,
  alt: alt as string,
  ordre: index,
  width: width as number,
  height: height as number,
}));

/**
 * Photos d'une édition : celles ajoutées dans l'admin ; à défaut, pour le
 * Grand Fenou Higbé 2026, les photos phares ci-dessus (elles en sont issues).
 */
export function photosForEdition(
  edition: { id: string; date_debut: string; description: string | null },
  allPhotos: EditionPhoto[],
): EditionPhoto[] {
  const own = allPhotos.filter((photo) => photo.edition_id === edition.id);
  if (own.length > 0) return own;
  if (edition.date_debut.startsWith("2026") && /grand fenou higb/i.test(edition.description ?? "")) {
    return HIGHLIGHT_PHOTOS;
  }
  return [];
}
