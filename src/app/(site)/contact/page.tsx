import type { Metadata } from "next";
import { FaEnvelope, FaHandshake, FaPhone, FaStore, FaUsers, FaWhatsapp } from "react-icons/fa";
import type { IconType } from "react-icons";
import { ContactForm } from "@/components/forms/ContactForm";
import { PosterPage } from "@/components/poster/PosterPage";
import { PosterHeading } from "@/components/poster/PosterHeading";
import { markerFont } from "@/lib/fonts";
import { SocialLinks } from "@/components/SocialLinks";
import { FENOU_HIGBE_SOCIALS } from "@/lib/socialLinks";
import { Reveal } from "@/components/motion/Reveal";
import { getPageContent, pick } from "@/lib/pageContent";
import { getWhatsAppLink } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: "Contact",
  description: "Devenir exposant ou partenaire du Fenou Higbé, ou simplement nous écrire : WhatsApp, téléphone, e-mail et formulaire.",
};

/** Page mise en cache par Vercel et régénérée au plus toutes les 5 minutes. */
export const revalidate = 300;

type WhatsAppCta = {
  icon: IconType;
  title: string;
  description: string;
  message: string;
  /** Légère inclinaison façon note épinglée sur l'affiche. */
  tilt: string;
};

const WHATSAPP_CTAS: WhatsAppCta[] = [
  {
    icon: FaStore,
    title: "Devenir exposant",
    description:
      "Réserve ton stand et présente tes produits ou services au prochain marché Fenou Higbé.",
    message: "Bonjour, je souhaite devenir exposant au Fenou Higbé.",
    tilt: "-1.5deg",
  },
  {
    icon: FaHandshake,
    title: "Devenir partenaire",
    description:
      "Accompagne le mouvement Fenou Higbé et gagne en visibilité auprès de sa communauté.",
    message: "Bonjour, je souhaite devenir partenaire du Fenou Higbé.",
    tilt: "1deg",
  },
  {
    icon: FaUsers,
    title: "Rejoindre la communauté",
    description:
      "Reste connecté aux actualités, aux prochaines éditions et aux temps forts du Fenou Higbé.",
    message: "Bonjour, je souhaite rejoindre la communauté Fenou Higbé.",
    tilt: "-0.75deg",
  },
];

export default async function ContactPage() {
  const content = await getPageContent("contact");
  const hero = content.hero;
  const coordonnees = content.coordonnees;

  const telephone = pick(coordonnees, "telephone", "+229 01 9735 1639 · +229 01 9627 1395");
  const email = pick(coordonnees, "email", "packaging.fenou@gmail.com");
  const numeros = telephone.split("·").map((n) => n.trim());

  return (
    <PosterPage tone="cream">
      <div className="mx-auto max-w-5xl px-5 pt-10 sm:px-10 sm:pt-14">
        <PosterHeading
          eyebrow={pick(hero, "eyebrow", "Une question ?")}
          title={pick(hero, "title", "Écris-nous !")}
          intro={pick(hero, "intro", "Écris-nous, on te répond au plus vite.")}
        />

        {/* Trois notes épinglées : la discussion démarre directement sur WhatsApp */}
        <div className="mt-12 grid gap-8 sm:grid-cols-3 sm:gap-6">
          {WHATSAPP_CTAS.map((cta, index) => (
            <Reveal key={cta.title} delay={index * 0.1}>
              <a
                href={getWhatsAppLink(cta.message)}
                target="_blank"
                rel="noopener noreferrer"
                style={{ rotate: cta.tilt }}
                className="group relative flex h-full flex-col bg-white p-6 pt-8 shadow-warm-sm transition-all duration-300 hover:-translate-y-1 hover:rotate-0! hover:shadow-warm"
              >
                {/* Bout de scotch */}
                <span
                  aria-hidden="true"
                  className="absolute -top-3 left-1/2 h-6 w-20 -translate-x-1/2 -rotate-3 bg-brand-yellow/60"
                />
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-ink text-xl text-brand-yellow transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6">
                  <cta.icon />
                </div>
                <h3 className="mt-4 font-display text-lg font-bold text-brand-brown">{cta.title}</h3>
                <p className="mt-2 flex-1 text-sm text-brand-brown/75">{cta.description}</p>
                <span className="mt-5 inline-flex w-fit items-center gap-2 text-xs font-semibold uppercase tracking-caps text-brand-orange">
                  <FaWhatsapp className="text-base" /> Discuter sur WhatsApp
                  <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
                </span>
              </a>
            </Reveal>
          ))}
        </div>

        {/* Ligne directe */}
        <Reveal
          delay={0.2}
          className="mt-12 flex flex-col gap-6 rounded-sm bg-brand-brown p-6 text-brand-cream sm:flex-row sm:items-center sm:justify-between sm:p-7"
        >
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-caps text-brand-yellow">
              Ligne directe
            </p>
            <div className="mt-3 flex flex-wrap gap-x-8 gap-y-3 text-sm font-medium">
              {numeros.map((numero) => (
                <a
                  key={numero}
                  href={`tel:${numero.replace(/[^\d+]/g, "")}`}
                  className="flex items-center gap-2 transition-colors hover:text-brand-yellow"
                >
                  <FaPhone className="text-brand-yellow" /> {numero}
                </a>
              ))}
              <a
                href={`mailto:${email}`}
                className="flex items-center gap-2 transition-colors hover:text-brand-yellow"
              >
                <FaEnvelope className="text-brand-yellow" /> {email}
              </a>
            </div>
          </div>
          <SocialLinks links={FENOU_HIGBE_SOCIALS} variant="dark" />
        </Reveal>

        {/* Formulaire en carte postale */}
        <section id="formulaire" className="mt-16 mb-10 scroll-mt-24">
          <div className="flex items-end gap-3">
            <h2 className={`${markerFont.className} -rotate-2 text-3xl text-brand-brown sm:text-4xl`}>
              Ou envoie-nous une carte !
            </h2>
            <svg
              viewBox="0 0 60 50"
              aria-hidden="true"
              className="mb-[-1.5rem] hidden h-12 w-14 text-brand-orange sm:block"
            >
              <path
                d="M4 6 C 26 4, 44 14, 46 40"
                fill="none"
                stroke="currentColor"
                strokeWidth="3"
                strokeLinecap="round"
              />
              <path
                d="M36 32 L46 42 L54 30"
                fill="none"
                stroke="currentColor"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
          <Reveal delay={0.1} className="mt-8">
            <div className="float" style={{ "--float-r": "-0.6deg" } as React.CSSProperties}>
              <ContactForm />
            </div>
          </Reveal>
        </section>
      </div>
    </PosterPage>
  );
}
