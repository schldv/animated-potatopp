/**
 * Ratgeber-Artikel. Allgemeines Fachwissen und Verbraucherhinweise —
 * keine erfundenen Statistiken. Preise ausschließlich aus data/prices.ts.
 *
 * Aufbau je Artikel: kurze Antwort oben (für Leser und KI-Suchmaschinen
 * zitierfähig), dann Abschnitte, dann FAQ (FAQPage-Schema).
 */
import { PRICE_GROUPS } from './prices';

const tuerAb = PRICE_GROUPS[0].zeilen[0].ab;
const nachtAb = PRICE_GROUPS[0].zeilen[2].ab;
const wochenendeAb = PRICE_GROUPS[0].zeilen[3].ab;
const abgeschlossenPlus = PRICE_GROUPS[0].zeilen[4].ab;

export interface Section { h2: string; p?: string[]; list?: string[]; steps?: string[] }
export interface Article {
  slug: string;
  title: string;          // <title>
  description: string;    // Meta Description (≤ 160)
  h1: string;
  kurz: string;           // Kurzantwort-Kasten
  sections: Section[];
  faq: { question: string; answer: string }[];
  related: { href: string; label: string }[];
  updated: string;        // ISO-Datum der letzten inhaltlichen Prüfung
}

export const ARTICLES: Article[] = [
  {
    slug: 'tuer-zugefallen-was-tun',
    title: 'Tür zugefallen – was tun? Schritt für Schritt | Schmidt',
    description: 'Tür zugefallen, Schlüssel drinnen? So gehen Sie richtig vor: Ersatzschlüssel, nicht selbst hebeln, seriösen Schlüsseldienst rufen, Ausweis bereithalten.',
    h1: 'Tür zugefallen – was tun?',
    kurz: 'Ruhe bewahren, zuerst nach einem Ersatzschlüssel fragen und die Tür nicht selbst aufhebeln. Hat niemand einen Schlüssel, rufen Sie einen Schlüsseldienst, der den Preis vor der Anfahrt nennt. Eine nur zugefallene Tür lässt sich meist in wenigen Minuten zerstörungsfrei öffnen.',
    sections: [
      {
        h2: 'Die ersten Minuten',
        steps: [
          'Prüfen, ob wirklich nur zugefallen: Ist die Tür nicht abgeschlossen, hält sie nur die Falle — das ist der einfachste Fall.',
          'Ersatzschlüssel suchen: Familie, Nachbarn, Vermieter oder Hausmeister haben oft einen.',
          'Herd, Bügeleisen, Kerzen? Wenn drinnen etwas gefährlich werden kann oder ein Kind allein ist, sofort 112 wählen.',
          'Schlüsseldienst direkt anrufen — nicht über die erste Anzeige in der Suche, die oft ein Callcenter ist.',
          'Ausweis bereithalten oder sagen, wo er in der Wohnung liegt: Seriöse Betriebe öffnen nur für Berechtigte.',
        ],
      },
      {
        h2: 'Warum Sie nicht selbst hebeln sollten',
        p: [
          'Tipps mit Kreditkarte, Draht oder Schraubenzieher funktionieren an modernen Türen selten — beschädigen aber oft Falle, Schließblech oder Türblatt. Aus einer günstigen Öffnung wird dann eine Reparatur mit neuem Schloss.',
          'Bei Mietwohnungen kann ein Schaden an Tür oder Rahmen zudem zu Ärger mit dem Vermieter führen.',
        ],
      },
      {
        h2: 'Was eine zugefallene Tür kostet',
        p: [
          `Bei uns kostet eine zugefallene Tür werktags tagsüber ab ${tuerAb} €, nachts ab ${nachtAb} €, am Wochenende und an Feiertagen ab ${wochenendeAb} €. Ist die Tür abgeschlossen, kommen ${abgeschlossenPlus} € hinzu. Alle Preise inklusive MwSt.; den genauen Preis nennen wir vor der Anfahrt.`,
        ],
      },
      {
        h2: 'So beugen Sie vor',
        list: [
          'Einen Ersatzschlüssel bei Menschen hinterlegen, denen Sie vertrauen — nicht unter der Fußmatte.',
          'Nummer eines seriösen Schlüsseldienstes vorab im Handy speichern.',
          'In der Hausrat- oder Haftpflichtversicherung nachsehen, ob Schlüsseldienstkosten mitversichert sind.',
        ],
      },
    ],
    faq: [
      { question: 'Wird die Tür beim Öffnen beschädigt?', answer: 'Eine zugefallene Tür öffnen Fachleute in aller Regel zerstörungsfrei über die Falle. Gebohrt wird nur, wenn es nicht anders geht — und nur nach Ihrer Zustimmung.' },
      { question: 'Muss ich nachweisen, dass ich dort wohne?', answer: 'Ja. Liegt der Ausweis in der Wohnung, prüfen wir ihn direkt nach dem Öffnen.' },
      { question: 'Zahlt die Versicherung den Schlüsseldienst?', answer: 'Das hängt vom Vertrag ab. Manche Hausrat- oder Haftpflichtpolicen und Schutzbriefe übernehmen die Kosten. Heben Sie die Rechnung auf.' },
    ],
    related: [{ href: '/leistungen/tueroeffnung', label: 'Türöffnung' }, { href: '/preise', label: 'Preise' }],
    updated: '2026-12-28',
  },
  {
    slug: 'was-kostet-ein-schluesseldienst',
    title: 'Was kostet ein Schlüsseldienst? Preise erklärt | Schmidt',
    description: 'Was kostet ein Schlüsseldienst? Uhrzeit, abgeschlossene Tür, Material: So entsteht der Preis — und so erkennen Sie überhöhte Rechnungen.',
    h1: 'Was kostet ein Schlüsseldienst?',
    kurz: `Eine zugefallene Tür kostet bei uns werktags tagsüber ab ${tuerAb} €. Teurer wird es nachts, am Wochenende, an Feiertagen und bei abgeschlossener Tür. Ein seriöser Schlüsseldienst nennt den Preis immer vor der Arbeit.`,
    sections: [
      {
        h2: 'Diese Faktoren bestimmen den Preis',
        list: [
          'Uhrzeit und Wochentag: Nacht-, Wochenend- und Feiertagseinsätze kosten mehr.',
          'Zustand der Tür: zugefallen (Falle) ist einfacher als abgeschlossen (Riegel).',
          'Art von Tür und Schloss: Wohnungstür, Haustür mit Mehrfachverriegelung, Sicherheitszylinder.',
          'Material: Ein neuer Zylinder wird nur berechnet, wenn er wirklich nötig ist oder Sie ihn möchten.',
        ],
      },
      {
        h2: 'Unsere Preise im Überblick',
        p: [`Türöffnung ab ${tuerAb} € (werktags), nachts ab ${nachtAb} €, Wochenende und Feiertag ab ${wochenendeAb} €, abgeschlossene Tür + ${abgeschlossenPlus} €. Die vollständige Liste mit Zylindertausch, Autoöffnung und Tresor finden Sie auf unserer Preisseite.`],
      },
      {
        h2: 'So erkennen Sie überhöhte Preise',
        list: [
          'Am Telefon wird kein Preis genannt — nur „das sehen wir vor Ort“.',
          'In der Anzeige steht ein auffällig niedriger Preis, vor Ort kommen hohe Zuschläge dazu.',
          'Es wird sofort gebohrt oder ein neues Schloss verkauft, obwohl die Tür nur zugefallen war.',
          'Sie sollen bar zahlen, eine Rechnung mit Einzelposten gibt es nicht.',
        ],
      },
    ],
    faq: [
      { question: 'Ist die Anfahrt extra?', answer: 'Bei uns ist die Anfahrt im Einsatzgebiet im Preis enthalten. Fragen Sie bei jedem Anbieter vorher ausdrücklich nach Anfahrtskosten.' },
      { question: 'Muss ich sofort bezahlen?', answer: 'Üblich ist die Zahlung nach der Arbeit — bar, mit EC- oder Kreditkarte. Sie bekommen eine vollständige Rechnung.' },
    ],
    related: [{ href: '/preise', label: 'Alle Preise' }, { href: '/ratgeber/abzocke-schluesseldienst-erkennen', label: 'Abzocke erkennen' }],
    updated: '2026-12-28',
  },
  {
    slug: 'abzocke-schluesseldienst-erkennen',
    title: 'Abzocke beim Schlüsseldienst erkennen und vermeiden | Schmidt',
    description: 'Lockpreise, Callcenter, sofort bohren: Woran Sie unseriöse Schlüsseldienste erkennen und was Sie tun können, wenn vor Ort zu viel verlangt wird.',
    h1: 'Abzocke beim Schlüsseldienst erkennen',
    kurz: 'Unseriöse Anbieter locken mit niedrigen Preisen, nennen am Telefon keinen Endpreis und verlangen vor Ort ein Vielfaches. Rufen Sie einen Betrieb direkt an, lassen Sie sich den Preis vorher sagen und unterschreiben Sie nichts, was Sie nicht verstehen.',
    sections: [
      {
        h2: 'Typische Warnzeichen',
        list: [
          'Anzeigen ganz oben in der Suche, hinter denen bundesweite Callcenter stecken statt eines Betriebs vor Ort.',
          'Kein Preis am Telefon oder nur „ab“-Preise ohne Zuschläge.',
          'Der Monteur bohrt sofort oder tauscht das Schloss, obwohl die Tür nur zugefallen war.',
          'Druck: sofort bar zahlen, sonst wird die Tür wieder verschlossen oder Sie sollen mit zum Geldautomaten.',
          'Keine Rechnung mit Firmenanschrift und Einzelposten.',
        ],
      },
      {
        h2: 'So schützen Sie sich',
        steps: [
          'Vorher eine Nummer eines Betriebs speichern, den Sie geprüft haben — mit Impressum und Anschrift.',
          'Am Telefon den Gesamtpreis inklusive Anfahrt und Zuschlägen erfragen.',
          'Vor Ort den Preis noch einmal bestätigen lassen, bevor die Arbeit beginnt.',
          'Nur gegen Rechnung zahlen, nichts Unklares unterschreiben.',
        ],
      },
      {
        h2: 'Wenn es vor Ort teuer wird',
        p: [
          'Zahlen Sie unter Vorbehalt und verlangen Sie eine Rechnung mit allen Posten. Werden Sie bedrängt oder bedroht, rufen Sie die Polizei (110). Danach hilft die Verbraucherzentrale bei der Einschätzung, ob ein Preis überhöht war.',
        ],
      },
    ],
    faq: [
      { question: 'Wie erkenne ich einen seriösen Schlüsseldienst?', answer: 'Er hat eine echte Anschrift im Impressum, nennt den Preis vor der Arbeit, prüft Ihren Ausweis, öffnet möglichst zerstörungsfrei und stellt eine vollständige Rechnung aus.' },
      { question: 'Darf der Schlüsseldienst einfach bohren?', answer: 'Nur mit Ihrer Zustimmung. Eine zugefallene Tür lässt sich fast immer ohne Bohren öffnen.' },
    ],
    related: [{ href: '/ratgeber/was-kostet-ein-schluesseldienst', label: 'Was kostet ein Schlüsseldienst?' }, { href: '/preise', label: 'Unsere Preise' }],
    updated: '2026-12-28',
  },
  {
    slug: 'schluessel-abgebrochen',
    title: 'Schlüssel im Schloss abgebrochen – was tun? | Schmidt',
    description: 'Schlüssel abgebrochen? Nicht mit Zange oder Kleber probieren. So entfernt der Fachmann den Rest — und so beugen Sie vor.',
    h1: 'Schlüssel im Schloss abgebrochen',
    kurz: 'Lassen Sie den Rest stecken und versuchen Sie nicht, ihn mit Zange, Pinzette oder Kleber herauszuholen — das schiebt ihn meist tiefer hinein. Ein Fachbetrieb zieht das Bruchstück mit Spezialwerkzeug und prüft, ob der Zylinder weiter nutzbar ist.',
    sections: [
      {
        h2: 'Was Sie jetzt tun sollten',
        steps: [
          'Den abgebrochenen Teil aufheben — er hilft bei einem Nachschlüssel.',
          'Nicht weiter drehen oder stochern.',
          'Ist die Tür offen: geschlossen halten, aber nicht abschließen. Ist sie zu: Schlüsseldienst rufen.',
        ],
      },
      {
        h2: 'Warum Schlüssel abbrechen',
        list: [
          'Verschleiß: alte, dünn gewordene Schlüssel oder ein schwergängiger Zylinder.',
          'Nachgemachte Schlüssel, die nicht exakt passen.',
          'Kraft: Drehen gegen einen Widerstand, etwa wenn die Tür verzogen ist.',
        ],
      },
      {
        h2: 'So beugen Sie vor',
        list: [
          'Schwergängige Zylinder nicht ölen, sondern mit Graphit oder speziellem Schlossspray pflegen.',
          'Verbogene oder angerissene Schlüssel rechtzeitig ersetzen.',
          'Klemmt die Tür, Schließblech oder Bänder nachstellen lassen.',
        ],
      },
    ],
    faq: [
      { question: 'Muss nach einem abgebrochenen Schlüssel das Schloss getauscht werden?', answer: 'Nicht unbedingt. Oft läuft der Zylinder nach dem Entfernen wieder einwandfrei. Ist er verschlissen, empfehlen wir einen Tausch — mit Preis vorab.' },
    ],
    related: [{ href: '/leistungen/schlossaustausch', label: 'Schlossaustausch' }, { href: '/preise', label: 'Preise' }],
    updated: '2026-12-28',
  },
  {
    slug: 'schluessel-verloren',
    title: 'Schlüssel verloren – was jetzt? Checkliste | Schmidt',
    description: 'Haustürschlüssel verloren? Wann das Schloss getauscht werden sollte, wen Sie informieren müssen und was bei Schließanlagen und Versicherung wichtig ist.',
    h1: 'Schlüssel verloren – was jetzt?',
    kurz: 'Hing am Schlüssel ein Hinweis auf Ihre Adresse oder wurde er gestohlen, sollten Sie den Zylinder tauschen. Bei Mietwohnungen mit Schließanlage informieren Sie sofort den Vermieter — dort können hohe Kosten entstehen, die manche Haftpflichtversicherungen übernehmen.',
    sections: [
      {
        h2: 'Checkliste',
        steps: [
          'Überlegen, wo der Schlüssel zuletzt war, und beim Fundbüro Ihrer Stadt nachfragen.',
          'Wurde er gestohlen (etwa mit Ausweis oder Tasche): Anzeige bei der Polizei erstatten.',
          'Vermieter oder Hausverwaltung informieren, besonders bei Schließanlagen.',
          'Versicherung prüfen: Manche Haftpflichtpolicen decken den Verlust fremder Schlüssel ab.',
          'Zylinder tauschen lassen, wenn Fremde Ihre Adresse kennen könnten.',
        ],
      },
      {
        h2: 'Wann sich ein Zylindertausch lohnt',
        p: [
          'Lag der Schlüssel zusammen mit Ausweis, Adresse oder Autoschlüssel, ist ein Tausch dringend zu empfehlen. Ein Profilzylinder lässt sich in wenigen Minuten wechseln; bei Schließanlagen hängt der Aufwand von der Anlage ab.',
        ],
      },
    ],
    faq: [
      { question: 'Darf ich als Mieter den Zylinder selbst tauschen lassen?', answer: 'Der Austausch des Zylinders ist meist unproblematisch, wenn Sie den Originalzylinder aufbewahren und beim Auszug wieder einbauen. Bei Schließanlagen sprechen Sie vorher mit dem Vermieter.' },
    ],
    related: [{ href: '/leistungen/schlossaustausch', label: 'Schlossaustausch' }, { href: '/leistungen/schliessanlagen', label: 'Schließanlagen' }],
    updated: '2026-12-28',
  },
  {
    slug: 'einbruchschutz-mietwohnung',
    title: 'Einbruchschutz in der Mietwohnung – das ist erlaubt | Schmidt',
    description: 'Einbruchschutz für Mieter: Was Sie ohne Erlaubnis tun dürfen, wofür Sie den Vermieter fragen sollten und welche Maßnahmen am meisten bringen.',
    h1: 'Einbruchschutz in der Mietwohnung',
    kurz: 'Viele Einbrüche scheitern an mechanischem Widerstand. Als Mieter können Sie ohne Erlaubnis den Zylinder gegen einen Sicherheitszylinder tauschen (Original aufbewahren) und Fenstergriffe abschließbar machen. Für Bohrungen an Tür oder Rahmen fragen Sie vorher den Vermieter.',
    sections: [
      {
        h2: 'Ohne Erlaubnis möglich',
        list: [
          'Sicherheitszylinder mit Bohr- und Ziehschutz statt einfachem Zylinder — den alten aufbewahren.',
          'Abschließbare Fenstergriffe, die in die vorhandene Bohrung passen.',
          'Verhalten: Tür immer abschließen, nicht nur zuziehen; Fenster auch bei kurzer Abwesenheit schließen.',
        ],
      },
      {
        h2: 'Mit Zustimmung des Vermieters',
        list: [
          'Zusatzschloss oder Querriegel an der Wohnungstür.',
          'Schutzbeschlag, der den Zylinder von außen abdeckt.',
          'Nachrüstung von Fenstern mit Pilzkopfverriegelung oder Zusatzsicherungen.',
        ],
      },
      {
        h2: 'Kostenlose Beratung',
        p: [
          'Die kriminalpolizeilichen Beratungsstellen beraten herstellerneutral. Wir prüfen Ihre Tür auf Wunsch vor Ort und nennen Ihnen vorab, was eine Nachrüstung kostet.',
        ],
      },
    ],
    faq: [
      { question: 'Was bringt am meisten?', answer: 'An der Wohnungstür meist ein Sicherheitszylinder mit Schutzbeschlag, im Erdgeschoss zusätzlich gesicherte Fenster und Terrassentüren.' },
    ],
    related: [{ href: '/leistungen/einbruchschutz', label: 'Einbruchschutz' }, { href: '/preise', label: 'Preise' }],
    updated: '2026-12-28',
  },
];

export const getArticle = (slug: string) => ARTICLES.find(a => a.slug === slug);
