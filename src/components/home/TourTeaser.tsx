import Link from "next/link";
import type { Edition } from "@/lib/types";
import { isEditionOver, isEditionRunning } from "@/lib/editions";

const TZ = { timeZone: "Africa/Porto-Novo" } as const;

function formatDay(date: string) {
  return new Date(`${date}T12:00:00+01:00`).toLocaleDateString("fr-FR", {
    ...TZ,
    day: "numeric",
    month: "short",
  });
}

/**
 * Toutes les étapes du Tour, en liste qui défile horizontalement.
 * Pastille verte = édition passée ; jaune orangé = en cours ou à venir.
 */
export function TourTeaser({ editions }: { editions: Edition[] }) {
  const year = new Date().getFullYear().toString();
  const tour = editions.filter((edition) => edition.date_debut.startsWith(year));
  const list = tour.length > 0 ? tour : editions;

  return (
    <div className="mt-8">
      {list.length > 0 ? (
        <ol className="-mx-5 flex snap-x snap-mandatory gap-3 overflow-x-auto px-5 pb-3 [scrollbar-width:thin] sm:mx-0 sm:px-0">
          {list.map((edition, index) => {
            const over = isEditionOver(edition);
            const current = isEditionRunning(edition);
            const flagship = /grand fenou higb|marché de noël/i.test(edition.description ?? "");
            return (
              <li
                key={edition.id}
                className={`relative flex w-44 shrink-0 snap-start flex-col rounded-2xl border p-4 sm:w-52 ${
                  current
                    ? "border-brand-yellow bg-brand-yellow text-neutral-950"
                    : over
                      ? "border-black/5 bg-white/50 text-neutral-500"
                      : "border-black/5 bg-white shadow-warm-sm"
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="font-display text-xs font-bold tabular-nums text-neutral-400">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-caps">
                    <span
                      aria-hidden="true"
                      className={`h-2.5 w-2.5 rounded-full ${
                        over
                          ? "bg-brand-green"
                          : current
                            ? "animate-pulse bg-neutral-950"
                            : "bg-brand-yellow"
                      }`}
                    />
                    {over ? "Passée" : current ? "En cours" : "À venir"}
                  </span>
                </div>
                <p
                  className={`mt-3 font-display text-base font-bold leading-tight ${
                    over ? "text-neutral-600" : "text-neutral-950"
                  }`}
                >
                  {edition.ville}
                </p>
                <p className="mt-1 text-xs">
                  {formatDay(edition.date_debut)} – {formatDay(edition.date_fin)}
                </p>
                {flagship && (
                  <p className="mt-2 line-clamp-2 text-[11px] font-semibold text-brand-orange">
                    {edition.description?.split(/[,—.]/)[0]}
                  </p>
                )}
              </li>
            );
          })}
        </ol>
      ) : (
        <p className="text-sm text-neutral-500">
          Le calendrier du prochain Tour arrive bientôt — suivez-nous sur les réseaux pour ne rien manquer.
        </p>
      )}
      <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2">
        <Link
          href="/tour-2026"
          className="text-xs font-semibold uppercase tracking-caps text-neutral-900 underline underline-offset-4 hover:text-brand-orange"
        >
          Voir toutes les étapes →
        </Link>
        <Link
          href="/a-venir"
          className="text-xs font-semibold uppercase tracking-caps text-neutral-900 underline underline-offset-4 hover:text-brand-orange"
        >
          Le calendrier 2027 →
        </Link>
      </div>
    </div>
  );
}
