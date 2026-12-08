import type { Metadata } from "next";
import Link from "next/link";
import { getEditionPhotos } from "@/lib/content";
import { getAllEditions, isEditionOver } from "@/lib/editions";
import { getPageContent, pick } from "@/lib/pageContent";
import { photosForEdition } from "@/lib/highlights";
import { markerFont } from "@/lib/fonts";
import { MasonryGrid } from "@/components/gallery/MasonryGrid";
import { PosterPage } from "@/components/poster/PosterPage";
import { PosterHeading } from "@/components/poster/PosterHeading";

export const metadata: Metadata = {
  title: "Galerie",
  description: "Les temps forts du Fenou Higbé en images, édition par édition.",
};

/** Page mise en cache par Vercel et régénérée au plus toutes les 5 minutes. */
export const revalidate = 300;

/** Photos affichées par édition sur cette page (le reste sur la page de l'édition). */
const PREVIEW_COUNT = 8;

function formatRange(debut: string, fin: string) {
  const options = { timeZone: "Africa/Porto-Novo" } as const;
  const start = new Date(`${debut}T12:00:00+01:00`);
  const end = new Date(`${fin}T12:00:00+01:00`);
  const startText = start.toLocaleDateString("fr-FR", {
    ...options,
    day: "numeric",
    ...(start.getUTCMonth() === end.getUTCMonth() ? {} : { month: "long" }),
  });
  const endText = end.toLocaleDateString("fr-FR", { ...options, day: "numeric", month: "long", year: "numeric" });
  return `${startText} – ${endText}`;
}

export default async function GaleriePage() {
  const [editions, photos, content] = await Promise.all([
    getAllEditions(),
    getEditionPhotos(),
    getPageContent("galerie"),
  ]);
  const hero = content.hero;

  // Éditions passées, la plus récente d'abord, chacune avec ses photos.
  const albums = editions
    .filter((edition) => isEditionOver(edition))
    .reverse()
    .map((edition) => ({ edition, photos: photosForEdition(edition, photos) }));

  return (
    <PosterPage>
      <div className="mx-auto max-w-6xl px-5 pt-10 sm:px-10 sm:pt-14">
        <PosterHeading
          eyebrow={pick(hero, "eyebrow", "Ambiance")}
          title={pick(hero, "title", "Galerie")}
          intro={pick(hero, "intro", "Les temps forts du Fenou Higbé en images, édition par édition.")}
        />

        {/* Sommaire : accès direct à chaque édition */}
        {albums.length > 1 && (
          <nav aria-label="Éditions" className="fade-in mt-8" style={{ animationDelay: "0.6s" }}>
            <ul className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-2 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:px-0">
              {albums.map(({ edition, photos: albumPhotos }) => (
                <li key={edition.id} className="shrink-0">
                  <a
                    href={`#edition-${edition.id}`}
                    className="inline-flex items-center gap-2 rounded-full border border-ink/15 bg-white/60 px-3.5 py-1.5 text-xs font-semibold text-brand-brown transition hover:bg-ink hover:text-brand-yellow"
                  >
                    {edition.ville.split(" — ")[0]}
                    <span className="font-normal opacity-70">
                      {new Date(`${edition.date_debut}T12:00:00+01:00`).toLocaleDateString("fr-FR", {
                        timeZone: "Africa/Porto-Novo",
                        month: "short",
                      })}
                    </span>
                    {albumPhotos.length > 0 && (
                      <span className="h-1.5 w-1.5 rounded-full bg-brand-green" aria-label="photos disponibles" />
                    )}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        )}

        <div className="mt-10 space-y-10 sm:mt-12 sm:space-y-16">
          {albums.map(({ edition, photos: albumPhotos }, index) => (
            <section
              key={edition.id}
              id={`edition-${edition.id}`}
              aria-labelledby={`titre-${edition.id}`}
              className="scroll-mt-28"
            >
              <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-2">
                <div>
                  <h2 id={`titre-${edition.id}`} className="reveal">
                    <span
                      className="poster-marker font-display text-2xl font-semibold text-brand-brown sm:text-3xl"
                      style={{ ["--marker-delay" as string]: index < 2 ? `${0.7 + index * 0.2}s` : "0.1s" }}
                    >
                      {edition.ville}
                    </span>
                  </h2>
                  <p className="mt-1.5 font-display text-lg font-extrabold text-brand-brown sm:text-xl">
                    {formatRange(edition.date_debut, edition.date_fin)}
                  </p>
                  {edition.description && (
                    <p className="mt-0.5 text-sm text-brand-brown/75">{edition.description}</p>
                  )}
                </div>
                {albumPhotos.length > 0 && (
                  <Link
                    href={`/galerie/${edition.id}`}
                    className="text-xs font-semibold uppercase tracking-caps text-brand-brown underline decoration-brand-brown/30 underline-offset-4 hover:decoration-brand-brown"
                  >
                    {albumPhotos.length > PREVIEW_COUNT
                      ? `Voir les ${albumPhotos.length} photos →`
                      : `${albumPhotos.length} photo${albumPhotos.length > 1 ? "s" : ""} →`}
                  </Link>
                )}
              </div>

              {albumPhotos.length > 0 ? (
                <MasonryGrid photos={albumPhotos.slice(0, PREVIEW_COUNT)} className="mt-5" />
              ) : (
                <p className="mt-5 rounded-2xl border-2 border-dashed border-ink/20 bg-white/35 px-5 py-6 text-sm font-medium text-brand-brown/80">
                  Les photos de cette édition arrivent bientôt.
                </p>
              )}
            </section>
          ))}
        </div>

        <p className="mt-14 fade-in" style={{ animationDelay: "1s" }}>
          <Link
            href="/a-venir"
            className={`${markerFont.className} wiggle inline-block text-3xl leading-tight text-[#e5401c] transition-colors hover:text-brand-brown sm:text-4xl`}
          >
            Viens vivre
            <br />
            la prochaine étape&nbsp;!
          </Link>
        </p>
      </div>
    </PosterPage>
  );
}
