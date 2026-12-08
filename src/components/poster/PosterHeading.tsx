import type { ReactNode } from "react";
import { markerFont } from "@/lib/fonts";

type PosterHeadingProps = {
  eyebrow?: string;
  title: string;
  intro?: ReactNode;
  /** h1 par défaut : titre principal de la page. */
  as?: "h1" | "h2";
};

/** Titre manuscrit façon affiche, qui « s'écrit » à l'arrivée sur la page. */
export function PosterHeading({ eyebrow, title, intro, as: Heading = "h1" }: PosterHeadingProps) {
  return (
    <header>
      {eyebrow && (
        <p className="fade-in inline-flex rounded-full bg-ink px-3 py-1 text-[11px] font-semibold uppercase tracking-caps text-brand-yellow">
          {eyebrow}
        </p>
      )}
      <Heading
        className={`${markerFont.className} ink-write mt-4 leading-none text-brand-brown ${
          title.length > 14 ? "text-4xl sm:text-6xl" : "text-6xl sm:text-8xl"
        }`}
      >
        {title}
      </Heading>
      {intro && (
        <p
          className="fade-in mt-5 max-w-2xl font-display text-lg font-semibold text-brand-brown/85 sm:text-xl"
          style={{ animationDelay: "0.5s" }}
        >
          {intro}
        </p>
      )}
    </header>
  );
}
