"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { FaWhatsapp } from "react-icons/fa";
import { EXPOSANT_MESSAGE, getWhatsAppLink } from "@/lib/whatsapp";

/**
 * Bouton « Réserver mon stand » flottant en bas d'écran (comme le « Acheter
 * mon pass » des sites de festival). Sur l'accueil, il n'apparaît qu'une fois
 * le hero dépassé : le hero a déjà son propre bouton.
 */
export function StickyCta() {
  const pathname = usePathname();
  const onHome = pathname === "/";
  const [pastHero, setPastHero] = useState(false);

  useEffect(() => {
    if (!onHome) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      setPastHero(window.scrollY > window.innerHeight * 0.7);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    frame = requestAnimationFrame(update);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [onHome]);

  const visible = !onHome || pastHero;

  return (
    <a
      href={getWhatsAppLink(EXPOSANT_MESSAGE)}
      target="_blank"
      rel="noopener noreferrer"
      tabIndex={visible ? undefined : -1}
      aria-hidden={visible ? undefined : true}
      className={`fixed bottom-[max(1rem,env(safe-area-inset-bottom))] right-4 z-40 inline-flex items-center gap-2 rounded-full bg-brand-orange px-5 py-3 text-xs font-semibold uppercase tracking-caps text-white shadow-warm transition duration-300 hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-yellow sm:bottom-6 sm:right-6 ${
        visible ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0"
      }`}
    >
      <FaWhatsapp aria-hidden="true" className="text-lg" />
      Réserver mon stand
    </a>
  );
}
