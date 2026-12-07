import Image from "next/image";
import Link from "next/link";
import { getNextEdition } from "@/lib/editions";
import { getSiteLogo } from "@/lib/pageContent";
import { HeaderShell } from "@/components/HeaderShell";
import { NavCountdown } from "@/components/Countdown";
import { MobileNav } from "@/components/MobileNav";

const NAV_LINKS = [
  { href: "/", label: "Accueil" },
  { href: "/tour-2026", label: "Tour 2026" },
  { href: "/a-venir", label: "À venir" },
  { href: "/galerie", label: "Galerie" },
  { href: "/initiatives", label: "Initiatives" },
  { href: "/contact", label: "Contact" },
];

export async function Header() {
  const [nextEdition, logo] = await Promise.all([getNextEdition(), getSiteLogo()]);

  return (
    <HeaderShell
      logo={
        <Link href="/" className="flex shrink-0 items-center">
          <Image
            src={logo.header}
            alt="Fenou Higbé"
            width={608}
            height={306}
            priority
            sizes="72px"
            className="h-8 w-auto sm:h-9"
          />
        </Link>
      }
      countdown={
        nextEdition ? (
          <Link href="/tour-2026" aria-label="Voir la prochaine édition">
            <NavCountdown
              targetIso={`${nextEdition.date_debut}T00:00:00+01:00`}
              ville={nextEdition.ville}
            />
          </Link>
        ) : null
      }
      links={
        <ul className="hidden items-center gap-6 text-xs font-medium uppercase tracking-caps md:flex lg:gap-7">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className="group relative py-1 transition-colors hover:text-brand-orange"
              >
                {link.label}
                <span className="absolute inset-x-0 -bottom-0.5 h-px scale-x-0 bg-brand-orange transition-transform duration-200 group-hover:scale-x-100" />
              </Link>
            </li>
          ))}
        </ul>
      }
      mobileNav={<MobileNav links={NAV_LINKS} />}
    />
  );
}
