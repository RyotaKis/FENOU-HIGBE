import { CtaLink } from "@/components/CtaLink";
import { PARTENAIRE_MESSAGE, getWhatsAppLink } from "@/lib/whatsapp";

/** Appel aux partenaires, affiché sous les logos (ou seul tant qu'il n'y en a aucun). */
export function PartnersCall() {
  return (
    <div className="mt-10 flex flex-wrap justify-center gap-4">
      <CtaLink href={getWhatsAppLink(PARTENAIRE_MESSAGE)} variant="solid-dark">
        Devenir partenaire
      </CtaLink>
    </div>
  );
}
