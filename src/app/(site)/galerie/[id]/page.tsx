import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getEditionPhotos } from "@/lib/content";
import { photosForEdition } from "@/lib/highlights";
import { getEdition } from "@/lib/editions";
import { PosterPage } from "@/components/poster/PosterPage";
import { PosterHeading } from "@/components/poster/PosterHeading";
import { MasonryGrid } from "@/components/gallery/MasonryGrid";

/** Page mise en cache par Vercel et régénérée au plus toutes les 5 minutes. */
export const revalidate = 300;

// Pages générées à la première visite puis mises en cache (ISR).
export async function generateStaticParams() {
  return [];
}

type PageProps = { params: Promise<{ id: string }> };

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { id } = await params;
  const edition = await getEdition(id);
  return { title: edition ? `Galerie — ${edition.ville}` : "Galerie" };
}

export default async function EditionGaleriePage({ params }: PageProps) {
  const { id } = await params;
  const [edition, ownPhotos] = await Promise.all([getEdition(id), getEditionPhotos(id)]);

  if (!edition) notFound();
  const photos = photosForEdition(edition, ownPhotos);

  return (
    <PosterPage>
      <div className="mx-auto max-w-6xl px-5 pt-10 sm:px-10 sm:pt-14">
        <Link
          href="/galerie"
          className="text-xs font-semibold uppercase tracking-caps text-brand-brown/80 underline underline-offset-4 hover:text-brand-brown"
        >
          ← Toutes les éditions
        </Link>
        <div className="mt-6">
          <PosterHeading
            eyebrow={new Date(`${edition.date_debut}T12:00:00+01:00`).toLocaleDateString("fr-FR", {
              timeZone: "Africa/Porto-Novo",
              day: "2-digit",
              month: "long",
              year: "numeric",
            })}
            title={edition.ville}
            intro={edition.description ?? undefined}
          />
        </div>
        {photos.length > 0 ? (
          <MasonryGrid photos={photos} />
        ) : (
          <div className="mt-10 rounded-2xl border border-ink/10 bg-white/60 p-6 sm:p-8">
            <p className="font-display text-xl font-bold">
              Les photos de cette étape arrivent bientôt.
            </p>
            <p className="mt-2 text-stone-600">
              En attendant, retrouvez les temps forts du Fenou Higbé dans la galerie.
            </p>
            <Link
              href="/galerie"
              className="mt-5 inline-flex rounded-full bg-ink px-4 py-2 text-xs font-semibold uppercase tracking-caps text-white transition hover:bg-brand-orange"
            >
              Voir la galerie →
            </Link>
          </div>
        )}
      </div>
    </PosterPage>
  );
}
