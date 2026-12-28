/**
 * 3D-Renderings der Leistungen (aus dem schmidt24-Entwurf), nach Slug.
 * Genutzt von ServiceCard (Raster) und den Leistungsseiten (Einstieg).
 */
export interface ServiceImage {
  src: string;
  srcset?: string;
  width: number;
  height: number;
  alt: string;
}

export const SERVICE_IMAGES: Record<string, ServiceImage> = {
  tueroeffnung: { src: '/images/schmidt24/leistung-tueroeffnung-1400.webp', srcset: '/images/schmidt24/leistung-tueroeffnung-700.webp 700w, /images/schmidt24/leistung-tueroeffnung-1400.webp 1400w', width: 1400, height: 1195, alt: 'Geöffnete blaue Haustür bei Nacht, warmes Licht fällt nach draußen' },
  schlossaustausch: { src: '/images/schmidt24/leistung-schlossaustausch.webp', srcset: '/images/schmidt24/leistung-schlossaustausch-500.webp 500w, /images/schmidt24/leistung-schlossaustausch.webp 1000w', width: 1000, height: 1250, alt: 'Schließzylinder aus Messing mit drei neuen Schlüsseln' },
  einbruchschutz: { src: '/images/schmidt24/leistung-einbruchschutz.webp', srcset: '/images/schmidt24/leistung-einbruchschutz-500.webp 500w, /images/schmidt24/leistung-einbruchschutz.webp 1000w', width: 1000, height: 1250, alt: 'Ausgefahrener Riegel an der Stirnseite einer Tür' },
  schliessanlagen: { src: '/images/schmidt24/leistung-schliessanlagen.webp', srcset: '/images/schmidt24/leistung-schliessanlagen-500.webp 500w, /images/schmidt24/leistung-schliessanlagen.webp 1000w', width: 1000, height: 1250, alt: 'Neun nummerierte Schlüssel an einer blauen Tafel' },
  tresoroeffnung: { src: '/images/schmidt24/leistung-tresoroeffnung-1000.webp', srcset: '/images/schmidt24/leistung-tresoroeffnung-500.webp 500w, /images/schmidt24/leistung-tresoroeffnung-1000.webp 1000w', width: 1000, height: 1250, alt: 'Zahlenschloss eines Tresors' },
};

/**
 * Hero-Objekt je Seite (siehe DoorHero `visual`). Leistungen zeigen ihr
 * Rendering, Info-Seiten ein echtes Einsatzfoto. Startseite und Stadtseiten
 * behalten die Tür mit dem Schmidt-Schlüssel (kein Eintrag nötig).
 */
const SERVICE_POSITION: Record<string, string> = {
  tueroeffnung: 'object-[42%_50%]',
  schlossaustausch: 'object-[50%_45%]',
  einbruchschutz: 'object-[50%_40%]',
  schliessanlagen: 'object-[50%_50%]',
  tresoroeffnung: 'object-[50%_45%]',
};

/** Echtes Einsatzfoto einer Leistung (liegt unter /images/leistungen/). */
const servicePhoto = (base: string, alt: string, position: string) => ({
  src: `/images/leistungen/${base}-1400.webp`,
  srcset: `/images/leistungen/${base}-800.webp 800w, /images/leistungen/${base}-1400.webp 1400w`,
  width: 1400,
  height: 1050,
  alt,
  position,
});

// Einbruchschutz zeigt im Hero das echte Beratungsfoto statt des Renderings.
const EINBRUCHSCHUTZ_PHOTO = servicePhoto(
  'schluesseldienst-schmidt-einbruchschutz-beratung',
  'Beratung zum Einbruchschutz an einer Tür mit Mehrfachverriegelung',
  'object-[38%_22%]',
);

export function serviceHeroVisual(slug: string) {
  if (slug === 'einbruchschutz') return EINBRUCHSCHUTZ_PHOTO;
  const img = SERVICE_IMAGES[slug];
  return img ? { ...img, position: SERVICE_POSITION[slug] } : undefined;
}

/** Bildunterschrift im Einstieg je Leistung. */
const INTRO_CAPTION: Record<string, string> = {
  tueroeffnung: 'Zerstörungsfreie Öffnung einer Wohnungstür.',
  tresoroeffnung: 'Öffnung eines Wertschutzschranks im Büro.',
  schlossaustausch: 'Zylindertausch an einer Haustür.',
  einbruchschutz: 'Einbau eines Sicherheitszylinders.',
  schliessanlagen: 'Planung einer Schließanlage am Schließplan.',
};

/**
 * Bild im Einstieg einer Leistungsseite: das echte Einsatzfoto. Beim
 * Einbruchschutz zeigt der Hero schon das Beratungsfoto — dort steht im
 * Einstieg der Einbau eines Sicherheitszylinders.
 */
export function serviceIntroImage(slug: string, photo: { base: string; alt: string; objectPosition: string }) {
  const caption = INTRO_CAPTION[slug] ?? '';
  if (slug === 'einbruchschutz') {
    return {
      ...servicePhoto('schluesseldienst-schmidt-schlossaustausch-zylinder', 'Monteur von Schlüsseldienst Schmidt baut einen Sicherheitszylinder in eine Haustür ein', 'object-[40%_30%]'),
      caption,
    };
  }
  return { ...servicePhoto(photo.base, photo.alt, photo.objectPosition), caption };
}

const photo = (base: string, alt: string, position: string, height = 900) => ({
  src: `/images/hero/${base}-1600.webp`,
  srcset: `/images/hero/${base}-900.webp 900w, /images/hero/${base}-1600.webp 1600w`,
  width: 1600,
  height,
  alt,
  position,
});

export const PAGE_HERO_VISUALS = {
  leistungen: photo('schluesseldienst-schmidt-techniker-vor-ort', 'Schlüsseldienst Schmidt im Einsatz vor einem Wohnhaus', 'object-[62%_30%]'),
  kontakt: photo('schluesseldienst-schmidt-notdienst-servicefahrzeug', 'Monteur von Schlüsseldienst Schmidt mit Werkzeugkoffer am Servicefahrzeug', 'object-[38%_25%]'),
  faq: photo('schluesseldienst-schmidt-tueroeffnung-im-einsatz', 'Türöffnung durch einen Techniker von Schlüsseldienst Schmidt', 'object-[70%_25%]'),
};

/** Vorladen des Hero-Bildes (BaseLayout `heroPreload`). */
export interface HeroPreload { href: string; srcset?: string; sizes?: string; media?: string }

/** Standard: Tür mit Schmidt-Schlüssel, getrennt nach Handy und Desktop. */
export const DOOR_PRELOAD: HeroPreload[] = [
  { href: '/images/schmidt24/hero-tuer-schluessel-mobil-900.webp', srcset: '/images/schmidt24/hero-tuer-schluessel-mobil-600.webp 600w, /images/schmidt24/hero-tuer-schluessel-mobil-900.webp 900w', sizes: '100vw', media: '(max-width: 767px)' },
  { href: '/images/schmidt24/hero-tuer-schluessel-2200.webp', srcset: '/images/schmidt24/hero-tuer-schluessel-1280.webp 1280w, /images/schmidt24/hero-tuer-schluessel-2200.webp 2200w', sizes: '100vw', media: '(min-width: 768px)' },
];

/** Für Seiten mit eigenem Hero-Motiv (DoorHero `visual`). */
export function heroPreloadFor(v?: { src: string; srcset?: string }): HeroPreload[] {
  return v ? [{ href: v.src, srcset: v.srcset, sizes: '(min-width: 768px) 58vw, 100vw' }] : DOOR_PRELOAD;
}
