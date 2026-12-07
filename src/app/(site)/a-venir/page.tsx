import type { Metadata } from "next";
import Link from "next/link";
import { getAllEditions } from "@/lib/editions";
import type { Edition } from "@/lib/types";
import { SectionHeading } from "@/components/SectionHeading";
import { PageBackdrop } from "@/components/PageBackdrop";
import { CtaLink } from "@/components/CtaLink";
import { Reveal } from "@/components/motion/Reveal";
import { getWhatsAppLink, EXPOSANT_MESSAGE } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: "À venir — calendrier 2027",
  description:
    "Le calendrier 2027 des activités Fenou Higbé : éditions du Tour, Grand Fenou Higbé, Marché de Noël.",
};

/** Page mise en cache par Vercel et régénérée au plus toutes les 5 minutes. */
export const revalidate = 300;

const YEAR = "2027";
const TZ = { timeZone: "Africa/Porto-Novo" } as const;

/**
 * Rendez-vous récurrents, affichés pour les mois où aucune date n'est encore
 * saisie dans l'admin. Dès qu'une édition 2027 est créée (Admin → Éditions),
 * elle remplace l'annonce du mois correspondant.
 */
const RECURRING: Record<number, { title: string; text: string }> = {
  9: {
    title: "Grand Fenou Higbé",
    text: "Le rendez-vous phare de l'année, à Cotonou. Dates à confirmer.",
  },
  11: {
    title: "Marché de Noël",
    text: "Le marché des fêtes de fin d'année. Dates à confirmer.",
  },
};

function monthName(month: number) {
  return new Date(Date.UTC(2027, month, 15)).toLocaleDateString("fr-FR", {
    ...TZ,
    month: "long",
  });
}

function formatRange(edition: Edition) {
  const start = new Date(`${edition.date_debut}T12:00:00+01:00`);
  const end = new Date(`${edition.date_fin}T12:00:00+01:00`);
  const day = (date: Date) => date.toLocaleDateString("fr-FR", { ...TZ, day: "numeric" });
  const sameMonth = start.getUTCMonth() === end.getUTCMonth();
  if (sameMonth) {
    return `${day(start)} – ${end.toLocaleDateString("fr-FR", { ...TZ, day: "numeric", month: "long" })}`;
  }
  return `${start.toLocaleDateString("fr-FR", { ...TZ, day: "numeric", month: "short" })} – ${end.toLocaleDateString("fr-FR", { ...TZ, day: "numeric", month: "short" })}`;
}

export default async function AVenirPage() {
  const editions = (await getAllEditions()).filter((edition) =>
    edition.date_debut.startsWith(YEAR),
  );
  const months = Array.from({ length: 12 }, (_, month) => ({
    month,
    editions: editions.filter(
      (edition) => Number(edition.date_debut.slice(5, 7)) - 1 === month,
    ),
  }));

  return (
    <PageBackdrop tone="yellow">
      <div className="mx-auto max-w-6xl px-5 py-12 sm:px-10 sm:py-16">
        <SectionHeading
          as="h1"
          eyebrow="À venir"
          title={`Le calendrier ${YEAR}`}
          intro={
            editions.length > 0
              ? "Toutes nos activités de l'année, mois par mois. Réservez votre stand dès maintenant."
              : "Le calendrier détaillé est en préparation. Voici les grands rendez-vous de l'année ; les villes et les dates seront annoncées ici au fur et à mesure."
          }
        />

        <ol className="mt-10 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {months.map(({ month, editions: monthEditions }, index) => {
            const recurring = RECURRING[month];
            const filled = monthEditions.length > 0;
            return (
              <li key={month}>
                <Reveal delay={(index % 4) * 0.05} className="h-full">
                  <article
                    className={`flex h-full flex-col rounded-2xl border p-5 ${
                      filled
                        ? "border-brand-yellow/50 bg-white shadow-warm-sm"
                        : recurring
                          ? "border-black/5 bg-pinkblack text-white"
                          : "border-black/5 bg-white/50"
                    }`}
                  >
                    <p
                      className={`text-[11px] font-semibold uppercase tracking-caps ${
                        recurring && !filled ? "text-brand-yellow" : "text-brand-orange"
                      }`}
                    >
                      {monthName(month)} {YEAR}
                    </p>

                    {filled ? (
                      <ul className="mt-3 space-y-3">
                        {monthEditions.map((edition) => (
                          <li key={edition.id}>
                            <p className="font-display text-lg font-bold leading-tight">
                              {edition.ville}
                            </p>
                            <p className="text-sm text-neutral-600">{formatRange(edition)}</p>
                            {edition.description && (
                              <p className="mt-1 text-sm text-neutral-500">{edition.description}</p>
                            )}
                          </li>
                        ))}
                      </ul>
                    ) : recurring ? (
                      <>
                        <p className="mt-3 font-display text-lg font-bold leading-tight">
                          {recurring.title}
                        </p>
                        <p className="mt-1 text-sm text-white/70">{recurring.text}</p>
                      </>
                    ) : (
                      <p className="mt-3 text-sm text-neutral-500">
                        Édition du Tour — ville et dates à annoncer.
                      </p>
                    )}
                  </article>
                </Reveal>
              </li>
            );
          })}
        </ol>

        <div className="mt-10 flex flex-wrap items-center gap-3">
          <CtaLink href={getWhatsAppLink(EXPOSANT_MESSAGE)} variant="primary">
            Réserver mon stand
          </CtaLink>
          <CtaLink href="/tour-2026" variant="outline-dark">
            Revoir le Tour 2026
          </CtaLink>
          <Link
            href="/contact"
            className="text-xs font-semibold uppercase tracking-caps underline underline-offset-4 hover:text-brand-orange"
          >
            Être prévenu des dates →
          </Link>
        </div>
      </div>
    </PageBackdrop>
  );
}
