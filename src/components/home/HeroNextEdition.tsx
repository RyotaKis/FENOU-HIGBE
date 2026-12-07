import { FaCalendarAlt, FaMapMarkerAlt } from "react-icons/fa";
import { HeroCountdown } from "@/components/Countdown";
import type { Edition } from "@/lib/types";

function formatRange(debut: string, fin: string) {
  const options = { timeZone: "Africa/Porto-Novo" } as const;
  const start = new Date(`${debut}T12:00:00+01:00`);
  const end = new Date(`${fin}T12:00:00+01:00`);
  const sameMonth = start.getMonth() === end.getMonth();
  const startText = start.toLocaleDateString("fr-FR", {
    ...options,
    day: "numeric",
    ...(sameMonth ? {} : { month: "long" }),
  });
  const endText = end.toLocaleDateString("fr-FR", {
    ...options,
    day: "numeric",
    month: "long",
    year: "numeric",
  });
  return `${startText} – ${endText}`;
}

/**
 * Bloc « prochaine édition » du hero : nom de l'événement, grand compte à
 * rebours et cartes Lieu / Dates (inspiré des sites de festival : l'info
 * pratique est visible dès le premier écran).
 */
export function HeroNextEdition({ edition }: { edition: Edition }) {
  const title = edition.description?.replace(/\.$/, "") || `Fenou Higbé — ${edition.ville}`;

  return (
    <div className="mt-4 sm:mt-6">
      <p className="text-[11px] font-semibold uppercase tracking-caps text-brand-yellow">
        Prochaine édition
      </p>
      <p className="mt-1 font-display text-lg font-bold leading-tight sm:text-2xl lg:text-3xl">{title}</p>

      <div className="mt-3 sm:mt-5">
        <HeroCountdown targetIso={`${edition.date_debut}T00:00:00+01:00`} />
      </div>

      <dl className="mt-4 flex flex-wrap gap-2 text-xs sm:mt-5 sm:gap-3 sm:text-sm">
        <div className="flex items-center gap-2.5 rounded-xl border border-white/20 bg-black/35 px-3 py-1.5 backdrop-blur-sm sm:py-2">
          <FaMapMarkerAlt aria-hidden="true" className="shrink-0 text-brand-yellow" />
          <div>
            <dt className="sr-only">Lieu</dt>
            <dd className="font-semibold">{edition.ville}</dd>
          </div>
        </div>
        <div className="flex items-center gap-2.5 rounded-xl border border-white/20 bg-black/35 px-3 py-1.5 backdrop-blur-sm sm:py-2">
          <FaCalendarAlt aria-hidden="true" className="shrink-0 text-brand-yellow" />
          <div>
            <dt className="sr-only">Dates</dt>
            <dd className="font-semibold">{formatRange(edition.date_debut, edition.date_fin)}</dd>
          </div>
        </div>
      </dl>
    </div>
  );
}
