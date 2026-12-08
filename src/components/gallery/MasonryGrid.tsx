"use client";

import Image from "next/image";
import { useState } from "react";
import type { EditionPhoto } from "@/lib/types";
import { Reveal } from "@/components/motion/Reveal";
import { Lightbox } from "@/components/gallery/Lightbox";

/** Galerie en mosaïque « masonry » : chaque photo garde ses proportions. */
export function MasonryGrid({ photos, className = "mt-10" }: { photos: EditionPhoto[]; className?: string }) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <>
      <div className={`${className} columns-2 gap-3 sm:columns-3 sm:gap-4 lg:columns-4`}>
        {photos.map((photo, index) => (
          <Reveal
            key={photo.id}
            delay={(index % 6) * 0.06}
            scale={0.96}
            className="mb-3 break-inside-avoid sm:mb-4"
          >
            <button
              type="button"
              onClick={() => setOpenIndex(index)}
              className="group block w-full overflow-hidden rounded-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange"
              aria-label={photo.alt ?? "Agrandir la photo"}
            >
              <Image
                src={photo.url}
                alt={photo.alt ?? ""}
                width={photo.width ?? 0}
                height={photo.height ?? 0}
                sizes="(min-width: 1024px) 25vw, (min-width: 640px) 33vw, 50vw"
                style={{ width: "100%", height: "auto" }}
                className="transition-transform duration-500 group-hover:scale-105"
              />
            </button>
          </Reveal>
        ))}
      </div>
      <Lightbox
        photos={photos}
        index={openIndex}
        onClose={() => setOpenIndex(null)}
        onNavigate={setOpenIndex}
      />
    </>
  );
}
