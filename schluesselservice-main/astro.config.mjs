// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

// Seiten, die auf noindex stehen, gehören nicht in die Sitemap.
const NOINDEX_PATHS = ['/impressum', '/datenschutz', '/schluessel-regionen', '/404'];

export default defineConfig({
  // Ohne www: live leitet www per 301 auf die Adresse ohne www um.
  // Muss zu SITE_URL in src/lib/site.ts passen.
  site: 'https://xn--schlsseldienst-schmidt24-ysc.de',
  output: 'static',
  vite: {
    plugins: [tailwindcss()],
    // Keine Inline-Assets: Astro bettet kleine Skripte sonst als
    // <script type="module"> direkt ins HTML ein. Extern ausgeliefert lässt
    // sich eine strikte CSP mit script-src 'self' fahren (ohne 'unsafe-inline'
    // und ohne bei jedem Build wechselnde Hashes).
    // Siehe public/_headers und vercel.json.
    build: { assetsInlineLimit: 0 }
  },
  redirects: {
    // Alter Slug enthielt einen Tippfehler (fehlendes "r").
    '/leistungen/tresooeffnung': '/leistungen/tresoroeffnung',
  },
  integrations: [
    sitemap({
      changefreq: 'weekly',
      priority: 0.7,
      lastmod: new Date(),
      filter: (page) => {
        const path = new URL(page).pathname.replace(/\/$/, '');
        // Stadt-Impressen (/marl/impressum) sind ebenfalls noindex.
        return !NOINDEX_PATHS.includes(path) && !path.endsWith('/impressum');
      },
    })
  ],
  compressHTML: true,
});
