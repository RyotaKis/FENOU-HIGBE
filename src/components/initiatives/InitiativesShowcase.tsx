"use client";

import { AnimatePresence, motion } from "motion/react";
import Image from "next/image";
import { useEffect, useMemo, useState } from "react";
import { FaImages, FaTimes } from "react-icons/fa";
import { Lightbox } from "@/components/gallery/Lightbox";
import { SocialLinks } from "@/components/SocialLinks";
import type { SocialLink } from "@/lib/socialLinks";
import type { EditionPhoto } from "@/lib/types";

export type ShowcaseVenture = {
  name: string;
  year: string;
  category: "marque" | "concours" | "autre";
  description: string;
  image?: string;
  darkImage?: boolean;
  applyHref?: string;
  gallery: string[];
  socials: SocialLink[];
};

const CATEGORY_LABEL: Record<ShowcaseVenture["category"], string> = {
  marque: "Marque",
  concours: "Concours & temps fort",
  autre: "Initiative",
};

const FILTERS: { key: "all" | ShowcaseVenture["category"]; label: string }[] = [
  { key: "all", label: "Toutes" },
  { key: "marque", label: "Nos marques" },
  { key: "concours", label: "Concours & temps forts" },
  { key: "autre", label: "Autres" },
];

function Logo({ venture, className }: { venture: ShowcaseVenture; className: string }) {
  return (
    <div
      className={`flex items-center justify-center ${venture.darkImage ? "bg-brown" : "bg-white"} ${className}`}
    >
      {venture.image ? (
        <Image
          src={venture.image}
          alt=""
          width={400}
          height={280}
          sizes="320px"
          className="max-h-full w-auto object-contain"
        />
      ) : (
        <span className="font-display text-4xl font-black text-brand-orange">
          {venture.name.slice(0, 2).toUpperCase()}
        </span>
      )}
    </div>
  );
}

/**
 * Initiatives en cartes : « En savoir plus » ouvre la fiche descriptive,
 * « En images » ouvre les photos de l'initiative en plein écran.
 */
export function InitiativesShowcase({ ventures }: { ventures: ShowcaseVenture[] }) {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]["key"]>("all");
  const [openFiche, setOpenFiche] = useState<ShowcaseVenture | null>(null);
  const [album, setAlbum] = useState<{ photos: EditionPhoto[]; index: number } | null>(null);

  const visible = useMemo(
    () => (filter === "all" ? ventures : ventures.filter((v) => v.category === filter)),
    [filter, ventures],
  );
  const filters = FILTERS.filter(
    (item) => item.key === "all" || ventures.some((v) => v.category === item.key),
  );

  useEffect(() => {
    if (!openFiche) return;
    document.documentElement.style.overflow = "hidden";
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpenFiche(null);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.documentElement.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [openFiche]);

  const showImages = (venture: ShowcaseVenture) => {
    setOpenFiche(null);
    setAlbum({
      index: 0,
      photos: venture.gallery.map((url, index) => ({
        id: `${venture.name}-${index}`,
        edition_id: venture.name,
        url,
        alt: `${venture.name} — photo ${index + 1}`,
        ordre: index,
      })),
    });
  };

  return (
    <>
      {/* Filtres */}
      <div
        role="tablist"
        aria-label="Catégories d'initiatives"
        className="fade-in -mx-5 mt-8 flex gap-2 overflow-x-auto px-5 pb-2 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:px-0"
        style={{ animationDelay: "0.6s" }}
      >
        {filters.map((item) => (
          <button
            key={item.key}
            type="button"
            role="tab"
            aria-selected={filter === item.key}
            onClick={() => setFilter(item.key)}
            className={`shrink-0 rounded-full border px-4 py-2 text-xs font-semibold uppercase tracking-caps transition ${
              filter === item.key
                ? "border-ink bg-ink text-brand-yellow"
                : "border-ink/15 bg-white/60 text-brand-brown hover:border-ink/40"
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      {/* Cartes */}
      <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {visible.map((venture, index) => (
          <li
            key={venture.name}
            className="fade-in"
            style={{ animationDelay: `${0.1 + index * 0.06}s`, ["--fade-y" as string]: "14px" }}
          >
            <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-ink/10 bg-white/80 shadow-warm-sm backdrop-blur-sm transition duration-300 hover:-translate-y-1 hover:shadow-warm">
              <Logo venture={venture} className="h-36 p-6 transition-transform duration-500" />
              <div className="flex flex-1 flex-col p-5">
                <div className="flex flex-wrap items-center gap-2 text-[10px] font-semibold uppercase tracking-caps">
                  <span className="rounded-full bg-brand-yellow/25 px-2.5 py-1 text-brand-brown">
                    {CATEGORY_LABEL[venture.category]}
                  </span>
                  {venture.year && <span className="text-stone-500">{venture.year}</span>}
                </div>
                <h2 className="mt-3 font-display text-xl font-bold leading-tight text-brand-brown">
                  {venture.name}
                </h2>
                <p className="mt-2 line-clamp-2 flex-1 text-sm text-stone-600">{venture.description}</p>
                {venture.socials.length > 0 && (
                  <SocialLinks links={venture.socials} className="mt-4" />
                )}
                <div className="mt-5 flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => setOpenFiche(venture)}
                    className="rounded-full bg-ink px-4 py-2 text-xs font-semibold uppercase tracking-caps text-white transition hover:bg-brand-orange"
                  >
                    En savoir plus
                  </button>
                  {venture.gallery.length > 0 && (
                    <button
                      type="button"
                      onClick={() => showImages(venture)}
                      className="inline-flex items-center gap-2 rounded-full border border-ink/20 px-4 py-2 text-xs font-semibold uppercase tracking-caps text-brand-brown transition hover:border-ink hover:bg-ink/5"
                    >
                      <FaImages aria-hidden="true" /> En images
                    </button>
                  )}
                </div>
              </div>
            </article>
          </li>
        ))}
      </ul>

      {/* Fiche descriptive */}
      <AnimatePresence>
        {openFiche && (
          <motion.div
            className="fixed inset-0 z-[60] flex items-end justify-center bg-ink/60 backdrop-blur-sm sm:items-center sm:p-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpenFiche(null)}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="fiche-titre"
              className="relative max-h-[88vh] w-full max-w-xl overflow-y-auto rounded-t-3xl bg-background shadow-warm sm:rounded-3xl"
              initial={{ y: 40, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 40, opacity: 0 }}
              transition={{ type: "tween", duration: 0.25, ease: "easeOut" }}
              onClick={(event) => event.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => setOpenFiche(null)}
                aria-label="Fermer la fiche"
                autoFocus
                className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-ink/80 text-white transition hover:bg-ink"
              >
                <FaTimes aria-hidden="true" />
              </button>
              <Logo venture={openFiche} className="h-44 p-8" />
              <div className="p-6 sm:p-8">
                <div className="flex flex-wrap items-center gap-2 text-[10px] font-semibold uppercase tracking-caps">
                  <span className="rounded-full bg-brand-yellow/25 px-2.5 py-1 text-brand-brown">
                    {CATEGORY_LABEL[openFiche.category]}
                  </span>
                  {openFiche.year && <span className="text-stone-500">{openFiche.year}</span>}
                </div>
                <h2 id="fiche-titre" className="mt-3 font-display text-2xl font-bold text-brand-brown sm:text-3xl">
                  {openFiche.name}
                </h2>
                <p className="mt-4 leading-relaxed text-stone-700">{openFiche.description}</p>

                {openFiche.socials.length > 0 && (
                  <div className="mt-6">
                    <p className="text-[11px] font-semibold uppercase tracking-caps text-brand-orange">
                      Suivre {openFiche.name}
                    </p>
                    <SocialLinks links={openFiche.socials} size="md" className="mt-2" />
                  </div>
                )}

                <div className="mt-7 flex flex-wrap gap-2">
                  {openFiche.gallery.length > 0 && (
                    <button
                      type="button"
                      onClick={() => showImages(openFiche)}
                      className="inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-xs font-semibold uppercase tracking-caps text-white transition hover:bg-brand-orange"
                    >
                      <FaImages aria-hidden="true" /> Voir en images
                    </button>
                  )}
                  {openFiche.applyHref && (
                    <a
                      href={openFiche.applyHref}
                      target={openFiche.applyHref.startsWith("http") ? "_blank" : undefined}
                      rel={openFiche.applyHref.startsWith("http") ? "noopener noreferrer" : undefined}
                      className="rounded-full bg-brand-yellow px-5 py-2.5 text-xs font-semibold uppercase tracking-caps text-stone-950 transition hover:brightness-105"
                    >
                      Postuler
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <Lightbox
        photos={album?.photos ?? []}
        index={album ? album.index : null}
        onClose={() => setAlbum(null)}
        onNavigate={(index) => setAlbum((current) => (current ? { ...current, index } : current))}
      />
    </>
  );
}
