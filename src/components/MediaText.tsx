import Image, { type StaticImageData } from "next/image";
import type { ReactNode } from "react";
import { Reveal } from "@/components/motion/Reveal";

type MediaTextProps = {
  image: string | StaticImageData;
  alt: string;
  /** Côté de l'image sur ordinateur. */
  imageSide?: "left" | "right";
  children: ReactNode;
};

/**
 * Texte + photo.
 * - Ordinateur : photo à côté du texte.
 * - Mobile/tablette : le texte passe par-dessus la photo (voile marron),
 *   au lieu d'empiler le texte puis l'image.
 */
export function MediaText({ image, alt, imageSide = "left", children }: MediaTextProps) {
  const isStatic = typeof image !== "string";
  return (
    <Reveal className="relative overflow-hidden rounded-2xl shadow-warm lg:grid lg:grid-cols-2 lg:items-center lg:gap-12 lg:overflow-visible lg:rounded-none lg:shadow-none">
      <div
        className={`absolute inset-0 lg:relative lg:inset-auto lg:aspect-4/5 lg:overflow-hidden lg:rounded-2xl lg:shadow-warm ${
          imageSide === "left" ? "lg:order-first" : "lg:order-last"
        }`}
      >
        <Image
          src={image}
          alt={alt}
          fill
          placeholder={isStatic ? "blur" : "empty"}
          sizes="(min-width: 1024px) 560px, 100vw"
          className="object-cover"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-linear-to-t from-ink/90 via-ink/65 to-ink/30 lg:hidden"
        />
      </div>
      <div className="relative px-5 py-10 text-white sm:px-8 sm:py-14 lg:p-0 lg:text-stone-900">
        {children}
      </div>
    </Reveal>
  );
}
