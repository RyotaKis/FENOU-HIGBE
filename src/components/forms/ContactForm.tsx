"use client";

import Image from "next/image";
import { useState, type FormEvent } from "react";
import { markerFont } from "@/lib/fonts";

/** Cachet de la poste (tampon rond) posé sur la carte. */
function Postmark({ label, className = "" }: { label: string; className?: string }) {
  return (
    <svg viewBox="0 0 120 120" aria-hidden="true" className={className}>
      <defs>
        <path id="postmark-arc" d="M60 60 m-42 0 a42 42 0 1 1 84 0 a42 42 0 1 1 -84 0" />
      </defs>
      <circle cx="60" cy="60" r="54" fill="none" stroke="currentColor" strokeWidth="3" />
      <circle cx="60" cy="60" r="32" fill="none" stroke="currentColor" strokeWidth="2" />
      <text fontSize="11" fontWeight="700" letterSpacing="3" fill="currentColor">
        <textPath href="#postmark-arc">COTONOU · BÉNIN · FENOU HIGBÉ ·</textPath>
      </text>
      <text x="60" y="66" textAnchor="middle" fontSize="12" fontWeight="800" fill="currentColor">
        {label}
      </text>
    </svg>
  );
}

const lineInput =
  "mt-1 w-full border-0 border-b-2 border-dashed border-brand-brown/30 bg-transparent px-0 py-2 text-brand-brown placeholder:text-brand-brown/35 focus:border-brand-orange focus:outline-none focus:ring-0";

/** Formulaire de contact présenté comme une carte postale. */
export function ContactForm() {
  const [status, setStatus] = useState<"idle" | "loading" | "sent" | "error">("idle");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    // Le formulaire est gardé avant l'attente : event.currentTarget n'existe plus après.
    const form = event.currentTarget;
    setStatus("loading");
    const formData = new FormData(form);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        body: JSON.stringify(Object.fromEntries(formData)),
        headers: { "Content-Type": "application/json" },
      });
      if (!res.ok) throw new Error("request failed");
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }

  return (
    <div className="postcard relative overflow-hidden rounded-sm bg-[#fffaf0] shadow-warm">
      {/* Liseré « par avion » */}
      <div className="postcard-border h-2.5" aria-hidden="true" />

      {status === "sent" ? (
        <div className="relative flex min-h-80 flex-col items-center justify-center gap-4 p-8 text-center">
          <Postmark label="ENVOYÉ" className="stamp-in h-32 w-32 text-brand-orange" />
          <p className={`${markerFont.className} text-3xl text-brand-brown sm:text-4xl`}>
            Bien reçu, merci !
          </p>
          <p className="max-w-sm font-medium text-brand-brown/75">
            Ta carte est arrivée chez nous. On te répond très vite.
          </p>
          <button
            type="button"
            onClick={() => setStatus("idle")}
            className="mt-2 text-xs font-semibold uppercase tracking-caps text-brand-orange underline-offset-4 hover:underline"
          >
            Écrire une autre carte
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="grid gap-8 p-6 sm:p-8 md:grid-cols-[1.25fr_1fr] md:gap-0">
          <input
            type="text"
            name="site_web"
            tabIndex={-1}
            autoComplete="off"
            aria-hidden="true"
            className="absolute left-[-9999px] h-0 w-0 opacity-0"
          />

          {/* Côté gauche : le message */}
          <div className="order-2 md:order-1 md:border-r-2 md:border-dashed md:border-brand-brown/20 md:pr-8">
            <p className={`${markerFont.className} text-2xl text-brand-brown sm:text-3xl`}>
              Chère équipe Fenou,
            </p>
            <label className="sr-only" htmlFor="message">
              Message
            </label>
            <textarea
              id="message"
              name="message"
              rows={7}
              required
              placeholder="Écris ton message ici…"
              className="postcard-lines mt-3 w-full resize-none border-0 bg-transparent px-0 text-brand-brown placeholder:text-brand-brown/35 focus:outline-none focus:ring-0"
            />
          </div>

          {/* Côté droit : timbre, cachet et « adresse » de l'expéditeur */}
          <div className="order-1 flex flex-col md:order-2 md:pl-8">
            <div className="flex items-start justify-between gap-4">
              <Postmark label="2026" className="h-20 w-20 -rotate-12 text-brand-brown/25 sm:h-24 sm:w-24" />
              <div className="stamp rotate-3 transition-transform duration-300 hover:rotate-0 hover:scale-105">
                <div className="flex h-24 w-20 flex-col items-center justify-between bg-brand-yellow p-2">
                  <Image
                    src="/logo/fenou-higbe-dark.png"
                    alt=""
                    width={64}
                    height={40}
                    className="h-auto w-14"
                  />
                  <span className="text-[9px] font-bold uppercase tracking-caps text-brand-brown">
                    Bénin
                  </span>
                </div>
              </div>
            </div>

            <div className="mt-6 space-y-5 md:mt-auto">
              <p className="text-[11px] font-semibold uppercase tracking-caps text-brand-orange">
                De la part de
              </p>
              <div>
                <label className="text-xs font-semibold uppercase tracking-caps text-brand-brown/60" htmlFor="nom">
                  Nom
                </label>
                <input id="nom" name="nom" required placeholder="Ton nom" className={lineInput} />
              </div>
              <div>
                <label className="text-xs font-semibold uppercase tracking-caps text-brand-brown/60" htmlFor="email">
                  E-mail
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  placeholder="toi@exemple.com"
                  className={lineInput}
                />
              </div>
            </div>
          </div>

          <div className="order-3 flex flex-wrap items-center gap-4 md:col-span-2 md:mt-8">
            <button
              type="submit"
              disabled={status === "loading"}
              className="rounded-full bg-ink px-7 py-3 text-sm font-semibold uppercase tracking-caps text-brand-yellow transition-transform hover:-translate-y-0.5 disabled:opacity-60"
            >
              {status === "loading" ? "On poste ta carte…" : "Poster ma carte ✉"}
            </button>
            {status === "error" && (
              <p className="text-sm font-medium text-red-700">
                La carte n&apos;est pas partie, réessaie dans un instant.
              </p>
            )}
          </div>
        </form>
      )}
    </div>
  );
}
