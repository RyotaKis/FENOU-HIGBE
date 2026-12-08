import type { Metadata } from "next";
import { getPageContent, pick, pickList } from "@/lib/pageContent";
import { SOCIALS_BY_VENTURE } from "@/lib/socialLinks";
import { DEFAULT_VENTURES, ventureGallery, withVentureDefaults } from "@/lib/ventures";
import { PosterPage } from "@/components/poster/PosterPage";
import { PosterHeading } from "@/components/poster/PosterHeading";
import {
  InitiativesShowcase,
  type ShowcaseVenture,
} from "@/components/initiatives/InitiativesShowcase";

export const metadata: Metadata = {
  title: "Initiatives & Filiales",
  description:
    "Fenou Foods & Packaging, Fenou Moments, Gala des Fenouloves, Startup Challenge, African Food Challenge, Fenou Xwé : l'écosystème Fenou.",
};

/** Page mise en cache par Vercel et régénérée au plus toutes les 5 minutes. */
export const revalidate = 300;

export default async function InitiativesPage() {
  const content = await getPageContent("initiatives");
  const hero = content.hero;
  const ventures: ShowcaseVenture[] = pickList(content, "ventures", DEFAULT_VENTURES)
    .map(withVentureDefaults)
    .map((venture) => ({
      name: venture.name,
      year: venture.year ?? "",
      category:
        venture.category === "marque" || venture.category === "concours" ? venture.category : "autre",
      description: venture.description ?? "",
      image: venture.image || undefined,
      darkImage: venture.darkImage === "true",
      applyHref: venture.applyHref || undefined,
      gallery: ventureGallery(venture),
      socials: SOCIALS_BY_VENTURE[venture.name] ?? [],
    }));

  return (
    <PosterPage tone="cream">
      <div className="mx-auto max-w-6xl px-5 pt-10 sm:px-10 sm:pt-14">
        <PosterHeading
          eyebrow={pick(hero, "eyebrow", "L'écosystème Fenou")}
          title={pick(hero, "title", "Nos initiatives")}
          intro={pick(
            hero,
            "intro",
            "Le Fenou Higbé n'est qu'une des initiatives portées par notre équipe, au service d'une Afrique qui entreprend.",
          )}
        />
        <InitiativesShowcase ventures={ventures} />
      </div>
    </PosterPage>
  );
}
