import { Reveal } from "@/components/motion/Reveal";

/** Commentaires laissés par des visiteurs sur nos réseaux sociaux. */
const REVIEWS = [
  {
    text: "Vous avez fait fort, c'était très bien. C'était ma première fois au Fenou Higbé, mais j'ai adoré.",
    tag: "Première visite",
  },
  {
    text: "Une équipe forte, cohérente et très disciplinée. Connaisseur connaît !",
    tag: "Sur l'organisation",
  },
  {
    text: "Les yeux ont vu. C'est sans commentaire. Bravo, bravo, bravo !",
    tag: "Après l'édition",
  },
  {
    text: "Respect ! C'était très bien organisé.",
    tag: "Sur l'organisation",
  },
  {
    text: "La vérité n'a pas besoin d'avocat : les preuves sont là.",
    tag: "Après l'édition",
  },
];

export function VisitorReviews() {
  return (
    <div className="mt-12">
      <div className="flex items-baseline justify-between gap-4">
        <p className="text-xs font-semibold uppercase tracking-caps text-brand-orange">
          Ils en parlent
        </p>
        <p className="text-xs text-neutral-500 sm:hidden">Faites défiler →</p>
      </div>
      {/* Mobile : carrousel horizontal ; ordinateur : grille en mosaïque */}
      <ul className="-mx-5 mt-4 flex snap-x snap-mandatory gap-3 overflow-x-auto px-5 pb-2 [scrollbar-width:none] sm:mx-0 sm:block sm:columns-2 sm:gap-4 sm:overflow-visible sm:px-0 sm:*:mb-4 lg:columns-3">
        {REVIEWS.map((review, index) => (
          <li
            key={review.text}
            className="w-[80%] shrink-0 snap-start break-inside-avoid sm:w-auto"
          >
            <Reveal delay={index * 0.05}>
              <figure className="relative h-full rounded-2xl border border-black/5 bg-white p-5 shadow-warm-sm sm:p-6">
                <span
                  aria-hidden="true"
                  className="absolute right-5 top-2 font-display text-6xl leading-none text-brand-yellow/50"
                >
                  &rdquo;
                </span>
                <blockquote className="relative font-sans text-base font-medium leading-relaxed text-neutral-900">
                  {review.text}
                </blockquote>
                <figcaption className="mt-4 flex items-center gap-3 text-xs text-neutral-500">
                  <span
                    aria-hidden="true"
                    className="flex h-8 w-8 items-center justify-center rounded-full bg-pinkblack text-[11px] font-bold text-brand-yellow"
                  >
                    FH
                  </span>
                  <span>
                    <span className="block font-semibold text-neutral-800">Visiteur·se</span>
                    {review.tag} · commentaire sur nos réseaux
                  </span>
                </figcaption>
              </figure>
            </Reveal>
          </li>
        ))}
      </ul>
    </div>
  );
}
