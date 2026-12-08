import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { getEditionPhotos } from "@/lib/content";
import { getAllEditions } from "@/lib/editions";
import { getPageContent, pick } from "@/lib/pageContent";
import { HIGHLIGHT_PHOTOS } from "@/lib/highlights";
import { markerFont } from "@/lib/fonts";
import { MasonryGrid } from "@/components/gallery/MasonryGrid";
import { PlaceholderImage } from "@/components/PlaceholderImage";
import { PosterPage } from "@/components/poster/PosterPage";
import { PosterHeading } from "@/components/poster/PosterHeading";

export const metadata: Metadata = {
  title: "Galerie",
  description: "Les temps forts du Fenou Higbé en images : marchés, concours, concerts et soirées.",
};

/** Page mise en cache par Vercel et régénérée au plus toutes les 5 minutes. */
export const revalidate = 300;

const TILTS = ["-rotate-2", "rotate-1", "-rotate-1", "rotate-2"];

function formatDate(date: string) {
  return new Date(`${date}T12:00:00+01:00`).toLocaleDateString("fr-FR", {
    timeZone: "Africa/Porto-Novo",
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export default async function GaleriePage() {
  const [editions, photos, content] = await Promise.all([
    getAllEditions(),
    getEditionPhotos(),
    getPageContent("galerie"),
  ]);
  const hero = content.hero;

  const editionsWithPhotos = editions
    .map((edition) => {
      const editionPhotos = photos.filter((p) => p.edition_id === edition.id);
      const cover = edition.cover_image_url ?? editionPhotos[0]?.url ?? null;
      return { edition, cover, count: editionPhotos.length };
    })
    .filter((entry) => entry.count > 0)
    .sort(
      (a, b) => new Date(b.edition.date_debut).getTime() - new Date(a.edition.date_debut).getTime(),
    );

  return (
    <PosterPage>
      <div className="mx-auto max-w-6xl px-5 pt-10 sm:px-10 sm:pt-14">
        <PosterHeading
          eyebrow={pick(hero, "eyebrow", "Ambiance")}
          title={pick(hero, "title", "Galerie")}
          intro={pick(hero, "intro", "Les temps forts du Fenou Higbé en images, édition après édition.")}
        />

        {editionsWithPhotos.length > 0 ? (
          <ul className="mt-12 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {editionsWithPhotos.map(({ edition, cover, count }, index) => {
              const delay = 0.4 + index * 0.08;
              return (
                <li
                  key={edition.id}
                  className="fade-in"
                  style={{ animationDelay: `${delay}s`, ["--fade-y" as string]: "16px" }}
                >
                  <Link href={`/galerie/${edition.id}`} className="group block">
                    {/* Photo façon tirage papier, légèrement inclinée */}
                    <div
                      className={`relative aspect-4/3 overflow-hidden rounded-2xl border-[6px] border-white bg-brand-cream shadow-warm transition duration-500 group-hover:rotate-0 group-hover:scale-[1.02] ${
                        TILTS[index % TILTS.length]
                      }`}
                    >
                      {cover ? (
                        <Image
                          src={cover}
                          alt={edition.ville}
                          fill
                          sizes="(min-width: 1024px) 360px, (min-width: 640px) 50vw, 100vw"
                          className="object-cover transition-transform duration-700 group-hover:scale-110"
                        />
                      ) : (
                        <PlaceholderImage description={edition.ville} aspectRatio="4/3" />
                      )}
                      <span className="absolute right-3 top-3 rounded-full bg-ink/80 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-caps text-brand-yellow">
                        {count} photo{count > 1 ? "s" : ""}
                      </span>
                    </div>
                    <p className="mt-4">
                      <span
                        className="poster-marker font-display text-xl font-semibold text-brand-brown sm:text-2xl"
                        style={{ ["--marker-delay" as string]: `${delay + 0.15}s` }}
                      >
                        {edition.ville}
                      </span>
                    </p>
                    <p className="mt-1 font-display text-lg font-extrabold text-brand-brown">
                      {formatDate(edition.date_debut)}
                    </p>
                    <p className="mt-1 text-xs font-semibold uppercase tracking-caps text-brand-brown/70 underline decoration-brand-brown/30 underline-offset-4 group-hover:text-brand-brown">
                      Voir les photos →
                    </p>
                  </Link>
                </li>
              );
            })}
          </ul>
        ) : (
          <section className="mt-12" aria-labelledby="moments-forts">
            <h2
              id="moments-forts"
              className="fade-in"
              style={{ animationDelay: "0.6s" }}
            >
              <span
                className="poster-marker font-display text-2xl font-semibold text-brand-brown sm:text-3xl"
                style={{ ["--marker-delay" as string]: "0.75s" }}
              >
                Moments forts 2026
              </span>
            </h2>
            <MasonryGrid photos={HIGHLIGHT_PHOTOS} />
          </section>
        )}

        <p className="mt-10 fade-in" style={{ animationDelay: "1s" }}>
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
