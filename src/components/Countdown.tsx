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

/** Bandeau fin au-dessus du menu (toutes les pages sauf l'accueil). */
export function Countdown({ targetIso, ville }: { targetIso: string; ville: string }) {
  const timeLeft = useTimeLeft(targetIso);

  // Rendu neutre côté serveur / avant hydratation pour éviter tout écart.
  if (!timeLeft) {
    return (
      <p className="text-xs font-medium uppercase tracking-caps text-white/70">
        Prochaine édition — {ville}
      </p>
    );
  }

  return (
    <div className="flex items-center gap-6">
      <span className="hidden text-xs font-medium uppercase tracking-caps text-white/60 sm:inline">
        Prochaine édition — {ville}
      </span>
      <div className="flex items-center gap-4" aria-hidden="true">
        {UNITS.map((unit) => (
          <div key={unit.key} className="text-center">
            <span className="tabular-nums font-display text-lg font-semibold text-brand-yellow">
              {String(timeLeft[unit.key]).padStart(2, "0")}
            </span>
            <span className="ml-1 text-[10px] uppercase tracking-caps text-white/50">
              {unit.short}
            </span>
          </div>
        ))}
      </div>
    </div>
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
      <p className="font-display text-3xl font-bold uppercase text-brand-yellow sm:text-4xl">
        C&apos;est maintenant — on vous attend !
      </p>
    );
  }

  return (
    <div className="flex items-start gap-2 sm:gap-4" role="timer" aria-label="Compte à rebours avant la prochaine édition">
      {UNITS.map((unit, index) => (
        <div key={unit.key} className="flex items-start gap-2 sm:gap-4">
          {index > 0 && (
            <span aria-hidden="true" className="font-display text-3xl font-bold text-brand-orange sm:text-5xl">
              :
            </span>
          )}
          <div className="text-center">
            <span className="block min-w-[2ch] tabular-nums font-display text-4xl font-bold leading-none text-white sm:text-6xl">
              {timeLeft ? String(timeLeft[unit.key]).padStart(2, "0") : "--"}
            </span>
            <span className="mt-2 block text-[10px] font-semibold uppercase tracking-caps text-white/60 sm:text-xs">
              {unit.label}
            </span>
          </div>
        </div>
      ))}
    </div>
  );
}
