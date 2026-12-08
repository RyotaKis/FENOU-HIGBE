import Image from "next/image";
import { markerFont } from "@/lib/fonts";

/**
 * Écran d'accueil au lancement du site : le motif tournant des pages
 * « affiche », le logo qui s'écrit au centre, puis un fondu vers la page.
 *
 * Tout est en CSS : pas besoin d'attendre le JavaScript. Le petit script
 * ci-dessous le masque d'emblée si le visiteur l'a déjà vu pendant cette
 * visite (onglet ouvert), et permet de le passer d'un clic.
 */
const SPLASH_SCRIPT = `(function(){try{var d=document.documentElement;if(sessionStorage.getItem("fenou-splash")){d.dataset.splash="seen";return}sessionStorage.setItem("fenou-splash","1");document.addEventListener("click",function(e){if(e.target.closest&&e.target.closest(".splash"))d.dataset.splash="skip"})}catch(e){}})();`;

export function Splash() {
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: SPLASH_SCRIPT }} />
      <div className="splash" aria-hidden="true">
        <svg
          viewBox="0 0 800 800"
          className="splash-rings absolute left-1/2 top-1/2 h-[max(160vw,160vh)] w-[max(160vw,160vh)] text-brand-brown"
          fill="none"
          stroke="currentColor"
          strokeWidth="18"
        >
          {Array.from({ length: 9 }, (_, i) => (
            <circle
              key={i}
              cx={400}
              cy={400}
              r={40 + i * 42}
              strokeDasharray={`${30 + i * 6} ${22 + i * 4}`}
              style={{ animationDelay: `${i * 0.06}s` }}
            />
          ))}
        </svg>

        <div className="relative flex flex-col items-center px-6">
          <div className="splash-logo relative w-[min(72vw,440px)]">
            <Image
              src="/logo/fenou-higbe-dark.png"
              alt=""
              width={608}
              height={306}
              priority
              className="h-auto w-full"
            />
            <span className="splash-pen" />
          </div>
          {/* « Kwabo » : bienvenue en fon */}
          <p className={`${markerFont.className} splash-tagline mt-5 -rotate-3 text-3xl text-brand-orange sm:text-4xl`}>
            Kwabo !
          </p>
        </div>
      </div>
    </>
  );
}
