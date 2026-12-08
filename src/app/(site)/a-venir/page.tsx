import type { Metadata } from "next";
import Image from "next/image";
import { Permanent_Marker } from "next/font/google";
import { FaPhoneAlt, FaWhatsapp } from "react-icons/fa";
import { SocialLinks } from "@/components/SocialLinks";
import { FENOU_HIGBE_SOCIALS } from "@/lib/socialLinks";
import { TOUR_2027, type Tour2027Stop } from "@/lib/tour2027";
import {
  getWhatsAppLink,
  SONITA_WHATSAPP_NUMBER,
  WHATSAPP_NUMBER,
} from "@/lib/whatsapp";
import logoDark from "../../../../public/logo/fenou-higbe-dark.png";

const marker = Permanent_Marker({ weight: "400", subsets: ["latin"], display: "swap" });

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

function formatPhone(number: string) {
  // 2290197351639 → 01 97 35 16 39
  return number.slice(3).replace(/(\d{2})(?=\d)/g, "$1 ");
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
    <section
      className="relative -mt-[72px] overflow-hidden pt-[72px] text-ink md:-mt-14 md:pt-14"
      style={{
        backgroundImage:
          "radial-gradient(ellipse 70% 55% at 50% 72%, #fff8d6 0%, #fbe07a 30%, #f5bd2a 62%, #f2a516 85%, #e48f14 100%)",
      }}
    >
      {/* Motif discret qui tourne très lentement, comme le fond de l'affiche */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <svg
          viewBox="0 0 800 800"
          className="spin-slow absolute -left-1/4 -top-1/4 h-[150%] w-[150%] opacity-[0.05]"
          fill="none"
          stroke="currentColor"
          strokeWidth="18"
        >
          {Array.from({ length: 9 }, (_, i) => (
            <circle key={i} cx={400} cy={400} r={40 + i * 42} strokeDasharray={`${30 + i * 6} ${22 + i * 4}`} />
          ))}
        </svg>
      </div>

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

      {/* Silhouette des villes du Bénin */}
      <div aria-hidden="true" className="rise relative mt-4 text-brand-brown sm:-mt-4">
        <svg
          viewBox="0 0 1200 300"
          preserveAspectRatio="xMidYMax slice"
          className="block h-[150px] w-full fill-current sm:h-[240px] lg:h-[300px] [&_.ln]:stroke-[#f5bd2a] [&_.ln]:stroke-2 [&_.win]:fill-[#f5bd2a]/70"
        >
        <path d="M0 130 Q600 310 1200 130 V300 H0 Z"/>
        <rect x="22" y="79" width="46" height="110"/>
        <polygon points="18,79 45,58 72,79"/>
        <rect x="39" y="18" width="12" height="40"/>
        <polygon points="36,18 45,-8 54,18"/>
        <rect x="44" y="-26" width="3" height="18"/>
        <rect x="39" y="-20" width="12" height="3"/>
        <rect x="40" y="91" width="10" height="22" className="win"/>
        <rect x="30" y="95" width="8" height="14" className="win"/>
        <rect x="52" y="95" width="8" height="14" className="win"/>
        <rect x="83" y="129" width="34" height="64"/>
        <polygon points="78,129 100,118 122,129"/>
        <rect x="96" y="137" width="8" height="10" className="win"/>
        <rect x="120" y="129" width="60" height="86"/>
        <path d="M124 129 A26 26 0 0 1 176 129 Z"/>
        <rect x="148" y="85" width="4" height="16"/>
        <rect x="128" y="141" width="8" height="16" className="win"/>
        <rect x="143" y="141" width="8" height="16" className="win"/>
        <rect x="157" y="141" width="8" height="16" className="win"/>
        <path d="M202 187 Q213 152 209 117 L213 117 Q219 152 208 187 Z"/>
        <path d="M211 117 Q197 103 183 120 Q197 113 211 119 Z"/>
        <path d="M211 117 Q204 103 196 113 Q204 113 211 119 Z"/>
        <path d="M211 117 Q218 103 226 113 Q218 113 211 119 Z"/>
        <path d="M211 117 Q225 103 239 120 Q225 113 211 119 Z"/>
        <path d="M211 117 Q211 103 211 111 Q211 113 211 119 Z"/>
        <rect x="230" y="165" width="40" height="60"/>
        <polygon points="222,169 250,141 278,169"/>
        <rect x="297" y="178" width="6" height="26"/>
        <circle cx="300" cy="176" r="16"/>
        <circle cx="289" cy="183" r="11"/>
        <circle cx="311" cy="183" r="11"/>
        <rect x="325" y="170" width="40" height="70"/>
        <polygon points="320,170 345,156 370,170"/>
        <rect x="341" y="178" width="8" height="10" className="win"/>
        <rect x="408" y="179" width="44" height="40"/>
        <rect x="416" y="167" width="28" height="12"/>
        <rect x="424" y="99" width="12" height="68"/>
        <circle cx="430" cy="91" r="8"/>
        <path d="M434 107 L452 69 L457 72 L440 111 Z"/>
        <path d="M424 124 L412 164 L448 164 L436 124 Z"/>
        <rect x="491" y="210" width="28" height="14"/>
        <polygon points="497,210 500,114 505,100 510,114 513,210"/>
        <rect x="557" y="203" width="6" height="22"/>
        <circle cx="560" cy="202" r="14"/>
        <circle cx="550" cy="207" r="10"/>
        <circle cx="570" cy="207" r="10"/>
        <rect x="580" y="156" width="22" height="70"/>
        <rect x="678" y="156" width="22" height="70"/>
        <rect x="572" y="134" width="136" height="24"/>
        <rect x="584" y="122" width="112" height="12"/>
        <rect x="602" y="156" width="76" height="10"/>
        <rect x="590" y="140" width="10" height="10" className="win"/>
        <rect x="612" y="140" width="10" height="10" className="win"/>
        <rect x="634" y="140" width="10" height="10" className="win"/>
        <rect x="656" y="140" width="10" height="10" className="win"/>
        <rect x="678" y="140" width="10" height="10" className="win"/>
        <rect x="705" y="192" width="30" height="60"/>
        <polygon points="700,192 720,182 740,192"/>
        <rect x="716" y="200" width="8" height="10" className="win"/>
        <rect x="753" y="152" width="54" height="106"/>
        <polygon points="749,152 780,128 811,152"/>
        <rect x="774" y="98" width="12" height="30"/>
        <polygon points="771,98 780,72 789,98"/>
        <rect x="778" y="54" width="3" height="18"/>
        <rect x="774" y="60" width="12" height="3"/>
        <rect x="775" y="164" width="10" height="22" className="win"/>
        <rect x="761" y="168" width="8" height="14" className="win"/>
        <rect x="791" y="168" width="8" height="14" className="win"/>
        <rect x="837" y="188" width="6" height="24"/>
        <circle cx="840" cy="186" r="15"/>
        <circle cx="830" cy="192" r="10"/>
        <circle cx="850" cy="192" r="10"/>
        <polygon points="865,202 910,132 955,202"/>
        <line x1="876" y1="184" x2="944" y2="184" className="ln"/>
        <line x1="888" y1="167" x2="932" y2="167" className="ln"/>
        <line x1="899" y1="149" x2="921" y2="149" className="ln"/>
        <path d="M972 191 Q983 151 979 111 L983 111 Q989 151 978 191 Z"/>
        <path d="M981 111 Q967 97 953 114 Q967 107 981 113 Z"/>
        <path d="M981 111 Q974 97 966 107 Q974 107 981 113 Z"/>
        <path d="M981 111 Q988 97 996 107 Q988 107 981 113 Z"/>
        <path d="M981 111 Q995 97 1009 114 Q995 107 981 113 Z"/>
        <path d="M981 111 Q981 97 981 105 Q981 107 981 113 Z"/>
        <rect x="1001" y="152" width="38" height="60"/>
        <polygon points="993,156 1020,129 1047,156"/>
        <rect x="1047" y="120" width="56" height="90"/>
        <path d="M1051 120 A24 24 0 0 1 1099 120 Z"/>
        <rect x="1073" y="78" width="4" height="16"/>
        <rect x="1055" y="132" width="8" height="16" className="win"/>
        <rect x="1068" y="132" width="8" height="16" className="win"/>
        <rect x="1082" y="132" width="8" height="16" className="win"/>
        <rect x="1125" y="60" width="50" height="130"/>
        <polygon points="1121,60 1150,38 1179,60"/>
        <rect x="1144" y="2" width="12" height="36"/>
        <polygon points="1141,2 1150,-24 1159,2"/>
        <rect x="1148" y="-42" width="3" height="18"/>
        <rect x="1144" y="-36" width="12" height="3"/>
        <rect x="1145" y="72" width="10" height="22" className="win"/>
        <rect x="1133" y="76" width="8" height="14" className="win"/>
        <rect x="1159" y="76" width="8" height="14" className="win"/>
        </svg>
      </div>

      {/* Contacts et réseaux, sur la bande marron */}
      <div className="bg-brand-brown text-white">
        <div className="mx-auto flex max-w-5xl flex-col gap-6 px-5 pb-10 pt-2 sm:flex-row sm:items-center sm:justify-between sm:px-10">
          <div className="space-y-2 font-display text-lg font-bold">
            <a
              href={getWhatsAppLink(undefined, SONITA_WHATSAPP_NUMBER)}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 transition hover:text-brand-yellow"
            >
              <span className="flex gap-1 text-brand-yellow">
                <FaPhoneAlt aria-hidden="true" className="text-sm" />
                <FaWhatsapp aria-hidden="true" />
              </span>
              +229 {formatPhone(SONITA_WHATSAPP_NUMBER)}
            </a>
            <a
              href={getWhatsAppLink(undefined, WHATSAPP_NUMBER)}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 pl-[3.25rem] transition hover:text-brand-yellow"
            >
              » {formatPhone(WHATSAPP_NUMBER)}
            </a>
          </div>
          <div>
            <p className="mb-2 text-xs font-semibold uppercase tracking-caps text-brand-yellow">
              Suivez le Tour
            </p>
            <SocialLinks links={FENOU_HIGBE_SOCIALS} variant="dark" size="md" />
          </div>
        </div>
      </div>
    </section>
  );
}
