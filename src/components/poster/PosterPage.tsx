import type { ReactNode } from "react";


/**
 * Habillage « affiche » commun aux pages À venir et Galerie : fond jaune
 * orangé rayonnant et motif qui tourne lentement. La silhouette des villes
 * est celle du pied de page, qui remonte sur le bas de l'affiche.
 */
const BACKGROUNDS = {
  gold: "radial-gradient(ellipse 70% 55% at 50% 72%, #fff8d6 0%, #fbe07a 30%, #f5bd2a 62%, #f2a516 85%, #e48f14 100%)",
  cream:
    "radial-gradient(ellipse 70% 55% at 50% 60%, #fffdf7 0%, #f8f2e8 35%, #efe5d4 70%, #e5d6bd 100%)",
} as const;

export function PosterPage({
  children,
  tone = "gold",
}: {
  children: ReactNode;
  /** Jaune orangé (À venir, Galerie) ou crème (Initiatives). */
  tone?: keyof typeof BACKGROUNDS;
}) {
  return (
    <section
      className="poster-page relative -mt-[72px] overflow-hidden pt-[72px] text-ink md:-mt-14 md:pt-14"
      style={{
        backgroundImage: BACKGROUNDS[tone],
      }}
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <svg
          viewBox="0 0 800 800"
          className="spin-slow absolute -left-1/4 -top-1/4 h-[150%] w-[150%] opacity-[0.05]"
          fill="none"
          stroke="currentColor"
          strokeWidth="18"
        >
          {Array.from({ length: 9 }, (_, i) => (
            <circle key={i} cx={400} cy={400} r={40 + i * 42} strokeDasharray={`${30 + i * 6} ${22 + i * 4}`} />
          ))}
        </svg>
      </div>

      <div className="relative">{children}</div>

      {/* Espace jaune sous lequel vient se poser la silhouette du pied de page */}
      <div aria-hidden="true" className="h-(--skyline-h)" />
    </section>
  );
}
