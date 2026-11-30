import type { EditionPhoto } from "@/lib/types";

// Photos affichées tant qu'aucune photo n'a été ajoutée depuis l'admin
// (Galerie photo). Elles disparaissent dès la première édition illustrée.
export const HIGHLIGHT_PHOTOS: EditionPhoto[] = [
  ["neon-fenou.jpg", "L'enseigne lumineuse du Fenou Higbé, le soir"],
  ["marche-fenou.jpg", "Foule de visiteurs au marché Fenou Higbé"],
  ["caravane.jpg", "La Caravane des Entrepreneurs dans les rues de Cotonou"],
  ["startup-challenge.jpg", "Pitch sur scène au Fenou Startup Challenge"],
  ["food-challenge.jpg", "Concurrents de l'African Food Challenge"],
  ["marche-stands-jour.jpg", "Allées de stands en journée"],
  ["prestation-artiste.jpg", "Artiste en concert sur le grand podium"],
  ["fenou-xwe-photo.jpg", "Ambiance de la soirée de clôture Fenou Xwé"],
  ["hero.jpg", "Le public rassemblé devant la statue de l'Amazone"],
].map(([file, alt], index) => ({
  id: `highlight-${index}`,
  edition_id: "highlights",
  url: `/images/${file}`,
  alt,
  ordre: index,
}));
