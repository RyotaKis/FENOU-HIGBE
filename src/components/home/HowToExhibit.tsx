import { Reveal } from "@/components/motion/Reveal";
import { CtaLink } from "@/components/CtaLink";
import { EXPOSANT_MESSAGE, getWhatsAppLink } from "@/lib/whatsapp";

export type ExhibitStep = { title: string; text: string };

export const DEFAULT_EXHIBIT_STEPS: ExhibitStep[] = [
  {
    title: "Écris-nous sur WhatsApp",
    text: "Présente ton activité, tes produits et l'édition qui t'intéresse.",
  },
  {
    title: "Choisis ta formule",
    text: "On t'envoie les formules de stand et les modalités en direct.",
  },
  {
    title: "Installe ton stand",
    text: "Le jour J, ton espace t'attend. L'équipe t'accompagne pour la mise en place.",
  },
  {
    title: "Vends & rencontre",
    text: "Des milliers de visiteurs, des ateliers, du réseau et de la visibilité sur nos pages.",
  },
];

const STEP_COLORS = ["bg-brand-yellow text-neutral-950", "bg-brand-orange text-white", "bg-brand-green text-white", "bg-white text-neutral-950"];

/** « Comment exposer » : le parcours de l'exposant en étapes numérotées. */
export function HowToExhibit({ steps }: { steps: ExhibitStep[] }) {
  return (
    <>
      <ol className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {steps.map((step, index) => (
          <Reveal key={`${step.title}-${index}`} delay={index * 0.06}>
            <li className="flex h-full flex-col border border-white/10 bg-white/5 p-6">
              <span
                aria-hidden="true"
                className={`flex h-10 w-10 items-center justify-center rounded-full font-display text-lg font-bold ${STEP_COLORS[index % STEP_COLORS.length]}`}
              >
                {index + 1}
              </span>
              <p className="mt-5 font-display text-lg font-semibold text-white">{step.title}</p>
              <p className="mt-2 text-sm text-white/70">{step.text}</p>
            </li>
          </Reveal>
        ))}
      </ol>
      <div className="mt-10">
        <CtaLink href={getWhatsAppLink(EXPOSANT_MESSAGE)} variant="primary">
          Réserver mon stand sur WhatsApp
        </CtaLink>
      </div>
    </>
  );
}
