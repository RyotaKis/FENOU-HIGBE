"use client";

import { useEffect, useState } from "react";

function getTimeLeft(targetIso: string) {
  const diff = Math.max(0, new Date(targetIso).getTime() - Date.now());
  return {
    jours: Math.floor(diff / 86_400_000),
    heures: Math.floor((diff / 3_600_000) % 24),
    minutes: Math.floor((diff / 60_000) % 60),
    secondes: Math.floor((diff / 1_000) % 60),
    fini: diff === 0,
  };
}

type TimeLeft = ReturnType<typeof getTimeLeft>;

const UNITS: { key: "jours" | "heures" | "minutes" | "secondes"; label: string; short: string }[] = [
  { key: "jours", label: "Jours", short: "J" },
  { key: "heures", label: "Heures", short: "H" },
  { key: "minutes", label: "Minutes", short: "Min" },
  { key: "secondes", label: "Secondes", short: "Sec" },
];

function useTimeLeft(targetIso: string) {
  const [timeLeft, setTimeLeft] = useState<TimeLeft | null>(null);
  useEffect(() => {
    const tick = () => setTimeLeft(getTimeLeft(targetIso));
    const firstTick = setTimeout(tick, 0);
    const id = setInterval(tick, 1000);
    return () => {
      clearTimeout(firstTick);
      clearInterval(id);
    };
  }, [targetIso]);
  return timeLeft;
}

/**
 * Compte à rebours compact affiché dans la barre de navigation
 * (sur l'accueil, seulement une fois le hero dépassé).
 */
export function NavCountdown({ targetIso, ville }: { targetIso: string; ville: string }) {
  const timeLeft = useTimeLeft(targetIso);
  if (timeLeft?.fini) return null;
  const pad = (value: number | undefined) =>
    value === undefined ? "--" : String(value).padStart(2, "0");

  return (
    <span
      className="inline-flex items-center gap-2 rounded-full bg-ink px-3 py-1.5 text-white"
      role="timer"
      aria-label={`Compte à rebours avant la prochaine édition, ${ville}`}
    >
      <span aria-hidden="true" className="h-1.5 w-1.5 animate-pulse rounded-full bg-brand-yellow" />
      <span className="hidden text-[10px] font-semibold uppercase tracking-caps text-white/60 lg:inline">
        {ville.split(" — ")[0]}
      </span>
      <span className="tabular-nums whitespace-nowrap font-display text-xs font-bold sm:text-sm">
        <span className="text-brand-yellow">{timeLeft ? timeLeft.jours : "--"}</span>
        <span className="text-white/60">j </span>
        {pad(timeLeft?.heures)}:{pad(timeLeft?.minutes)}:{pad(timeLeft?.secondes)}
      </span>
    </span>
  );
}

/**
 * Grand compte à rebours du hero de l'accueil. Les cases ont une taille
 * fixe dès le rendu serveur (« -- ») : rien ne bouge quand les chiffres
 * arrivent.
 */
export function HeroCountdown({ targetIso }: { targetIso: string }) {
  const timeLeft = useTimeLeft(targetIso);

  if (timeLeft?.fini) {
    return (
      <p className="font-display text-2xl font-bold uppercase text-brand-yellow sm:text-4xl">
        C&apos;est maintenant — on vous attend !
      </p>
    );
  }

  return (
    <div className="flex items-start gap-2 sm:gap-4" role="timer" aria-label="Compte à rebours avant la prochaine édition">
      {UNITS.map((unit, index) => (
        <div key={unit.key} className="flex items-start gap-2 sm:gap-4">
          {index > 0 && (
            <span aria-hidden="true" className="font-display text-2xl font-bold text-brand-yellow sm:text-4xl lg:text-5xl">
              :
            </span>
          )}
          <div className="text-center">
            <span className="block min-w-[2ch] tabular-nums font-display text-3xl font-bold leading-none text-white sm:text-5xl lg:text-6xl">
              {timeLeft ? String(timeLeft[unit.key]).padStart(2, "0") : "--"}
            </span>
            <span className="mt-1.5 block text-[10px] font-semibold uppercase tracking-caps text-white/60 sm:text-xs">
              {unit.label}
            </span>
          </div>
        </div>
      ))}
    </div>
  );
}
