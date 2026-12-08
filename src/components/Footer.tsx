import Image from "next/image";
import Link from "next/link";
import { getSiteLogo } from "@/lib/pageContent";
import { NewsletterForm } from "@/components/forms/NewsletterForm";
import { Reveal } from "@/components/motion/Reveal";
import { SocialLinks } from "@/components/SocialLinks";
import { FENOU_HIGBE_SOCIALS } from "@/lib/socialLinks";
import { CitySkyline } from "@/components/poster/CitySkyline";

const NAV_LINKS = [
  { href: "/", label: "Accueil" },
  { href: "/tour-2026", label: "Tour 2026" },
  { href: "/a-venir", label: "À venir" },
  { href: "/galerie", label: "Galerie" },
  { href: "/initiatives", label: "Initiatives" },
  { href: "/contact", label: "Contact" },
];

export async function Footer() {
  const logo = await getSiteLogo();

  return (
    <footer className="footer-site relative z-10 mt-auto">
      {/* Silhouette des villes du Bénin, posée sur le haut du pied de page */}
      <div aria-hidden="true" className="footer-skyline pointer-events-none text-brand-brown">
        <CitySkyline />
      </div>
      <div className="grain relative -mt-px overflow-hidden bg-brand-brown px-4 pb-24 pt-6 text-stone-300 sm:pb-16">
      <Reveal className="relative mx-auto grid max-w-6xl gap-12 sm:grid-cols-3" y={16}>
        <div>
          <Image
            src={logo.footer}
            alt="Fenou Higbé"
            width={608}
            height={306}
            sizes="80px"
            className="h-10 w-auto"
          />
          <p className="mt-4 max-w-sm text-sm text-stone-400">
            Le marché des jeunes entrepreneurs africains.
          </p>
        </div>

        <nav aria-label="Navigation">
          <p className="text-xs font-semibold uppercase tracking-caps text-brand-yellow">
            Navigation
          </p>
          <ul className="mt-4 space-y-2 text-sm">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-stone-400 transition-colors hover:text-white"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <p className="text-xs font-semibold uppercase tracking-caps text-brand-yellow">
            Rejoins la communauté
          </p>
          <SocialLinks
            links={FENOU_HIGBE_SOCIALS}
            variant="dark"
            size="md"
            className="mt-4"
          />
          <p className="mt-6 text-xs text-stone-500">
            Promotrice : Sonita Tossou
            <br />
            Fenou Foods &amp; Packaging
          </p>
          <div className="mt-6">
            <NewsletterForm />
          </div>
        </div>
      </Reveal>
      <p className="relative mx-auto mt-12 max-w-6xl border-t border-white/10 pt-6 text-xs text-stone-500">
        © {new Date().getFullYear()} Fenou Higbé. Tous droits réservés.
      </p>
      </div>
    </footer>
  );
}
