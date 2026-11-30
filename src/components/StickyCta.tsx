import { FaWhatsapp } from "react-icons/fa";
import { EXPOSANT_MESSAGE, getWhatsAppLink } from "@/lib/whatsapp";

/**
 * Bouton « Réserver mon stand » toujours visible en bas d'écran (comme le
 * « Acheter mon pass » des sites de festival). Ouvre WhatsApp avec un
 * message déjà rédigé. Pur HTML/CSS : aucun JavaScript à charger.
 */
export function StickyCta() {
  return (
    <a
      href={getWhatsAppLink(EXPOSANT_MESSAGE)}
      target="_blank"
      rel="noopener noreferrer"
      className="fade-in fixed bottom-[max(1rem,env(safe-area-inset-bottom))] right-4 z-40 inline-flex items-center gap-2 rounded-full bg-brand-orange px-5 py-3 text-xs font-semibold uppercase tracking-caps text-white shadow-warm transition hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-yellow sm:bottom-6 sm:right-6"
      style={{ animationDelay: "1s" }}
    >
      <FaWhatsapp aria-hidden="true" className="text-lg" />
      Réserver mon stand
    </a>
  );
}
