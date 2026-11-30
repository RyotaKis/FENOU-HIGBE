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
    <div className="mt-8">
      <p className="text-xs font-semibold uppercase tracking-caps text-brand-yellow">
        Prochaine édition
      </p>
      <p className="mt-2 font-display text-2xl font-bold leading-tight sm:text-3xl">{title}</p>

      <div className="mt-6">
        <HeroCountdown targetIso={`${edition.date_debut}T00:00:00+01:00`} />
      </div>

      <dl className="mt-6 grid max-w-xl gap-3 sm:grid-cols-2">
        <div className="flex items-center gap-3 border border-white/15 bg-black/35 px-4 py-3 backdrop-blur-sm">
          <FaMapMarkerAlt aria-hidden="true" className="shrink-0 text-brand-orange" />
          <div>
            <dt className="text-[10px] font-semibold uppercase tracking-caps text-white/60">Lieu</dt>
            <dd className="font-semibold">{edition.ville}</dd>
          </div>
        </div>
        <div className="flex items-center gap-3 border border-white/15 bg-black/35 px-4 py-3 backdrop-blur-sm">
          <FaCalendarAlt aria-hidden="true" className="shrink-0 text-brand-orange" />
          <div>
            <dt className="text-[10px] font-semibold uppercase tracking-caps text-white/60">Dates</dt>
            <dd className="font-semibold">{formatRange(edition.date_debut, edition.date_fin)}</dd>
          </div>
        </div>
      </dl>
    </div>
  );
}
