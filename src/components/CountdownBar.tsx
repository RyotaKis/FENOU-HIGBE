"use client";

import { usePathname } from "next/navigation";
import { Countdown } from "@/components/Countdown";

/** Bandeau du compte à rebours, masqué sur l'accueil qui a déjà le sien en grand. */
export function CountdownBar({ targetIso, ville }: { targetIso: string; ville: string }) {
  const pathname = usePathname();
  if (pathname === "/") return null;
  return (
    <div className="bg-ink px-4 py-2">
      <div className="mx-auto flex max-w-6xl items-center justify-center">
        <Countdown targetIso={targetIso} ville={ville} />
      </div>
    </div>
  );
}
