import { getWhatsAppLink, SONITA_WHATSAPP_NUMBER } from "@/lib/whatsapp";

export type SocialPlatform =
  | "facebook"
  | "instagram"
  | "tiktok"
  | "whatsapp"
  | "youtube"
  | "linkedin";

export type SocialLink = { platform: SocialPlatform; href: string };

export const FENOU_HIGBE_SOCIALS: SocialLink[] = [
  { platform: "facebook", href: "https://www.facebook.com/fenouhigbe/" },
  { platform: "tiktok", href: "https://www.tiktok.com/@fenouhigbe.officiel" },
  { platform: "whatsapp", href: getWhatsAppLink() },
];

export const FOODS_PACKAGING_SOCIALS: SocialLink[] = [
  { platform: "whatsapp", href: getWhatsAppLink() },
  { platform: "facebook", href: "https://www.facebook.com/fenoupackaging" },
];

export const FENOU_MOMENTS_SOCIALS: SocialLink[] = [
  { platform: "tiktok", href: "https://www.tiktok.com/@fenoumoments" },
  { platform: "youtube", href: "https://www.youtube.com/@FenouMoments" },
];

export const GALA_FENOULOVES_SOCIALS: SocialLink[] = [
  { platform: "tiktok", href: "https://www.tiktok.com/@gala.des.fenouloves" },
  { platform: "facebook", href: "https://www.facebook.com/galadesfenouloves/" },
];

export const SONITA_SOCIALS: SocialLink[] = [
  { platform: "facebook", href: "https://www.facebook.com/sonita.sessi/" },
  { platform: "instagram", href: "https://www.instagram.com/sonita.bidossessi/" },
  { platform: "tiktok", href: "https://www.tiktok.com/@mme.maccron" },
  { platform: "linkedin", href: "https://www.linkedin.com/in/sonita-tossou-0a1413194/" },
  { platform: "whatsapp", href: getWhatsAppLink(undefined, SONITA_WHATSAPP_NUMBER) },
];

export const SOCIALS_BY_VENTURE: Record<string, SocialLink[]> = {
  // Concours et soirées du Fenou Higbé : comptes officiels du Fenou Higbé
  "Fenou Startup Challenge": FENOU_HIGBE_SOCIALS,
  "African Food Challenge": FENOU_HIGBE_SOCIALS,
  "Fenou Xwé": FENOU_HIGBE_SOCIALS,
  "Fenou Foods & Packaging": FOODS_PACKAGING_SOCIALS,
  "Fenou Moments": FENOU_MOMENTS_SOCIALS,
  "Le Gala des Fenouloves": GALA_FENOULOVES_SOCIALS,
};
