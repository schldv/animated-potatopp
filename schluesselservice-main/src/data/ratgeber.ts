/**
 * Ratgeber-Artikel. Allgemeines Fachwissen und Verbraucherhinweise —
 * keine erfundenen Statistiken. Preise ausschließlich aus data/prices.ts.
 *
 * Aufbau je Artikel: kurze Antwort oben (für Leser und KI-Suchmaschinen
 * zitierfähig), dann Abschnitte, dann FAQ (FAQPage-Schema).
 */
import { PRICE_GROUPS, PRICES_CONFIRMED } from './prices';

const tuerAb = PRICE_GROUPS[0].zeilen[0].ab;
const nachtAb = PRICE_GROUPS[0].zeilen[2].ab;
const wochenendeAb = PRICE_GROUPS[0].zeilen[3].ab;
const abgeschlossenPlus = PRICE_GROUPS[0].zeilen[4].ab;
const autoAb = PRICE_GROUPS[2].zeilen[0].ab;
const tresorAb = PRICE_GROUPS[2].zeilen[1].ab;
const sicherheitszylinderAb = PRICE_GROUPS[1].zeilen[2].ab;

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
          PRICES_CONFIRMED
            ? `Bei uns kostet eine zugefallene Tür werktags tagsüber ab ${tuerAb} €, nachts ab ${nachtAb} €, am Wochenende und an Feiertagen ab ${wochenendeAb} €. Ist die Tür abgeschlossen, kommen ${abgeschlossenPlus} € hinzu. Alle Preise inklusive MwSt.; den genauen Preis nennen wir vor der Anfahrt.`
            : `Bei uns kostet eine zugefallene Tür werktags tagsüber ab ${tuerAb} € inklusive MwSt. Nachts, am Wochenende, an Feiertagen und bei abgeschlossener Tür gelten Zuschläge — den genauen Preis nennen wir vor der Anfahrt.`,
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
        p: [PRICES_CONFIRMED
          ? `Türöffnung ab ${tuerAb} € (werktags), nachts ab ${nachtAb} €, Wochenende und Feiertag ab ${wochenendeAb} €, abgeschlossene Tür + ${abgeschlossenPlus} €. Die vollständige Liste mit Zylindertausch, Autoöffnung und Tresor finden Sie auf unserer Preisseite.`
          : `Türöffnung ab ${tuerAb} € (werktags, inklusive MwSt.). Für Nacht, Wochenende, Feiertag und abgeschlossene Türen sowie für alle weiteren Leistungen nennen wir den Preis verbindlich am Telefon. Mehr auf unserer Preisseite.`],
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
      { question: 'Ist die Anfahrt extra?', answer: PRICES_CONFIRMED ? 'Bei uns ist die Anfahrt im Einsatzgebiet im Preis enthalten. Fragen Sie bei jedem Anbieter vorher ausdrücklich nach Anfahrtskosten.' : 'Fragen Sie bei jedem Anbieter vorher ausdrücklich nach Anfahrtskosten. Wir nennen sie Ihnen zusammen mit dem Preis, bevor jemand losfährt.' },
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
  {
    slug: 'autoschluessel-im-auto-eingeschlossen',
    title: 'Schlüssel im Auto eingeschlossen – was tun? | Schmidt',
    description: 'Autoschlüssel im Wagen eingeschlossen? Bei Kind oder Tier sofort 112. Sonst: Ersatzschlüssel, Pannenhilfe oder Autoöffnung vom Fachbetrieb.',
    h1: 'Schlüssel im Auto eingeschlossen',
    kurz: 'Ist ein Kind oder ein Tier im Auto, rufen Sie sofort 112 — nicht den Schlüsseldienst. Sonst: Ersatzschlüssel organisieren, Pannenhilfe fragen, falls Sie Mitglied in einem Automobilclub sind, oder einen Fachbetrieb rufen. Viele Autos mit mechanischem Schloss lassen sich ohne Schaden öffnen.',
    sections: [
      {
        h2: 'Zuerst: Ist jemand im Auto?',
        p: ['Kinder und Tiere sind in einem geschlossenen Auto schnell in Gefahr, besonders bei Sonne oder Hitze. Dann zählt jede Minute: 112 wählen. Feuerwehr und Polizei öffnen das Fahrzeug notfalls sofort.'],
      },
      {
        h2: 'Wenn niemand in Gefahr ist',
        steps: [
          'Ersatzschlüssel: Wer zu Hause einen hat, kann ihn bringen — oft der schnellste Weg.',
          'Pannenhilfe: Sind Sie Mitglied in einem Automobilclub oder hat Ihre Versicherung einen Schutzbrief, fragen Sie dort zuerst.',
          'Schlüsseldienst: Nennen Sie Hersteller, Modell und Baujahr — daran sehen wir, ob eine zerstörungsfreie Öffnung möglich ist.',
          'Fahrzeugschein oder einen anderen Eigentumsnachweis bereithalten.',
        ],
      },
      {
        h2: 'Keyless und moderne Fahrzeuge',
        p: [
          'Bei Keyless-Systemen und manchen neueren Modellen ist eine Öffnung von außen nicht immer möglich, ohne Elektronik oder Dichtungen zu beschädigen. Das sagen wir Ihnen ehrlich am Telefon, bevor jemand losfährt.',
          PRICES_CONFIRMED ? `Eine Autoöffnung kostet bei uns ab ${autoAb} €; den genauen Preis nennen wir vorab.` : 'Den Preis für eine Autoöffnung nennen wir Ihnen vorab am Telefon.',
        ],
      },
    ],
    faq: [
      { question: 'Wird das Auto beim Öffnen beschädigt?', answer: 'Fahrzeuge mit mechanischem Türschloss öffnen wir in aller Regel ohne Schaden. Bei Keyless-Systemen klären wir vorher, ob das möglich ist.' },
      { question: 'Welchen Nachweis brauche ich?', answer: 'Fahrzeugschein oder einen anderen Eigentumsnachweis und Ihren Ausweis.' },
    ],
    related: [{ href: '/leistungen/tueroeffnung', label: 'Türöffnung und Autoöffnung' }, { href: '/preise', label: 'Preise' }],
    updated: '2026-12-28',
  },
  {
    slug: 'tresor-code-vergessen',
    title: 'Tresor-Code vergessen oder Schlüssel weg – was tun? | Schmidt',
    description: 'Tresor geht nicht auf? Erst Batterie prüfen und den Hersteller fragen. Wann ein Fachbetrieb hilft und welchen Nachweis Sie brauchen.',
    h1: 'Tresor-Code vergessen',
    kurz: 'Bei Elektronikschlössern ist oft nur die Batterie leer — tauschen Sie sie zuerst. Haben Sie Kaufbeleg und Seriennummer, kann der Hersteller häufig mit einem Notschlüssel oder Werkscode helfen. Erst wenn das nicht klappt, öffnet ein Fachbetrieb den Tresor — möglichst schonend und nur mit Berechtigungsnachweis.',
    sections: [
      {
        h2: 'Erst selbst prüfen',
        list: [
          'Elektronikschloss: Batterie wechseln. Viele Schlösser behalten den Code auch ohne Strom.',
          'Gibt es einen Notschlüssel? Er liegt oft bei den Kaufunterlagen.',
          'Hersteller und Modell vom Typenschild notieren — meist innen an der Tür oder am Schlosskasten, manchmal auch außen.',
        ],
      },
      {
        h2: 'Wenn das nicht hilft',
        p: [
          'Ein Fachbetrieb öffnet je nach Schloss durch Manipulation, über den Austausch des Schlosses oder — wenn nichts anderes geht — mit einer gezielten Bohrung, die anschließend wieder fachgerecht verschlossen wird. Gebohrt wird nur nach Ihrer Freigabe.',
          PRICES_CONFIRMED ? `Eine Tresoröffnung kostet bei uns ab ${tresorAb} €, abhängig von Modell und Sicherheitsstufe. Den Preis nennen wir vorab.` : 'Der Preis hängt von Modell und Sicherheitsstufe ab — wir nennen ihn vorab am Telefon.',
        ],
      },
      {
        h2: 'Welcher Nachweis nötig ist',
        p: ['Wir öffnen nur für Berechtigte: Ausweis und ein Beleg, dass der Tresor Ihnen gehört oder Sie ihn öffnen dürfen — etwa Kaufbeleg, Mietvertrag, Gewerbenachweis oder Erbschein. Bei Waffenschränken gelten besondere Nachweise.'],
      },
    ],
    faq: [
      { question: 'Ist der Tresor nach dem Öffnen noch nutzbar?', answer: 'In den meisten Fällen ja. Auf Wunsch setzen wir das Schloss instand oder tauschen es.' },
    ],
    related: [{ href: '/leistungen/tresoroeffnung', label: 'Tresoröffnung' }, { href: '/preise', label: 'Preise' }],
    updated: '2026-12-28',
  },
  {
    slug: 'nach-einbruch-was-tun',
    title: 'Nach einem Einbruch – was tun? Checkliste | Schmidt',
    description: 'Eingebrochen? Polizei rufen, nichts anfassen, Versicherung informieren, Tür notsichern. Die wichtigsten Schritte nach einem Einbruch im Überblick.',
    h1: 'Nach einem Einbruch – was tun?',
    kurz: 'Rufen Sie die Polizei unter 110 und fassen Sie nichts an, bis die Spuren gesichert sind. Informieren Sie danach Ihre Hausratversicherung, erstellen Sie eine Liste der gestohlenen Gegenstände und lassen Sie die beschädigte Tür sichern, damit Sie wieder abschließen können.',
    sections: [
      {
        h2: 'Die wichtigsten Schritte',
        steps: [
          'Nicht hineingehen, wenn der Täter noch drin sein könnte — sofort 110 wählen.',
          'Nichts anfassen, nichts aufräumen, bis die Polizei die Spuren gesichert hat.',
          'Fotos von Schäden machen und eine Liste der fehlenden Gegenstände erstellen.',
          'Hausratversicherung umgehend informieren; Fristen stehen im Vertrag.',
          'Gestohlene Bankkarten sperren lassen (Sperr-Notruf 116 116).',
          'Tür und Schloss notsichern lassen, damit die Wohnung wieder verschlossen ist.',
        ],
      },
      {
        h2: 'Schloss und Tür sichern',
        p: [
          'Nach einem Einbruch ist der Zylinder oft beschädigt oder unsicher — und Schlüssel könnten in fremden Händen sein. Wir tauschen den Zylinder und sichern die Tür so, dass Sie noch am selben Tag wieder abschließen können.',
          'Für die Versicherung erhalten Sie eine vollständige Rechnung mit allen Arbeiten.',
        ],
      },
      {
        h2: 'Damit es nicht wieder passiert',
        p: ['Die kriminalpolizeilichen Beratungsstellen beraten kostenlos und herstellerneutral. Wir rüsten Tür und Fenster auf Wunsch nach — Preis vorab.'],
      },
    ],
    faq: [
      { question: 'Zahlt die Versicherung den Schlüsseldienst nach einem Einbruch?', answer: 'Häufig übernimmt die Hausratversicherung Kosten für Notsicherung und Schlosswechsel. Prüfen Sie Ihren Vertrag und heben Sie die Rechnung auf.' },
    ],
    related: [{ href: '/leistungen/einbruchschutz', label: 'Einbruchschutz' }, { href: '/leistungen/schlossaustausch', label: 'Schlossaustausch' }],
    updated: '2026-12-28',
  },
  {
    slug: 'sicherheitszylinder-worauf-achten',
    title: 'Sicherheitszylinder: Darauf sollten Sie achten | Schmidt',
    description: 'Bohrschutz, Ziehschutz, Sicherungskarte, Normen: Woran Sie einen guten Sicherheitszylinder erkennen und warum der Einbau so wichtig ist wie das Produkt.',
    h1: 'Sicherheitszylinder: worauf achten?',
    kurz: 'Ein guter Sicherheitszylinder hat Bohr- und Ziehschutz, eine Sicherungskarte für Nachschlüssel und ist nach DIN EN 1303 oder DIN 18252 geprüft. Genauso wichtig ist der Einbau: Der Zylinder sollte außen kaum überstehen und von einem Schutzbeschlag umgeben sein.',
    sections: [
      {
        h2: 'Merkmale eines guten Zylinders',
        list: [
          'Bohrschutz: gehärtete Stifte oder Einsätze erschweren das Aufbohren.',
          'Ziehschutz: verhindert, dass der Zylinder mit Werkzeug herausgezogen wird.',
          'Sicherungskarte: Nachschlüssel gibt es nur gegen Vorlage der Karte.',
          'Prüfung nach DIN EN 1303 oder DIN 18252; für hohe Anforderungen gibt es VdS-anerkannte Modelle.',
        ],
      },
      {
        h2: 'Der Einbau entscheidet',
        list: [
          'Der Zylinder sollte außen nicht mehr als wenige Millimeter überstehen.',
          'Ein Schutzbeschlag mit Zylinderabdeckung schützt vor Abbrechen und Abdrehen.',
          'Die richtige Länge wird an der Tür gemessen — ein zu langer Zylinder ist eine Schwachstelle.',
        ],
      },
      {
        h2: 'Was es kostet',
        p: [PRICES_CONFIRMED ? `Ein Sicherheitszylinder kostet bei uns ab ${sicherheitszylinderAb} € zuzüglich Einbau. Wir messen vor Ort, beraten zur passenden Klasse und nennen den Preis vorab.` : 'Wir messen vor Ort, beraten zur passenden Klasse und nennen den Preis vorab — inklusive Einbau.'],
      },
    ],
    faq: [
      { question: 'Darf ich als Mieter einen Sicherheitszylinder einbauen lassen?', answer: 'In der Regel ja, wenn Sie den alten Zylinder aufbewahren und beim Auszug wieder einsetzen. Bei Schließanlagen sprechen Sie vorher mit dem Vermieter.' },
    ],
    related: [{ href: '/leistungen/einbruchschutz', label: 'Einbruchschutz' }, { href: '/ratgeber/einbruchschutz-mietwohnung', label: 'Einbruchschutz in der Mietwohnung' }],
    updated: '2026-12-28',
  },
];

export const getArticle = (slug: string) => ARTICLES.find(a => a.slug === slug);

/** Passende Ratgeber je Leistung (interne Verlinkung von Leistungs- und Stadtseiten). */
export const GUIDES_FOR: Record<string, string[]> = {
  tueroeffnung: ['tuer-zugefallen-was-tun', 'autoschluessel-im-auto-eingeschlossen', 'was-kostet-ein-schluesseldienst', 'abzocke-schluesseldienst-erkennen'],
  schlossaustausch: ['schluessel-verloren', 'schluessel-abgebrochen', 'sicherheitszylinder-worauf-achten'],
  einbruchschutz: ['einbruchschutz-mietwohnung', 'nach-einbruch-was-tun', 'sicherheitszylinder-worauf-achten'],
  schliessanlagen: ['schluessel-verloren', 'sicherheitszylinder-worauf-achten'],
  tresoroeffnung: ['tresor-code-vergessen', 'abzocke-schluesseldienst-erkennen'],
  stadt: ['tuer-zugefallen-was-tun', 'was-kostet-ein-schluesseldienst', 'abzocke-schluesseldienst-erkennen'],
};
