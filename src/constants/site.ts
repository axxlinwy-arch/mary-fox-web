function withHttps(value: string): string {
  const trimmed = value.trim().replace(/\/$/, "");
  if (/^https?:\/\//i.test(trimmed)) return trimmed;
  return `https://${trimmed}`;
}

function resolveSiteUrl(): string {
  const fromPublic = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (fromPublic) return withHttps(fromPublic);

  const fromVercel = process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim();
  if (fromVercel) return withHttps(fromVercel);

  return "https://euphoria-minsk.vercel.app";
}

export const SITE_URL = resolveSiteUrl();

export const SITE = {
  name: "EUPHORIA — Тату-студия",
  shortName: "EUPHORIA",
  tagline: "Тату-студия Минск",
  description:
    "EUPHORIA — тату-студия в Минске. Искусство на коже от Mary Fox. Стерильность, качество, стиль.",
  url: SITE_URL,
  locale: "ru_BY",
  founder: "Mary Fox",
} as const;

export const CONTACT = {
  address: "Минск, ул. Корш Саблина, 11",
  phone: "+375336022893",
  phoneDisplay: "+375 33 602-28-93",
  email: "kutasmary893@gmail.com",
  instagram: "https://instagram.com/euphoria.minsk",
  instagramHandle: "@euphoria.minsk",
  instagramCoworkingHighlight:
    "https://www.instagram.com/stories/highlights/18106992593137408/",
  maryInstagram: "https://www.instagram.com/tattoominsk_",
  maryInstagramHandle: "@tattoominsk_",
  maryTiktok: "https://www.tiktok.com/@maryfoxtattoo",
  maryTiktokHandle: "@maryfoxtattoo",
  telegram: "https://t.me/maryfoxtattooo",
  legalEntity: "ИП Кутас Мария Павловна",
  unp: "193845768",
  mapEmbed: "",
} as const;

/** Фиксированная ширина одностраничного сайта (px) */
export const LAYOUT = {
  siteWidth: 1024,
} as const;

/** Hero grid */
export const HERO = {
  maxWidth: LAYOUT.siteWidth,
  /** левая колонка : правая колонка */
  gridCols: "2fr 3fr",
  euphNadpis: { width: 1942, height: 809 },
  final: { width: 1254, height: 1254 },
} as const;

export const ASSETS = {
  euphNadpis: "/assets/euphoria/euph_nadpis.png",
  finalPhoto: "/assets/euphoria/final.webp",
  dimPhoto: "/assets/euphoria/dim.webp",
  logoEuphoria: "/assets/euphoria/logo-euphoria.png",
  mary: "/assets/euphoria/mary.JPG",
  delaettattomary: "/assets/euphoria/delaettattomary.jpg",
  delaettattomary2: "/assets/euphoria/delaettattomary2.JPG",
  studio: "/assets/euphoria/studio.jpg",
  studia2: "/assets/euphoria/studia2.jpg",
  studia3: "/assets/euphoria/studia3.JPG",
  studia5: "/assets/euphoria/studia5.JPG",
  studia7: "/assets/euphoria/studia7.JPG",
  atmos2: "/assets/euphoria/atmos2.jpg",
  atmos3: "/assets/euphoria/atmos3.jpg",
  atmos4: "/assets/euphoria/atmos4.jpg",
  atmos8: "/assets/euphoria/atmos8.jpg",
  atmos5: "/assets/euphoria/atmos5.jpg",
  atmos7: "/assets/euphoria/atmos7.jpg",
  team: "/assets/euphoria/team.jpg",
  podelit: "/assets/euphoria/podelit.JPG",
  icon: "/icon.png",
  golova1: "/assets/euphoria/golova1.webp",
  golova3: "/assets/euphoria/golova3.webp",
  golova4: "/assets/euphoria/golova4.webp",
  papyrus: "/assets/euphoria/papyrus.webp",
  waxTablet: "/assets/euphoria/wax-tablet.webp",
  inkwell: "/assets/euphoria/inkwell.webp",
  golovapodpiska: "/assets/euphoria/golovapodpiska.png",
  persey: "/assets/euphoria/persey-2x.png",
  gargonavrost: "/assets/euphoria/gargonavrost-2x.png",
  tattoo1: "/assets/euphoria/tattoo1.jpg",
  tattoo2: "/assets/euphoria/tattoo2.jpg",
  tattoo3: "/assets/euphoria/tattoo3.jpg",
  tattoo4: "/assets/euphoria/tattoo4.jpg",
  tattoo5: "/assets/euphoria/tattoo5.jpg",
  tattoo6: "/assets/euphoria/tattoo6.jpg",
  tattoo7: "/assets/euphoria/tattoo7.jpg",
  tattoo8: "/assets/euphoria/tattoo8.jpg",
  tattoo9: "/assets/euphoria/tattoo9.jpg",
  tattoo10: "/assets/euphoria/tattoo10.jpg",
  tattoo11: "/assets/euphoria/tattoo11.jpg",
  tattoo12: "/assets/euphoria/tattoo12.jpg",
  tattoo13: "/assets/euphoria/tattoo13.jpg",
  tattoo14: "/assets/euphoria/tattoo14.jpg",
  tattoo15: "/assets/euphoria/tattoo15.jpg",
  tattoo16: "/assets/euphoria/tattoo16.jpg",
  tattoo17: "/assets/euphoria/tattoo17.jpg",
  tattoo18: "/assets/euphoria/tattoo18.jpg",
  tattoo19: "/assets/euphoria/tattoo19.jpg",
  tattoo20: "/assets/euphoria/tattoo20.jpg",
  fonzmei: "/assets/euphoria/fonzmei.webp",
  fonzmeimob: "/assets/euphoria/fonzmeimob.webp",
} as const;
