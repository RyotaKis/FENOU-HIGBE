"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import type { EditionPhoto } from "@/lib/types";
import { Lightbox } from "@/components/gallery/Lightbox";

export type PastEditionTab = {
  id: string;
  label: string;
  sublabel: string;
  href: string;
  photos: EditionPhoto[];
};

/**
 * « Ce qu'on a vécu » : un onglet par édition passée, avec un aperçu de ses
 * photos (agrandissables). Les onglets défilent horizontalement sur mobile.
 */
export function PastEditions({ tabs }: { tabs: PastEditionTab[] }) {
  const [active, setActive] = useState(0);
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const tab = tabs[active];
  if (!tab) return null;
  const photos = tab.photos.slice(0, 9);

  return (
    <div className="mt-10">
      {tabs.length > 1 && (
        <div
          role="tablist"
          aria-label="Éditions passées"
          className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-2 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:px-0"
        >
          {tabs.map((item, index) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={index === active}
              onClick={() => {
                setActive(index);
                setOpenIndex(null);
              }}
              className={`shrink-0 rounded-full border px-4 py-2 text-left text-xs font-semibold uppercase tracking-caps transition ${
                index === active
                  ? "border-brand-yellow bg-brand-yellow text-neutral-950"
                  : "border-white/20 text-white/70 hover:border-white/50 hover:text-white"
              }`}
            >
              {item.label}
              <span className="ml-2 font-normal normal-case tracking-normal opacity-70">{item.sublabel}</span>
            </button>
          ))}
        </div>
      )}

      {/* Mosaïque « masonry » : chaque photo garde ses proportions */}
      <div role="tabpanel" className="mt-6 columns-2 gap-3 sm:columns-3 sm:gap-4">
        {photos.map((photo, index) => (
          <button
            key={photo.id}
            type="button"
            onClick={() => setOpenIndex(index)}
            aria-label={photo.alt ? `Agrandir : ${photo.alt}` : "Agrandir la photo"}
            className="group mb-3 block w-full break-inside-avoid overflow-hidden rounded-xl bg-white/5 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-yellow sm:mb-4"
          >
            <Image
              src={photo.url}
              alt={photo.alt ?? ""}
              width={photo.width ?? 0}
              height={photo.height ?? 0}
              sizes="(min-width: 640px) 33vw, 50vw"
              style={{ width: "100%", height: "auto" }}
              className="transition-transform duration-500 group-hover:scale-105"
            />
          </button>
        ))}
      </div>

      <Link
        href={tab.href}
        className="mt-4 inline-block text-xs font-semibold uppercase tracking-caps text-white underline underline-offset-4 hover:text-brand-yellow"
      >
        Voir toutes les photos →
      </Link>

      <Lightbox
        photos={photos}
        index={openIndex}
        onClose={() => setOpenIndex(null)}
        onNavigate={setOpenIndex}
      />
    </div>
  );
}
