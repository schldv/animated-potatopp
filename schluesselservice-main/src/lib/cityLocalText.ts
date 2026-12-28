/**
 * Erzeugt aus den Fakten in data/cityLocal.ts die stadteigenen Absätze der
 * Stadtseiten. Formuliert bewusst vorsichtig („häufig“, „immer wieder“) und
 * leitet nur aus Stadtgröße, Region und Hochschulstandort ab — keine
 * erfundenen Einsatzzahlen.
 */
import type { City } from '../data/cities';
import { CITY_LOCAL, type CityLocal } from '../data/cityLocal';
import type { ServiceFaq } from '../data/services';

const fmtPop = (n: number) => {
  if (n >= 1_000_000) {
    const m = Math.floor(n / 1_000_000);
    return `über ${m} ${m === 1 ? 'Million' : 'Millionen'}`;
  }
  return `rund ${(Math.round(n / 1000) * 1000).toLocaleString('de-DE')}`;
};

/**
 * Ab dieser Entfernung fährt nicht Essen an, sondern das Team in der Region
 * übernimmt den Auftrag (regionale Mitarbeiter, laut Inhaber). Sonst wäre
 * „100 km, 20–35 Minuten“ schlicht nicht glaubwürdig.
 */
const REGIONAL_AB_KM = 30;

export function cityLocal(city: City): CityLocal | undefined {
  return CITY_LOCAL[city.slug];
}

/** „im Kreis Wesel“, „im Märkischen Kreis“, „in der Städteregion Aachen“. */
function imKreis(name: string) {
  if (name.startsWith('Städteregion')) return `in der ${name}`;
  return `im ${name.replace(/(Märkisch|Rheinisch-Bergisch)er Kreis/, '$1en Kreis')}`;
}

/** Lage, Verwaltung und Anfahrt aus Essen. */
export function lageText(city: City, local: CityLocal, responseTime: string): string {
  const typ = local.gemeinde ? 'Gemeinde' : 'Stadt';
  const art = local.kreis === 'kreisfreie Stadt' ? 'eine kreisfreie Stadt' : `eine ${typ} ${imKreis(local.kreis.replace(/ \(Kreisstadt\)$/, ''))}`;
  const kreisstadt = local.kreis.includes('(Kreisstadt)') ? ' und dessen Kreisstadt' : '';
  if (city.distanceKm === 0) {
    return `${city.name} ist ${art} im ${city.region} mit ${fmtPop(city.population)} Einwohnern — und unser Hauptstandort. Hier sind wir am schnellsten: im Stadtgebiet in der Regel in unter 15 Minuten.`;
  }
  const weg = local.nachbar
    ? `${city.name} grenzt direkt an Essen, unseren Hauptstandort.`
    : city.distanceKm > REGIONAL_AB_KM
      ? `Unser Hauptstandort Essen liegt rund ${city.distanceKm} km entfernt — Aufträge in ${city.name} übernimmt deshalb unser Team in der Region.`
      : `Von Essen aus sind es rund ${city.distanceKm} km${local.anfahrt ? `, ${local.anfahrt}` : ''}.`;
  return `${city.name} ist ${art}${kreisstadt} (${city.region}) mit ${fmtPop(city.population)} Einwohnern. ${weg} Als Richtwert bis zum Eintreffen planen Sie ${responseTime} ein — den konkreten Zeitpunkt nennen wir Ihnen am Telefon.`;
}

/** Typische Türen und Schlösser, abgeleitet aus Größe, Region und Hochschule. */
export function tuerenText(city: City, local: CityLocal): string[] {
  const out: string[] = [];
  if (city.population >= 300_000) {
    out.push(`In ${city.name} wohnen viele Menschen in Mehrfamilienhäusern und in den Altbauten der Innenstadtviertel. Entsprechend oft geht es um zugefallene Wohnungstüren mit Profilzylinder — die wir in aller Regel zerstörungsfrei öffnen — und um Haustüren von Mehrparteienhäusern, für die Hausverwaltungen eine Schließanlage brauchen.`);
  } else if (city.population >= 100_000) {
    out.push(`${city.name} mischt dichte Innenstadtbereiche mit Mehrfamilienhäusern und ruhigere Wohngebiete mit Reihen- und Einfamilienhäusern. Wir öffnen hier Wohnungstüren genauso wie Haustüren mit Mehrfachverriegelung, Nebeneingänge und Garagentore.`);
  } else {
    out.push(`In ${city.name} prägen Einfamilien-, Doppel- und Reihenhäuser viele Wohngebiete. Typisch sind Haustüren mit Mehrfachverriegelung, dazu Neben-, Keller- und Garagentüren — und beim Einbruchschutz vor allem Terrassentüren und Fenster im Erdgeschoss.`);
  }
  if (city.region === 'Ruhrgebiet') {
    out.push(`Wie vielerorts im Ruhrgebiet gibt es auch in ${city.name} ältere Zechen- und Werkssiedlungen. Dort sitzen oft noch einfache Einsteck- oder Buntbartschlösser — ein Austausch gegen einen Sicherheitszylinder ist dann meist der günstigste Schritt zu mehr Einbruchschutz.`);
  }
  if (local.hochschule) {
    out.push(`Als Hochschulstandort hat ${city.name} viele Wohngemeinschaften und Studierendenwohnungen. Zugefallene Zimmer- und Wohnungstüren sowie verlorene Schlüssel kommen hier immer wieder vor; bei Mietwohnungen klären wir auf Wunsch, ob der Zylinder nach Schlüsselverlust getauscht werden sollte.`);
  }
  return out;
}

/** Zusätzliche, stadteigene FAQ-Einträge. */
export function cityLocalFaq(city: City, local: CityLocal, responseTime: string): ServiceFaq[] {
  const faq: ServiceFaq[] = [];
  if (city.distanceKm > 0) {
    faq.push({
      question: `Wie kommt Ihr Monteur nach ${city.name}?`,
      answer: local.nachbar
        ? `${city.name} grenzt direkt an Essen. Der Monteur ist deshalb meist schnell bei Ihnen; als Richtwert gelten ${responseTime}, den genauen Zeitpunkt nennen wir beim Anruf.`
        : city.distanceKm > REGIONAL_AB_KM
          ? `Aufträge in ${city.name} übernimmt unser Team in der Region — der Monteur muss also nicht aus Essen anreisen. Als Richtwert gelten ${responseTime}; den genauen Zeitpunkt nennen wir beim Anruf.`
          : `${city.name} liegt rund ${city.distanceKm} km von Essen entfernt${local.anfahrt ? ` und wird ${local.anfahrt} angefahren` : ''}. Als Richtwert gelten ${responseTime}; den genauen Zeitpunkt nennen wir beim Anruf.`,
    });
  }
  if (local.teile.length) {
    const liste = local.teile.length > 8 ? `${local.teile.slice(0, 8).join(', ')} und weitere` : local.teile.join(', ');
    faq.push({
      question: `Kommen Sie in alle ${local.teileArt} von ${city.name}?`,
      answer: `Ja. Wir sind im gesamten Stadtgebiet von ${city.name} im Einsatz — unter anderem in ${liste}.`,
    });
  }
  return faq;
}
