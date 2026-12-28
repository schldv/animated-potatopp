/**
 * Preisliste — EINZIGE Quelle für alle Preisangaben der Website
 * (Preisseite, Ratgeber, Schema, llms.txt verweist auf /preise).
 *
 * ⚠️ PLATZHALTER: Bis auf „Türöffnung ab 79 €“ sind alle Werte vorläufige
 * Marktwerte und vom Inhaber NICHT bestätigt. Erst nach Bestätigung live
 * schalten — falsche Preisangaben sind nach PAngV/UWG abmahnfähig.
 * Nach Bestätigung PRICES_CONFIRMED auf true setzen.
 */
export const PRICES_CONFIRMED = false;

export interface PriceRow {
  leistung: string;
  detail?: string;
  /** Startpreis in Euro (inkl. MwSt.). */
  ab: number;
  /** Optionaler Hinweis, z. B. „zzgl. Material“. */
  hinweis?: string;
}

export interface PriceGroup {
  titel: string;
  beschreibung: string;
  zeilen: PriceRow[];
}

export const PRICE_GROUPS: PriceGroup[] = [
  {
    titel: 'Türöffnung',
    beschreibung: 'Zugefallene Tür (nicht abgeschlossen), zerstörungsfrei geöffnet. Anfahrt im Einsatzgebiet inklusive.',
    zeilen: [
      { leistung: 'Werktags', detail: 'Mo–Fr, 7–18 Uhr', ab: 79 },
      { leistung: 'Abends', detail: 'Mo–Fr, 18–22 Uhr', ab: 109 },
      { leistung: 'Nachts', detail: 'täglich, 22–7 Uhr', ab: 139 },
      { leistung: 'Wochenende und Feiertag', detail: 'Sa, So, gesetzliche Feiertage in NRW', ab: 129 },
      { leistung: 'Abgeschlossene Tür', detail: 'verriegelt, Aufschlag auf den jeweiligen Preis', ab: 40, hinweis: 'Aufschlag' },
    ],
  },
  {
    titel: 'Schloss und Zylinder',
    beschreibung: 'Arbeitslohn vor Ort; Material nach Wahl, Preis vorab genannt.',
    zeilen: [
      { leistung: 'Zylinder tauschen', detail: 'Arbeitslohn', ab: 49, hinweis: 'zzgl. Zylinder' },
      { leistung: 'Standard-Profilzylinder', detail: 'mit 3 Schlüsseln', ab: 39 },
      { leistung: 'Sicherheitszylinder', detail: 'mit Bohr- und Ziehschutz, Sicherungskarte', ab: 89 },
      { leistung: 'Abgebrochenen Schlüssel entfernen', ab: 69 },
    ],
  },
  {
    titel: 'Weitere Leistungen',
    beschreibung: 'Preis nach Aufwand — wir nennen ihn verbindlich, bevor wir anfangen.',
    zeilen: [
      { leistung: 'Autoöffnung', detail: 'mechanisches Türschloss', ab: 99 },
      { leistung: 'Tresoröffnung', detail: 'abhängig von Modell und Sicherheitsstufe', ab: 149 },
      { leistung: 'Einbruchschutz-Beratung vor Ort', detail: 'wird bei Auftrag angerechnet', ab: 39 },
      { leistung: 'Schließanlage', detail: 'Planung nach Schließplan', ab: 0, hinweis: 'auf Angebot' },
    ],
  },
];

export const PRICE_FACTS = {
  zahlung: 'Bar, EC- oder Kreditkarte',
  mwst: 'Alle Preise inklusive 19 % MwSt.',
  anfahrt: 'Anfahrt im Einsatzgebiet inklusive',
};

/** Lesbarer Preis: „ab 79 €“, „+ 40 €“, „auf Angebot“. */
export function fmtPrice(row: PriceRow) {
  if (row.hinweis === 'auf Angebot') return 'auf Angebot';
  if (row.hinweis === 'Aufschlag') return `+ ${row.ab} €`;
  return `ab ${row.ab} €`;
}
