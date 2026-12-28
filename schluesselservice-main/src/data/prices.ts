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

/** Zusatzangaben, die nur mit bestätigten Preisen gelten. */
function PRICES_CONFIRMED_DETAIL(text: string) {
  return PRICES_CONFIRMED ? text : undefined;
}

export interface PriceRow {
  leistung: string;
  detail?: string;
  /** Startpreis in Euro (inkl. MwSt.). */
  ab: number;
  /** Optionaler Hinweis, z. B. „zzgl. Material“. */
  hinweis?: string;
  /** Vom Inhaber bestätigt — wird auch angezeigt, solange PRICES_CONFIRMED false ist. */
  bestaetigt?: boolean;
}

export interface PriceGroup {
  titel: string;
  beschreibung: string;
  zeilen: PriceRow[];
}

export const PRICE_GROUPS: PriceGroup[] = [
  {
    titel: 'Türöffnung',
    beschreibung: `Zugefallene Tür (nicht abgeschlossen), zerstörungsfrei geöffnet.${PRICES_CONFIRMED ? ' Anfahrt im Einsatzgebiet inklusive.' : ''}`,
    zeilen: [
      { leistung: 'Werktags', detail: 'Mo–Fr, 7–18 Uhr', ab: 79, bestaetigt: true },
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
      { leistung: 'Einbruchschutz-Beratung vor Ort', detail: PRICES_CONFIRMED_DETAIL('wird bei Auftrag angerechnet'), ab: 39 },
      { leistung: 'Schließanlage', detail: 'Planung nach Schließplan', ab: 0, hinweis: 'auf Angebot' },
    ],
  },
];

export const PRICE_FACTS = {
  zahlung: 'Bar, EC- oder Kreditkarte',
  mwst: 'Alle Preise inklusive 19 % MwSt.',
  // Unbestätigt: erst nach Freigabe als feste Aussage zeigen.
  anfahrt: PRICES_CONFIRMED ? 'Anfahrt im Einsatzgebiet inklusive' : 'Anfahrtskosten nennen wir vorab am Telefon',
  anfahrtKurz: PRICES_CONFIRMED ? 'Inklusive' : 'Vorab genannt',
};

/** Darf diese Zeile mit Zahl angezeigt werden? */
export const priceVisible = (row: PriceRow) => PRICES_CONFIRMED || row.bestaetigt === true;

/** Lesbarer Preis: „ab 79 €“, „+ 40 €“, „auf Angebot“, sonst „Preis am Telefon“. */
export function fmtPrice(row: PriceRow) {
  if (row.hinweis === 'auf Angebot') return 'auf Angebot';
  if (!priceVisible(row)) return 'Preis am Telefon';
  if (row.hinweis === 'Aufschlag') return `+ ${row.ab} €`;
  return `ab ${row.ab} €`;
}
