import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/motion/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import type { Venture } from "@/lib/ventures";

type InitiativesTeaserProps = {
  ventures: Venture[];
  eyebrow: string;
  title: string;
  intro: string;
};

/** Les initiatives de l'écosystème Fenou, en vitrine de logos cliquables. */
export function InitiativesTeaser({ ventures, eyebrow, title, intro }: InitiativesTeaserProps) {
  const withLogo = ventures.filter((venture) => venture.image);
  const others = ventures.filter((venture) => !venture.image);

  return (
    <>
      <div className="flex flex-wrap items-end justify-between gap-6">
        <SectionHeading eyebrow={eyebrow} title={title} intro={intro} />
        <Link
          href="/initiatives"
          className="text-xs font-semibold uppercase tracking-caps underline underline-offset-4 hover:text-brand-orange"
        >
          Toutes les initiatives →
        </Link>
      </div>

      <ul className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
        {withLogo.map((venture, index) => (
          <li key={venture.name} className="h-full">
            <Reveal delay={index * 0.05} className="h-full">
              <Link
                href="/initiatives"
                className={`group flex h-full flex-col overflow-hidden rounded-2xl border border-black/5 transition-shadow hover:shadow-warm ${
                  venture.darkImage === "true" ? "bg-pinkblack text-white" : "bg-white"
                }`}
              >
                <span className="flex h-28 items-center justify-center p-4">
                  <Image
                    src={venture.image!}
                    alt=""
                    width={240}
                    height={160}
                    sizes="200px"
                    className="max-h-full w-auto object-contain transition-transform duration-300 group-hover:scale-105"
                  />
                </span>
                <span className="mt-auto px-4 pb-4 text-xs font-semibold leading-snug">
                  {venture.name}
                </span>
              </Link>
            </Reveal>
          </li>
        ))}
      </ul>

      {others.length > 0 && (
        <p className="mt-6 text-sm text-neutral-600">
          Et aussi :{" "}
          {others.map((venture, index) => (
            <span key={venture.name}>
              {index > 0 && " · "}
              <span className="font-semibold text-neutral-900">{venture.name}</span>
            </span>
          ))}
        </p>
      )}
    </>
  );
}
