import type { Metadata } from "next";
import { getAllEditions } from "@/lib/editions";
import type { Edition, EditionStatus } from "@/lib/types";
import { SectionHeading } from "@/components/SectionHeading";
import { PageBackdrop } from "@/components/PageBackdrop";
import { TimelineProgress } from "@/components/TimelineProgress";
import Image from "next/image";
import Link from "next/link";
import { getEditionPhotos } from "@/lib/content";
import { Reveal } from "@/components/motion/Reveal";
import { getPageContent, pick } from "@/lib/pageContent";

export const metadata: Metadata = { title: "Tour 2026" };

/** Page mise en cache par Vercel et régénérée au plus toutes les 5 minutes. */
export const revalidate = 300;

const STATUS_LABEL: Record<EditionStatus, string> = {
  a_venir: "À venir",
  en_cours: "En cours",
  terminee: "Terminée",
};

const STATUS_STYLE: Record<EditionStatus, string> = {
  a_venir: "bg-brand-yellow text-stone-950",
  en_cours: "bg-brand-orange text-white",
  terminee: "bg-white/90 text-stone-700",
};

/**
 * Photo d'illustration d'une étape, tant qu'aucune photo de l'étape n'a été
 * ajoutée depuis l'admin (Galerie photo) : la première photo réelle prend le dessus.
 */
const ILLUSTRATIONS = [
  "/images/prestation-artiste.jpg",
  "/images/marche-stands-jour.jpg",
  "/images/marche-fenou.jpg",
  "/images/food-challenge.jpg",
  "/images/caravane.jpg",
  "/images/startup-challenge.jpg",
  "/images/fenou-xwe-photo.jpg",
];

function illustrationFor(edition: Edition, index: number) {
  if (/amazone/i.test(edition.ville)) return "/images/hero.jpg";
  if (/noël/i.test(edition.description ?? "")) return "/images/neon-fenou.jpg";
  return ILLUSTRATIONS[index % ILLUSTRATIONS.length];
}

function formatDate(date: string, withYear: boolean) {
  return new Date(`${date}T12:00:00+01:00`).toLocaleDateString("fr-FR", {
    timeZone: "Africa/Porto-Novo",
    day: "2-digit",
    month: "long",
    ...(withYear ? { year: "numeric" } : {}),
  });
}

function isFlagshipEdition(edition: Edition) {
  return /grand fenou higb|marché de noël/i.test(edition.description ?? "");
}

export default async function Tour2026Page() {
  const [allEditions, content, photos] = await Promise.all([
    getAllEditions(),
    getPageContent("tour-2026"),
    getEditionPhotos(),
  ]);
  const hero = content.hero;
  // Le calendrier 2027 a sa propre page (/a-venir).
  const editions = allEditions.filter((edition) => edition.date_debut.startsWith("2026"));

  return (
    <PageBackdrop tone="sunset">
    <div className="mx-auto max-w-4xl px-5 py-12 sm:px-10 sm:py-16">
      <SectionHeading
        as="h1"
        eyebrow={pick(hero, "eyebrow", "Fenou Higbé")}
        title={pick(hero, "title", "Tour 2026")}
        intro={pick(
          hero,
          "intro",
          "Le Fenou Higbé voyage à travers le Bénin. Chaque mois, une nouvelle ville, une nouvelle édition — jusqu'au Grand Fenou Higbé et au Marché de Noël.",
        )}
      />

      <TimelineProgress>
      <ol className="relative mt-10 space-y-6 pl-8">
        {editions.map((edition, index) => {
          const isFlagship = isFlagshipEdition(edition);
          return (
            <Reveal key={edition.id} delay={index * 0.05}>
              <li className="relative">
                {/* Vert = édition passée ; jaune orangé = en cours ou à venir */}
                <span
                  aria-hidden="true"
                  className={`absolute left-[-2.15rem] top-1.5 h-3 w-3 rounded-full ${
                    edition.statut === "terminee"
                      ? "bg-brand-green"
                      : edition.statut === "en_cours"
                        ? "animate-pulse bg-brand-yellow ring-4 ring-brand-yellow/30"
                        : "bg-brand-yellow"
                  }`}
                />
                <article
                  className={`group relative flex flex-col justify-end overflow-hidden rounded-2xl p-5 text-white shadow-warm sm:p-6 ${
                    isFlagship ? "min-h-80 ring-2 ring-brand-yellow/70" : "min-h-64"
                  }`}
                >
                  <Image
                    src={
                      edition.cover_image_url ??
                      photos.find((photo) => photo.edition_id === edition.id)?.url ??
                      illustrationFor(edition, index)
                    }
                    alt=""
                    fill
                    sizes="(min-width: 768px) 720px, 100vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-linear-to-t from-ink/95 via-ink/60 to-ink/10"
                  />
                  <span
                    className={`absolute left-5 top-5 inline-block rounded-full px-3 py-1 text-xs font-semibold sm:left-6 sm:top-6 ${STATUS_STYLE[edition.statut]}`}
                  >
                    {STATUS_LABEL[edition.statut]}
                  </span>
                  <div className="relative">
                    <h2
                      className={`font-bold leading-tight ${isFlagship ? "text-2xl sm:text-3xl" : "text-xl sm:text-2xl"}`}
                    >
                      {edition.ville}
                    </h2>
                    <p className="mt-1 text-sm font-semibold text-brand-yellow">
                      {formatDate(edition.date_debut, false)} – {formatDate(edition.date_fin, true)}
                    </p>
                    {edition.description && (
                      <p className="mt-2 max-w-xl text-sm text-white/85 sm:text-base">
                        {edition.description}
                      </p>
                    )}
                    {edition.statut === "terminee" && (
                      <Link
                        href={`/galerie/${edition.id}`}
                        className="mt-4 inline-flex items-center gap-2 rounded-full bg-brand-yellow px-4 py-2 text-xs font-semibold uppercase tracking-caps text-stone-950 transition hover:bg-white"
                      >
                        Revivre cette étape →
                      </Link>
                    )}
                  </div>
                </article>
              </li>
            </Reveal>
          );
        })}
      </ol>
      </TimelineProgress>
    </div>
    </PageBackdrop>
  );
}
