/**
 * Kanonische Adresse der Website — an EINER Stelle gepflegt.
 *
 * Live läuft die Domain ohne „www“ (www leitet per 301 hierher um), deshalb
 * muss auch alles, was Google bekommt (Canonical, Sitemap, Schema, Open
 * Graph), ohne www sein. Punycode-Schreibweise, damit Canonical und Sitemap
 * zeichengleich sind (Astro schreibt die Sitemap ebenfalls in Punycode).
 * Lesbar: https://schlüsseldienst-schmidt24.de
 */
export const SITE_URL = 'https://xn--schlsseldienst-schmidt24-ysc.de';
