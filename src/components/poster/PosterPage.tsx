import type { ReactNode } from "react";
import { FaPhoneAlt, FaWhatsapp } from "react-icons/fa";
import { CitySkyline } from "@/components/poster/CitySkyline";
import { SocialLinks } from "@/components/SocialLinks";
import { FENOU_HIGBE_SOCIALS } from "@/lib/socialLinks";
import { getWhatsAppLink, SONITA_WHATSAPP_NUMBER, WHATSAPP_NUMBER } from "@/lib/whatsapp";

function formatPhone(number: string) {
  // 2290197351639 → 01 97 35 16 39
  return number.slice(3).replace(/(\d{2})(?=\d)/g, "$1 ");
}

/**
 * Habillage « affiche » commun aux pages À venir et Galerie : fond jaune
 * orangé rayonnant, motif qui tourne lentement, silhouette des villes en bas
 * et bande marron avec contacts et réseaux.
 */
export function PosterPage({ children }: { children: ReactNode }) {
  return (
    <section
      className="relative -mt-[72px] overflow-hidden pt-[72px] text-ink md:-mt-14 md:pt-14"
      style={{
        backgroundImage:
          "radial-gradient(ellipse 70% 55% at 50% 72%, #fff8d6 0%, #fbe07a 30%, #f5bd2a 62%, #f2a516 85%, #e48f14 100%)",
      }}
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <svg
          viewBox="0 0 800 800"
          className="spin-slow absolute -left-1/4 -top-1/4 h-[150%] w-[150%] opacity-[0.05]"
          fill="none"
          stroke="currentColor"
          strokeWidth="18"
        >
          {Array.from({ length: 9 }, (_, i) => (
            <circle key={i} cx={400} cy={400} r={40 + i * 42} strokeDasharray={`${30 + i * 6} ${22 + i * 4}`} />
          ))}
        </svg>
      </div>

      <div className="relative">{children}</div>

      <div aria-hidden="true" className="rise relative mt-4 text-brand-brown sm:-mt-4">
        <CitySkyline />
      </div>

      {/* Contacts et réseaux, sur la bande marron */}
      <div className="bg-brand-brown text-white">
        <div className="mx-auto flex max-w-5xl flex-col gap-6 px-5 pb-10 pt-2 sm:flex-row sm:items-center sm:justify-between sm:px-10">
          <div className="space-y-2 font-display text-lg font-bold">
            <a
              href={getWhatsAppLink(undefined, SONITA_WHATSAPP_NUMBER)}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 transition hover:text-brand-yellow"
            >
              <span className="flex gap-1 text-brand-yellow">
                <FaPhoneAlt aria-hidden="true" className="text-sm" />
                <FaWhatsapp aria-hidden="true" />
              </span>
              +229 {formatPhone(SONITA_WHATSAPP_NUMBER)}
            </a>
            <a
              href={getWhatsAppLink(undefined, WHATSAPP_NUMBER)}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 pl-[3.25rem] transition hover:text-brand-yellow"
            >
              » {formatPhone(WHATSAPP_NUMBER)}
            </a>
          </div>
          <div>
            <p className="mb-2 text-xs font-semibold uppercase tracking-caps text-brand-yellow">
              Suivez le Tour
            </p>
            <SocialLinks links={FENOU_HIGBE_SOCIALS} variant="dark" size="md" />
          </div>
        </div>
      </div>
    </section>
  );
}
