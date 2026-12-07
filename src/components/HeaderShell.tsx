"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState, type ReactNode } from "react";

type HeaderShellProps = {
  logo: ReactNode;
  links: ReactNode;
  mobileNav: ReactNode;
  countdown: ReactNode;
};

/**
 * Coquille cliente de l'en-tête :
 * - se cache quand on descend, réapparaît dès qu'on remonte ;
 * - effet verre dépoli (surtout visible sur mobile, où la barre flotte) ;
 * - sur l'accueil, le compte à rebours n'apparaît qu'une fois le hero dépassé
 *   (le hero a déjà le sien en grand) ; partout ailleurs il est visible.
 */
export function HeaderShell({ logo, links, mobileNav, countdown }: HeaderShellProps) {
  const pathname = usePathname();
  const [hidden, setHidden] = useState(false);
  const [pastHero, setPastHero] = useState(false);

  useEffect(() => {
    let lastY = window.scrollY;
    let frame = 0;

    const update = () => {
      frame = 0;
      const y = window.scrollY;
      const delta = y - lastY;
      if (y < 80) {
        setHidden(false);
        lastY = y;
      } else if (Math.abs(delta) > 8) {
        setHidden(delta > 0);
        lastY = y;
      }
      const hero = document.getElementById("hero");
      setPastHero(hero ? hero.getBoundingClientRect().bottom <= 72 : true);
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
  }, [pathname]);

  const showCountdown = pathname !== "/" || pastHero;

  return (
    <header
      onFocusCapture={() => setHidden(false)}
      className={`fixed inset-x-0 top-0 z-50 p-2 transition-transform duration-300 ease-out md:p-0 ${
        hidden ? "-translate-y-[110%]" : "translate-y-0"
      }`}
    >
      <div className="rounded-2xl border border-white/50 bg-background/55 shadow-warm-sm backdrop-blur-xl backdrop-saturate-150 md:rounded-none md:border-x-0 md:border-t-0 md:border-b-black/5 md:bg-background/85 md:shadow-none">
        <nav className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-3 px-3 sm:px-4">
          {logo}
          <div
            className={`transition-all duration-300 md:order-last ${
              showCountdown ? "opacity-100" : "pointer-events-none scale-95 opacity-0"
            }`}
            aria-hidden={!showCountdown}
          >
            {countdown}
          </div>
          {links}
          {mobileNav}
        </nav>
      </div>
    </header>
  );
}
