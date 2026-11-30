import Image from "next/image";
import { Fragment } from "react";
import { getAllEditions, isEditionOver } from "@/lib/editions";
import { getWhatsAppLink, EXPOSANT_MESSAGE } from "@/lib/whatsapp";
import { HeroNextEdition } from "@/components/home/HeroNextEdition";
import { getEditionPhotos, getKeyStats } from "@/lib/content";
import { HIGHLIGHT_PHOTOS } from "@/lib/highlights";
import { HowToExhibit, DEFAULT_EXHIBIT_STEPS } from "@/components/home/HowToExhibit";
import { PastEditions, type PastEditionTab } from "@/components/home/PastEditions";
import { PartnersCall } from "@/components/home/PartnersCall";

/** Page mise en cache par Vercel et régénérée au plus toutes les 5 minutes. */
export const revalidate = 300;
import { getPageContent, getHomeLayout, pick, pickList } from "@/lib/pageContent";
import type { ChapterKey } from "@/lib/homeLayout";
import { ChapterSection } from "@/components/ChapterSection";
import { SectionHeading } from "@/components/SectionHeading";
import { CtaLink } from "@/components/CtaLink";
import { Reveal } from "@/components/motion/Reveal";
import { StatCounter } from "@/components/motion/StatCounter";
import { HeroMedia } from "@/components/home/HeroMedia";
import { HeroIntro, HeroIntroItem } from "@/components/home/HeroIntro";
import { PartnersStrip } from "@/components/home/PartnersStrip";
import { getPartners } from "@/lib/content";
import heroLogo from "../../../public/logo/fenou-higbe-white.png";
import commentsImage from "../../../public/images/comm.png";
import standsImage from "../../../public/images/marche-stands-jour.jpg";
import marcheImage from "../../../public/images/marche-fenou.jpg";
import { ProgramGrid, DEFAULT_ACTIVITIES } from "@/components/home/ProgramGrid";
import { TourTeaser } from "@/components/home/TourTeaser";
import { FounderTeaser } from "@/components/home/FounderTeaser";

const FALLBACK_STATS = [
  { id: "exposants", label: "jeunes exposants accompagnés", valeur: "+500" },
  { id: "femmes", label: "d'exposants féminins", valeur: "+80%" },
  { id: "visiteurs", label: "visiteurs cumulés", valeur: "+500 000" },
  { id: "formes", label: "entrepreneurs formés", valeur: "+200" },
  { id: "emplois", label: "emplois temporaires créés", valeur: "+5000" },
  { id: "produits", label: "produits locaux promus", valeur: "+3000" },
  { id: "villes", label: "villes parcourues", valeur: "+4" },
];

const DEFAULT_CONCEPT_ITEMS = [
  {
    title: "Plusieurs exposants",
    text: "Art, agroalimentaire, cosmétique, textile, artisanat, tech...",
  },
  {
    title: "Ateliers pratiques",
    text: "Marketing digital, gestion financière, image de marque.",
  },
  {
    title: "Pitchs & réseau",
    text: "Mises en réseau avec partenaires publics et privés.",
  },
  {
    title: "Podium culturel",
    text: "Musique live, humour, artistes locaux.",
  },
  {
    title: "Femmes entrepreneures",
    text: "Une valorisation concrète, chaque mois.",
  },
  {
    title: "Diffusion live",
    text: "Sur les réseaux sociaux, +500 000 abonnés cumulés.",
  },
];

const DEFAULT_IMPACT_ITEMS = [
  { text: "Une opportunité réelle pour des jeunes souvent exclus des salons classiques" },
  { text: "Des centaines de produits locaux valorisés chaque mois" },
  { text: "Un encouragement concret à l'autonomisation des femmes" },
  { text: "Une communauté entrepreneuriale qui se construit et se soutient" },
  { text: "Une dynamique économique de proximité, accessible et durable" },
  { text: "Une jeunesse outillée et confiante" },
];

export default async function AccueilPage() {
  const [editions, stats, content, layout, partners, photos] = await Promise.all([
    getAllEditions(),
    getKeyStats(),
    getPageContent("home"),
    getHomeLayout(),
    getPartners(),
    getEditionPhotos(),
  ]);

  // Le programme présenté est celui du Grand Fenou Higbé : une fois passé,
  // la section devient un « retour sur » au lieu d'annoncer un événement fini.
  const grandFenou = editions.find((edition) =>
    /grand fenou higb/i.test(edition.description ?? ""),
  );
  const programmeOver = grandFenou ? isEditionOver(grandFenou) : false;
  const nextEdition = editions.find((edition) => !isEditionOver(edition)) ?? null;

  // « Ce qu'on a vécu » : un onglet par édition passée qui a des photos
  // (la plus récente d'abord) ; à défaut, les photos phares du Tour 2026.
  const pastTabs: PastEditionTab[] = editions
    .filter((edition) => isEditionOver(edition))
    .map((edition) => ({
      id: edition.id,
      label: edition.ville.split(" — ")[0],
      sublabel: new Date(`${edition.date_debut}T12:00:00+01:00`).toLocaleDateString("fr-FR", {
        month: "short",
        year: "numeric",
        timeZone: "Africa/Porto-Novo",
      }),
      href: `/galerie/${edition.id}`,
      photos: photos.filter((photo) => photo.edition_id === edition.id),
    }))
    .filter((tab) => tab.photos.length > 0)
    .reverse();
  if (pastTabs.length === 0) {
    pastTabs.push({
      id: "highlights",
      label: "Tour 2026",
      sublabel: "temps forts",
      href: "/galerie",
      photos: HIGHLIGHT_PHOTOS,
    });
  }

  const comment = content.comment_exposer;
  const passees = content.editions_passees;
  const partenairesContent = content.partenaires;
  const exhibitSteps = pickList(content, "exposer_steps", DEFAULT_EXHIBIT_STEPS);

  const displayedStats = stats.length > 0 ? stats : FALLBACK_STATS;

  const hero = content.hero;
  const manifeste = content.manifeste;
  const pourquoiProjet = content.pourquoi_projet;
  const choixFort = content.choix_fort;
  const impactQuote = content.impact_quote;
  const impact = content.impact;
  const programme = content.programme;
  const fondatrice = content.fondatrice;
  const tourTeaser = content.tour_teaser;
  const ctaFinale = content.cta_finale;

  const conceptItems = pickList(content, "concept_items", DEFAULT_CONCEPT_ITEMS);
  const impactItems = pickList(content, "impact_items", DEFAULT_IMPACT_ITEMS);
  const activities = pickList(content, "programme_items", DEFAULT_ACTIVITIES);

  const chapters: Record<ChapterKey, React.ReactNode> = {
    manifeste: (
      <ChapterSection tone="dark" className="text-center">
        <Reveal delay={0.1}>
          {manifeste?.quote ? (
            <blockquote className="mx-auto mt-6 max-w-4xl font-display text-3xl leading-tight sm:text-5xl">
              {manifeste.quote}
            </blockquote>
          ) : (
            <blockquote className="mx-auto mt-6 max-w-4xl font-display text-3xl leading-tight sm:text-5xl">
              &laquo; Ce n&apos;est pas un simple événement. C&apos;est un{" "}
              <span className="italic text-brand-yellow">mouvement</span>. &raquo;
            </blockquote>
          )}
        </Reveal>
      </ChapterSection>
    ),

    chiffres: (
      <ChapterSection tone="cream">
        <SectionHeading
          eyebrow="Le mouvement en chiffres"
          title="Un marché devenu un mouvement"
          align="center"
        />
        <div className="mt-14 grid divide-y divide-neutral-900/10 sm:grid-cols-4 sm:divide-x sm:divide-y-0">
          {displayedStats.slice(0, 4).map((stat) => (
            <StatCounter
              key={stat.id}
              value={stat.valeur}
              label={stat.label}
              className="px-6 py-6 text-center first:pl-0"
            />
          ))}
        </div>
      </ChapterSection>
    ),

    pourquoi_projet: (
      <ChapterSection tone="light">
        <div className="grid items-center gap-12 lg:grid-cols-[1fr_1.1fr]">
          <Reveal>
            {pourquoiProjet?.image ? (
              <Image
                src={pourquoiProjet.image}
                alt=""
                width={640}
                height={800}
                sizes="(min-width: 1024px) 520px, 100vw"
                className="h-auto w-full object-cover shadow-warm"
                style={{ aspectRatio: "4/5" }}
              />
            ) : (
              <Image
                src={standsImage}
                alt="Stands d'exposants au marché Fenou Higbé, en journée"
                placeholder="blur"
                sizes="(min-width: 1024px) 520px, 100vw"
                className="h-auto w-full object-cover shadow-warm"
                style={{ aspectRatio: "4/5" }}
              />
            )}
          </Reveal>
          <div>
            <SectionHeading
              eyebrow={pick(pourquoiProjet, "eyebrow", "Pourquoi ce projet ? Pourquoi Fenou HIGBE ?")}
              title={pick(
                pourquoiProjet,
                "title",
                "Créer un espace concret pour exister, vendre, apprendre — et rêver plus grand",
              )}
              intro={pick(
                pourquoiProjet,
                "intro",
                "Chaque jour au Bénin, des jeunes et des femmes talentueux se battent pour faire connaître leurs produits, vendre, vivre de leur passion. Mais beaucoup manquent de vitrine, de réseau, de soutien.",
              )}
            />
            <Reveal className="mt-6 max-w-xl" delay={0.1}>
              <p className="text-lg text-neutral-600">
                {pick(
                  pourquoiProjet,
                  "body",
                  "C'est de ce constat qu'est né le FENOU HIGBÉ, un marché festif et inclusif. Chaque mois, dans différentes villes du Bénin, bon nombre de jeunes entrepreneurs installent leur savoir-faire, leurs produits, leurs espoirs — et le public répond présent.",
                )}
              </p>
            </Reveal>
          </div>
        </div>
      </ChapterSection>
    ),

    concept: (
      <ChapterSection tone="dark">
        <SectionHeading
          eyebrow="Le concept"
          title="Un tremplin. Un lieu de rencontres. Un laboratoire vivant."
          intro="Un marché spécial qui met en lumière les jeunes entrepreneurs africains, mais pas seulement."
          tone="dark"
        />
        <div className="mt-14 grid gap-x-8 gap-y-10 sm:grid-cols-2">
          {conceptItems.map((item, index) => (
            <Reveal key={`${item.title}-${index}`} delay={index * 0.06}>
              <div className="flex gap-4">
                <span className="font-display text-2xl italic text-brand-yellow/70">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div>
                  <p className="font-semibold text-white">{item.title}</p>
                  <p className="mt-1 text-white/70">{item.text}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </ChapterSection>
    ),

    choix_fort: (
      <ChapterSection tone="light">
        <div className="grid items-center gap-12 lg:grid-cols-[1.1fr_1fr]">
          <div>
            <SectionHeading
              eyebrow={pick(choixFort, "eyebrow", "Un choix fort")}
              title={pick(
                choixFort,
                "title",
                "Le marché le plus accessible du pays",
              )}
              intro={pick(
                choixFort,
                "intro",
                "Beaucoup de jeunes n'ont pas encore les moyens d'investir de grosses sommes dans de très grandes expositions, mais ils ont des produits de qualité, des idées innovantes et une envie immense de réussir.",
              )}
            />
            <Reveal className="mt-6 max-w-xl" delay={0.1}>
              <p className="text-lg text-neutral-600">
                {pick(
                  choixFort,
                  "body",
                  "Le FENOU HIGBÉ leur ouvre les portes du marché à un coût symbolique, pour leur donner ce premier tremplin vers la réussite. Chaque mois, plusieurs jeunes entrepreneurs — et pas seulement — exposent, bénéficient d'un stand professionnel, de visibilité médiatique, et surtout d'un public prêt à consommer local.",
                )}
              </p>
            </Reveal>
          </div>
          <Reveal delay={0.1}>
            {choixFort?.image ? (
              <Image
                src={choixFort.image}
                alt=""
                width={640}
                height={800}
                sizes="(min-width: 1024px) 520px, 100vw"
                className="h-auto w-full object-cover shadow-warm"
                style={{ aspectRatio: "4/5" }}
              />
            ) : (
              <Image
                src={marcheImage}
                alt="Visiteurs entre les stands du marché Fenou Higbé"
                placeholder="blur"
                sizes="(min-width: 1024px) 520px, 100vw"
                className="h-auto w-full object-cover shadow-warm"
                style={{ aspectRatio: "4/5" }}
              />
            )}
          </Reveal>
        </div>
      </ChapterSection>
    ),

    impact: (
      <>
        <ChapterSection tone="gold">
          <blockquote className="mx-auto max-w-3xl text-center font-display text-2xl italic leading-snug sm:text-4xl">
            {impactQuote?.quote || (
              <>
                &laquo; Ici, les jeunes entrepreneurs béninois ne rêvent pas —{" "}
                <span className="not-italic">ils vendent, apprennent et tissent des liens</span>. &raquo;
              </>
            )}
          </blockquote>
        </ChapterSection>

        <ChapterSection tone="cream">
          <SectionHeading
            eyebrow={pick(impact, "eyebrow", "L'impact")}
            title={pick(impact, "title", "Ce que ça change")}
            intro={pick(
              impact,
              "intro",
              "Des centaines de jeunes trouvent leur premier client, ou leur premier investisseur.",
            )}
          />
          <div className="mt-12 grid gap-10 lg:grid-cols-[1.3fr_1fr] lg:items-center">
            <ul className="columns-1 gap-6 *:mb-6 *:break-inside-avoid sm:columns-2">
              {impactItems.map((item, index) => (
                <Reveal key={`${item.text}-${index}`} delay={index * 0.06}>
                  <li className="flex gap-3 text-neutral-700">
                    <span className="mt-1 text-brand-green">✓</span>
                    <span>{item.text}</span>
                  </li>
                </Reveal>
              ))}
            </ul>
            <Reveal delay={0.3} className="mx-auto w-full max-w-[280px] lg:mx-0">
              <Image
                src={commentsImage}
                alt="Commentaires de visiteurs sur les réseaux sociaux, saluant l'organisation et l'ambiance du Fenou Higbé"
                placeholder="blur"
                sizes="280px"
                className="h-auto w-full"
              />
            </Reveal>
          </div>
        </ChapterSection>
      </>
    ),

    programme: (
      <ChapterSection tone="dark">
        <SectionHeading
          eyebrow={pick(
            programme,
            "eyebrow",
            programmeOver
              ? "Retour sur · 27 octobre – 1er novembre 2026 · Cotonou"
              : "27 octobre – 1er novembre 2026 · Cotonou",
          )}
          title={pick(
            programme,
            "title",
            programmeOver
              ? "Le Grand Fenou Higbé 2026, c'était ça"
              : "Le Grand Fenou Higbé, 4ème édition",
          )}
          intro={pick(
            programme,
            "intro",
            programmeOver
              ? "Une semaine de programme, du coup d'envoi festif à la grande fête de clôture. Merci aux exposants et aux visiteurs — rendez-vous à la prochaine édition !"
              : "Une semaine de programme, du coup d'envoi festif à la grande fête de clôture.",
          )}
          tone="dark"
        />
        <ProgramGrid activities={activities} />
      </ChapterSection>
    ),

    fondatrice: (
      <ChapterSection tone="light">
        <FounderTeaser
          quote={fondatrice?.quote}
          bio={fondatrice?.bio}
          image={fondatrice?.image}
        />
      </ChapterSection>
    ),

    tour_teaser: (
      <ChapterSection tone="cream">
        <SectionHeading
          eyebrow={pick(tourTeaser, "eyebrow", "Toute l'année")}
          title={pick(tourTeaser, "title", "Le Tour 2026")}
          intro={pick(
            tourTeaser,
            "intro",
            "Itinérant sur plusieurs villes du Bénin — chaque édition a sa date, sa ville, son ambiance.",
          )}
        />
        <TourTeaser editions={editions} />
      </ChapterSection>
    ),

    comment_exposer: (
      <ChapterSection tone="dark">
        <SectionHeading
          eyebrow={pick(comment, "eyebrow", "Exposer au Fenou Higbé")}
          title={pick(comment, "title", "De ton idée à ton stand, en 4 étapes")}
          intro={pick(
            comment,
            "intro",
            "Artisan, créatrice, startup, restauratrice : réserver ton espace se fait directement avec l'équipe, sans paperasse.",
          )}
          tone="dark"
        />
        <HowToExhibit steps={exhibitSteps} />
      </ChapterSection>
    ),

    editions_passees: (
      <ChapterSection tone="dark">
        <SectionHeading
          eyebrow={pick(passees, "eyebrow", "Les éditions passées")}
          title={pick(passees, "title", "Ce qu'on a vécu ensemble")}
          intro={pick(
            passees,
            "intro",
            "Des villes, des stands, des rencontres : revivez chaque étape du Tour en images.",
          )}
          tone="dark"
        />
        <PastEditions tabs={pastTabs} />
      </ChapterSection>
    ),

    partenaires: (
      <ChapterSection tone="light" className="text-center">
        <SectionHeading
          eyebrow={pick(partenairesContent, "eyebrow", "Ils nous accompagnent")}
          title={pick(
            partenairesContent,
            "title",
            partners.length > 0 ? "Nos partenaires" : "Devenez partenaire du mouvement",
          )}
          intro={pick(
            partenairesContent,
            "intro",
            "Entreprises, institutions, médias : soutenez la jeunesse entrepreneuriale et gagnez en visibilité auprès d'une communauté de plus de 500 000 abonnés.",
          )}
          align="center"
        />
        <PartnersStrip partners={partners} />
        <PartnersCall />
      </ChapterSection>
    ),

    cta_finale: (
      <ChapterSection tone="gold" className="text-center">
        <p className="text-xs font-semibold uppercase tracking-caps text-neutral-950/60">
          {pick(ctaFinale, "eyebrow", "Rejoignez le mouvement")}
        </p>
        <Reveal delay={0.1}>
          <h2 className="mx-auto mt-4 max-w-3xl font-display text-5xl leading-[0.95] sm:text-7xl">
            {pick(ctaFinale, "title", "Envie d'en faire partie ?")}
          </h2>
        </Reveal>
        <Reveal className="mt-10 flex flex-wrap justify-center gap-4" delay={0.15}>
          <CtaLink href="/contact#formulaire" variant="solid-dark">
            Devenir exposant
          </CtaLink>
          <CtaLink href="/contact#formulaire" variant="outline-dark">
            Devenir partenaire
          </CtaLink>
          <CtaLink href="/contact" variant="outline-dark">
            Nous contacter
          </CtaLink>
        </Reveal>
      </ChapterSection>
    ),
  };

  const orderedChapters = layout.order.filter((key) => !layout.hidden.includes(key));

  return (
    <>
      {/* Hero — toujours en tête, structurellement à part (pleine hauteur, pas un ChapterSection) */}
      <section className="relative flex min-h-dvh flex-col items-start justify-end overflow-hidden px-6 pb-16 pt-28 text-white sm:px-10 sm:pb-20">
        <HeroMedia overrideImage={hero?.image} />
        <HeroIntro>
          <div className="max-w-2xl">
            <HeroIntroItem>
              <h1 className="w-full max-w-[280px] sm:max-w-[420px]">
                <Image
                  src={heroLogo}
                  alt="Fenou Higbé — le marché des jeunes entrepreneurs béninois"
                  priority
                  sizes="(min-width: 640px) 420px, 280px"
                  className="h-auto w-full"
                />
              </h1>
            </HeroIntroItem>

            {nextEdition && (
              <HeroIntroItem>
                <HeroNextEdition edition={nextEdition} />
              </HeroIntroItem>
            )}

            <HeroIntroItem className="mt-8 flex flex-wrap gap-4">
              <CtaLink href={getWhatsAppLink(EXPOSANT_MESSAGE)} variant="primary">
                Réserver mon stand
              </CtaLink>
              <CtaLink href="/tour-2026" variant="ghost-dark">
                Voir le Tour 2026
              </CtaLink>
            </HeroIntroItem>
          </div>
        </HeroIntro>
        <div
          aria-hidden="true"
          className="absolute bottom-6 right-6 hidden h-10 w-6 items-start justify-center border border-white/40 p-1.5 sm:flex"
        >
          <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-white/80" />
        </div>
      </section>

      {orderedChapters.map((key) => (
        <Fragment key={key}>{chapters[key]}</Fragment>
      ))}
    </>
  );
}
