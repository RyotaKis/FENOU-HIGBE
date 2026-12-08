import type { Metadata } from "next";
import Image from "next/image";
import { FaWhatsapp } from "react-icons/fa";
import { PosterPage } from "@/components/poster/PosterPage";
import { markerFont as marker } from "@/lib/fonts";
import { TOUR_2027, type Tour2027Stop } from "@/lib/tour2027";
import { getWhatsAppLink } from "@/lib/whatsapp";
import logoDark from "../../../../public/logo/fenou-higbe-dark.png";


export const metadata: Metadata = {
  title: "À venir — Tour 2027",
  description:
    "Le Tour 2027 du Fenou Higbé : Bohicon, Lokossa, Porto-Novo, Ouidah, Abomey, Cotonou (Grand Fenou Higbé Éd. 5), Sèmè… Réserve ton stand maintenant !",
};

/** Page mise en cache par Vercel et régénérée au plus toutes les 5 minutes. */
export const revalidate = 300;

type Status = "passee" | "en_cours" | "prochaine" | "a_venir";

function statusOf(stop: Tour2027Stop, now: number, nextIndex: number, index: number): Status {
  if (stop.debut && stop.fin) {
    const start = new Date(`${stop.debut}T00:00:00+01:00`).getTime();
    const end = new Date(`${stop.fin}T23:59:59+01:00`).getTime();
    if (now > end) return "passee";
    if (now >= start) return "en_cours";
  }
  return index === nextIndex ? "prochaine" : "a_venir";
}

function reserveLink(stop: Tour2027Stop) {
  const lieu = stop.details?.[0] ? `${stop.details[0]} (${stop.ville})` : stop.ville;
  return getWhatsAppLink(
    `Bonjour, je souhaite réserver un stand pour le Fenou Higbé — ${lieu}, ${stop.dates} 2027.`,
  );
}


/** Statut de chaque étape à l'instant du rendu (page régénérée toutes les 5 min). */
function computeStatuses(): Status[] {
  const now = Date.now();
  const nextIndex = TOUR_2027.findIndex(
    (stop) => !stop.fin || new Date(`${stop.fin}T23:59:59+01:00`).getTime() >= now,
  );
  return TOUR_2027.map((stop, index) => statusOf(stop, now, nextIndex, index));
}

export default function AVenirPage() {
  const statuses = computeStatuses();

  return (
    <PosterPage>
      <div className="relative mx-auto max-w-5xl px-5 pt-10 sm:px-10 sm:pt-14">
        {/* En-tête : logo + « TOUR 2027 » manuscrit */}
        <header className="flex flex-wrap items-center gap-x-8 gap-y-4">
          <Image
            src={logoDark}
            alt="Fenou Higbé — le marché international des jeunes entrepreneurs"
            priority
            sizes="(min-width: 640px) 240px, 170px"
            className="fade-in h-auto w-[170px] sm:w-[240px]"
          />
          <h1
            className={`${marker.className} ink-write text-6xl leading-none text-brand-brown sm:text-8xl`}
          >
            Tour 2027
          </h1>
        </header>

        {/* Étapes : chronologique sur mobile, deux colonnes comme l'affiche ailleurs */}
        <ol className="mt-10 grid gap-x-16 gap-y-7 sm:mt-14 sm:grid-flow-col sm:grid-cols-2 sm:grid-rows-5">
          {TOUR_2027.map((stop, index) => {
            const status = statuses[index];
            const delay = 0.35 + index * 0.09;
            return (
              <li
                key={`${stop.ville}-${stop.dates}`}
                className={`fade-in group ${status === "passee" ? "opacity-55" : ""}`}
                style={{ animationDelay: `${delay}s`, ["--fade-y" as string]: "14px" }}
              >
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                  <span
                    className="poster-marker font-display text-2xl font-semibold text-brand-brown sm:text-[1.7rem]"
                    style={{ ["--marker-delay" as string]: `${delay + 0.15}s` }}
                  >
                    {stop.ville}
                  </span>
                  {status === "prochaine" && (
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-ink px-2.5 py-1 text-[10px] font-semibold uppercase tracking-caps text-brand-yellow">
                      <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-brand-yellow" />
                      Prochaine étape
                    </span>
                  )}
                  {status === "en_cours" && (
                    <span className="rounded-full bg-ink px-2.5 py-1 text-[10px] font-semibold uppercase tracking-caps text-brand-yellow">
                      En cours
                    </span>
                  )}
                  {status === "passee" && (
                    <span className="inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-caps">
                      <span className="h-2 w-2 rounded-full bg-brand-green" />
                      Passée
                    </span>
                  )}
                </div>
                {stop.details?.map((line) => (
                  <p
                    key={line}
                    className={`mt-1 font-display text-sm font-bold leading-snug text-brand-brown sm:text-base ${
                      line.startsWith("Thème") ? "" : "uppercase"
                    }`}
                  >
                    {line}
                  </p>
                ))}
                <p className="mt-1 font-display text-xl font-extrabold text-brand-brown sm:text-[1.6rem]">
                  {stop.dates}
                </p>
                {stop.stand && status !== "passee" && (
                  <a
                    href={reserveLink(stop)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1.5 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-caps text-brand-brown/80 underline decoration-brand-brown/30 underline-offset-4 transition hover:text-brand-brown hover:decoration-brand-brown"
                  >
                    <FaWhatsapp aria-hidden="true" /> Réserver mon stand
                  </a>
                )}
              </li>
            );
          })}

          {/* « Réserve ton stand maintenant ! » à la manière de l'affiche */}
          <li className="fade-in flex items-center" style={{ animationDelay: "1.3s" }}>
            <a
              href={getWhatsAppLink(
                "Bonjour, je souhaite réserver un stand pour le Tour 2027 du Fenou Higbé.",
              )}
              target="_blank"
              rel="noopener noreferrer"
              className={`${marker.className} wiggle inline-block text-3xl leading-tight text-[#e5401c] drop-shadow-[0_2px_0_rgba(255,255,255,0.35)] transition-colors hover:text-brand-brown sm:text-4xl`}
            >
              Réserve ton stand
              <br />
              maintenant&nbsp;!
            </a>
          </li>
        </ol>
      </div>

    </PosterPage>
  );
}
