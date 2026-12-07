import Image from "next/image";
import { Reveal } from "@/components/motion/Reveal";

export type ProgramActivity = {
  title: string;
  description: string;
  caption: string;
  /**
   * Chemin d'image optionnel (ex. "/images/caravane.jpg" — dépose le
   * fichier dans public/images/). Sans image, la tuile prend le dégradé
   * de la marque.
   */
  image?: string;
};

export const DEFAULT_ACTIVITIES: ProgramActivity[] = [
  {
    title: "Fenou HIGBE",
    description:
      "+150 entrepreneurs africains, +2 000 produits uniques, dégustations gratuites — les saveurs authentiques du Bénin et d'ailleurs.",
    caption: "Tous les jours · Place de l'Amazone",
    image: "/images/neon-fenou.jpg",
  },
  {
    title: "Caravane des Entrepreneurs",
    description:
      "Le coup d'envoi festif : une caravane parcourt la ville, entrepreneurs et produits en tête.",
    caption: "27 Oct · Cotonou",
    image: "/images/caravane.jpg",
  },
  {
    title: "Fenou Startup Challenge",
    description:
      "Pitch, mentorat, opportunités de financement — 3 projets primés à l'issue du concours.",
    caption: "29 Oct · Grande scène",
    image: "/images/startup-challenge.jpg",
  },
  {
    title: "African Food Challenge",
    description:
      "Un concours culinaire qui valorise la gastronomie africaine et les produits locaux, jugé par des experts.",
    caption: "30 Oct · Espace dégustation",
    image: "/images/food-challenge.jpg",
  },
  {
    title: "Prestations d'artistes",
    description:
      "Musique, danse et performances — artistes béninois de renom et talents internationaux.",
    caption: "Chaque soir · Grand podium",
    image: "/images/prestation-artiste.jpg",
  },
  {
    title: "Fenou Xwé",
    description:
      "La grande soirée de clôture, festive et immersive, célébrant l'identité béninoise à travers traditions, gastronomie et culture.",
    caption: "1er Nov · Soirée de clôture",
    image: "/images/fenou-xwe-photo.jpg",
  },
];

/**
 * Mosaïque à cases fixes : chaque tuile a une hauteur imposée par la grille,
 * le texte est tronqué proprement — plus aucun débordement.
 * Ordinateur (4 colonnes, 3 rangées) : 1 grande tuile 2×2, puis 2×1, 1×1,
 * 1×1, 2×1, 2×1. Mobile (2 colonnes) : grande tuile en pleine largeur.
 */
const DESKTOP_LAYOUT = [
  "lg:col-span-2 lg:row-span-2",
  "lg:col-span-2",
  "lg:col-span-1",
  "lg:col-span-1",
  "lg:col-span-2",
  "lg:col-span-2",
];

export function ProgramGrid({
  activities = DEFAULT_ACTIVITIES,
}: {
  activities?: ProgramActivity[];
}) {
  const restIsOdd = (activities.length - 1) % 2 === 1;

  return (
    <div className="mt-10 grid auto-rows-[170px] grid-cols-2 gap-3 sm:auto-rows-[210px] lg:auto-rows-[220px] lg:grid-cols-4 lg:gap-4">
      {activities.map((activity, index) => {
        const big = index === 0;
        const small = !big && (DESKTOP_LAYOUT[index] ?? "lg:col-span-2") === "lg:col-span-1";
        const mobileSpan =
          big || (restIsOdd && index === activities.length - 1) ? "col-span-2" : "col-span-1";
        const desktopSpan = DESKTOP_LAYOUT[index] ?? "lg:col-span-2";

        return (
          <Reveal
            key={`${activity.title}-${index}`}
            delay={index * 0.05}
            className={`${mobileSpan} ${desktopSpan} ${big ? "row-span-2 sm:row-span-2" : ""}`}
          >
            <article className="group relative flex h-full flex-col justify-end overflow-hidden rounded-2xl bg-pinkblack p-4 sm:p-5">
              {activity.image && (
                <Image
                  src={activity.image}
                  alt=""
                  fill
                  sizes={big ? "(min-width: 1024px) 50vw, 100vw" : "(min-width: 1024px) 25vw, 50vw"}
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              )}
              <div className="absolute inset-0 bg-linear-to-t from-black/90 via-black/40 to-black/5" />

              <div className="relative">
                {activity.caption && (
                  <p className="mb-1.5 line-clamp-1 text-[10px] font-semibold uppercase tracking-caps text-brand-yellow">
                    {activity.caption}
                  </p>
                )}
                {activity.title === "Fenou Xwé" ? (
                  <Image
                    src="/logo/fenou-xwe-white.png"
                    alt="Fenou Xwé"
                    width={1707}
                    height={1116}
                    sizes="100px"
                    className={`w-auto ${big ? "h-14" : "h-9 sm:h-10"}`}
                  />
                ) : (
                  <h3
                    className={`font-display font-bold leading-tight text-white ${
                      big ? "text-2xl sm:text-3xl" : "line-clamp-2 text-base sm:text-lg"
                    }`}
                  >
                    {activity.title}
                  </h3>
                )}
                <p
                  className={`mt-1.5 text-white/80 ${
                    big
                      ? "line-clamp-4 max-w-md text-sm sm:text-base"
                      : small
                        ? "hidden text-sm xl:line-clamp-2"
                        : "hidden text-sm sm:line-clamp-2"
                  }`}
                >
                  {activity.description}
                </p>
              </div>
            </article>
          </Reveal>
        );
      })}
    </div>
  );
}
