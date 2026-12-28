/**
 * Lokale Fakten je Stadt für eigenständige Stadtseiten.
 *
 * ⚠️ Nur überprüfbare, öffentliche Angaben: Verwaltungszugehörigkeit, amtliche
 * Stadtbezirke bzw. Stadtteile, Lage zu Essen und die Hauptverkehrsachse.
 * Keine erfundenen Einsatzzahlen, Bewertungen oder Ansprechpartner —
 * unbelegte Aussagen sind nach § 5 UWG angreifbar.
 *
 *  kreis     — „kreisfreie Stadt“ oder Kreis-Name
 *  teile     — Stadtbezirke (Großstädte) bzw. Stadtteile/Ortsteile
 *  teileArt  — wie `teile` im Text heißen
 *  anfahrt   — Hauptachse aus Essen; bei Nachbarstädten stattdessen nachbar
 *  nachbar   — grenzt direkt an Essen
 *  hochschule — Hochschulstandort (viele Wohnungen, häufig Wohnungstüren)
 *  gemeinde  — Gemeinde statt Stadt (z. B. Schermbeck)
 */
export interface CityLocal {
  kreis: string;
  teile: string[];
  teileArt: 'Stadtbezirke' | 'Stadtteile' | 'Ortsteile';
  anfahrt?: string;
  nachbar?: boolean;
  hochschule?: boolean;
  gemeinde?: boolean;
}

const K = 'kreisfreie Stadt';

export const CITY_LOCAL: Record<string, CityLocal> = {
  // --- Ruhrgebiet ---
  essen: { kreis: K, teileArt: 'Stadtteile', hochschule: true, teile: ['Stadtkern', 'Rüttenscheid', 'Holsterhausen', 'Frohnhausen', 'Altendorf', 'Huttrop', 'Bergerhausen', 'Bredeney', 'Werden', 'Kettwig', 'Heisingen', 'Kupferdreh', 'Überruhr', 'Steele', 'Kray', 'Stoppenberg', 'Katernberg', 'Altenessen', 'Karnap', 'Borbeck', 'Bedingrade', 'Frintrop'] },
  dortmund: { kreis: K, teileArt: 'Stadtbezirke', hochschule: true, anfahrt: 'über die A40 und die B1', teile: ['Innenstadt-West', 'Innenstadt-Nord', 'Innenstadt-Ost', 'Eving', 'Scharnhorst', 'Brackel', 'Aplerbeck', 'Hörde', 'Hombruch', 'Lütgendortmund', 'Huckarde', 'Mengede'] },
  bochum: { kreis: K, teileArt: 'Stadtbezirke', hochschule: true, nachbar: true, teile: ['Bochum-Mitte', 'Wattenscheid', 'Bochum-Nord', 'Bochum-Ost', 'Bochum-Süd', 'Bochum-Südwest'] },
  duisburg: { kreis: K, teileArt: 'Stadtbezirke', hochschule: true, anfahrt: 'über die A40', teile: ['Walsum', 'Hamborn', 'Meiderich/Beeck', 'Homberg/Ruhrort/Baerl', 'Mitte', 'Rheinhausen', 'Süd'] },
  gelsenkirchen: { kreis: K, teileArt: 'Stadtteile', nachbar: true, teile: ['Altstadt', 'Buer', 'Horst', 'Erle', 'Resse', 'Hassel', 'Scholven', 'Bismarck', 'Schalke', 'Ückendorf', 'Rotthausen'] },
  oberhausen: { kreis: K, teileArt: 'Stadtbezirke', nachbar: true, teile: ['Alt-Oberhausen', 'Sterkrade', 'Osterfeld'] },
  herne: { kreis: K, teileArt: 'Stadtbezirke', anfahrt: 'über die A42', teile: ['Herne-Mitte', 'Wanne', 'Eickel', 'Sodingen'] },
  bottrop: { kreis: K, teileArt: 'Stadtteile', nachbar: true, teile: ['Stadtmitte', 'Fuhlenbrock', 'Eigen', 'Batenbrock', 'Vonderort', 'Boy', 'Grafenwald', 'Kirchhellen'] },
  'muelheim-an-der-ruhr': { kreis: K, teileArt: 'Stadtteile', nachbar: true, teile: ['Altstadt', 'Broich', 'Saarn', 'Speldorf', 'Styrum', 'Dümpten', 'Heißen', 'Menden-Holthausen', 'Selbeck'] },
  recklinghausen: { kreis: 'Kreis Recklinghausen (Kreisstadt)', teileArt: 'Stadtteile', anfahrt: 'über die A43', teile: ['Altstadt', 'Hillerheide', 'Hochlarmark', 'Suderwich', 'Speckhorn', 'Stuckenbusch', 'Grullbad', 'König-Ludwig', 'Hillen'] },
  hagen: { kreis: K, teileArt: 'Stadtbezirke', hochschule: true, anfahrt: 'über die A43 und die A1', teile: ['Hagen-Mitte', 'Hagen-Nord', 'Haspe', 'Eilpe/Dahl', 'Hohenlimburg'] },
  hamm: { kreis: K, teileArt: 'Stadtbezirke', anfahrt: 'über die A2', teile: ['Hamm-Mitte', 'Uentrop', 'Rhynern', 'Pelkum', 'Herringen', 'Bockum-Hövel', 'Heessen'] },
  witten: { kreis: 'Ennepe-Ruhr-Kreis', teileArt: 'Stadtteile', hochschule: true, anfahrt: 'über die A43', teile: ['Mitte', 'Annen', 'Bommern', 'Heven', 'Herbede', 'Rüdinghausen', 'Stockum'] },
  'castrop-rauxel': { kreis: 'Kreis Recklinghausen', teileArt: 'Stadtteile', anfahrt: 'über die A42', teile: ['Castrop', 'Rauxel', 'Habinghorst', 'Ickern', 'Henrichenburg', 'Frohlinde', 'Schwerin', 'Deininghausen'] },
  marl: { kreis: 'Kreis Recklinghausen', teileArt: 'Stadtteile', anfahrt: 'über die A52', teile: ['Marl-Mitte', 'Hüls', 'Drewer', 'Sinsen-Lenkerbeck', 'Hamm', 'Polsum', 'Brassert', 'Alt-Marl'] },
  gladbeck: { kreis: 'Kreis Recklinghausen', teileArt: 'Stadtteile', nachbar: true, teile: ['Mitte', 'Brauck', 'Butendorf', 'Ellinghorst', 'Rentfort', 'Zweckel', 'Rosenhügel', 'Schultendorf'] },
  dorsten: { kreis: 'Kreis Recklinghausen', teileArt: 'Stadtteile', anfahrt: 'über die B224', teile: ['Altstadt', 'Hervest', 'Holsterhausen', 'Wulfen', 'Lembeck', 'Rhade', 'Hardt', 'Östrich', 'Deuten'] },
  luenen: { kreis: 'Kreis Unna', teileArt: 'Stadtteile', anfahrt: 'über die A2', teile: ['Mitte', 'Brambauer', 'Gahmen', 'Horstmar', 'Niederaden', 'Nordlünen', 'Wethmar', 'Altlünen'] },
  unna: { kreis: 'Kreis Unna (Kreisstadt)', teileArt: 'Stadtteile', anfahrt: 'über die A40 und die A44', teile: ['Mitte', 'Massen', 'Königsborn', 'Hemmerde', 'Lünern', 'Uelzen', 'Afferde'] },

  // --- Rheinschiene ---
  duesseldorf: { kreis: K, teileArt: 'Stadtteile', hochschule: true, anfahrt: 'über die A52', teile: ['Altstadt', 'Carlstadt', 'Pempelfort', 'Derendorf', 'Oberkassel', 'Bilk', 'Flingern', 'Gerresheim', 'Eller', 'Benrath', 'Kaiserswerth', 'Unterbach'] },
  krefeld: { kreis: K, teileArt: 'Stadtteile', hochschule: true, anfahrt: 'über die A40 und die A57', teile: ['Innenstadt', 'Uerdingen', 'Fischeln', 'Hüls', 'Bockum', 'Oppum', 'Linn', 'Traar', 'Verberg'] },
  moenchengladbach: { kreis: K, teileArt: 'Stadtteile', hochschule: true, anfahrt: 'über die A52', teile: ['Gladbach', 'Rheydt', 'Odenkirchen', 'Wickrath', 'Neuwerk', 'Hardt', 'Giesenkirchen', 'Rheindahlen', 'Eicken'] },
  neuss: { kreis: 'Rhein-Kreis Neuss', teileArt: 'Stadtteile', anfahrt: 'über die A52 und die A57', teile: ['Innenstadt', 'Gnadental', 'Grimlinghausen', 'Norf', 'Reuschenberg', 'Holzheim', 'Weckhoven', 'Erfttal', 'Furth', 'Hoisten'] },
  moers: { kreis: 'Kreis Wesel', teileArt: 'Stadtteile', anfahrt: 'über die A40', teile: ['Stadtmitte', 'Repelen', 'Kapellen', 'Meerbeck', 'Hülsdonk', 'Scherpenberg', 'Asberg', 'Schwafheim', 'Utfort'] },
  dinslaken: { kreis: 'Kreis Wesel', teileArt: 'Stadtteile', anfahrt: 'über die A3', teile: ['Altstadt', 'Hiesfeld', 'Lohberg', 'Bruch', 'Eppinghoven', 'Hagenbroich', 'Averbruch', 'Oberlohberg'] },
  viersen: { kreis: 'Kreis Viersen (Kreisstadt)', teileArt: 'Stadtteile', anfahrt: 'über die A52 und die A61', teile: ['Viersen', 'Dülken', 'Süchteln', 'Boisheim'] },
  meerbusch: { kreis: 'Rhein-Kreis Neuss', teileArt: 'Stadtteile', anfahrt: 'über die A52 und die A44', teile: ['Büderich', 'Osterath', 'Lank-Latum', 'Strümp', 'Bösinghoven', 'Nierst', 'Ilverich', 'Langst-Kierst'] },
  willich: { kreis: 'Kreis Viersen', teileArt: 'Stadtteile', anfahrt: 'über die A52', teile: ['Alt-Willich', 'Anrath', 'Schiefbahn', 'Neersen'] },
  kaarst: { kreis: 'Rhein-Kreis Neuss', teileArt: 'Stadtteile', anfahrt: 'über die A52 und die A57', teile: ['Kaarst', 'Büttgen', 'Holzbüttgen', 'Vorst', 'Driesch'] },
  dormagen: { kreis: 'Rhein-Kreis Neuss', teileArt: 'Stadtteile', anfahrt: 'über die A57', teile: ['Innenstadt', 'Hackenbroich', 'Horrem', 'Zons', 'Nievenheim', 'Delhoven', 'Stürzelberg', 'Rheinfeld'] },
  kempen: { kreis: 'Kreis Viersen', teileArt: 'Stadtteile', anfahrt: 'über die A40', teile: ['Kempen', 'St. Hubert', 'Tönisberg', 'Schmalbroich'] },

  // --- Bergisches Land / Ennepe-Ruhr / Sauerland ---
  wuppertal: { kreis: K, teileArt: 'Stadtbezirke', hochschule: true, anfahrt: 'über die A43', teile: ['Elberfeld', 'Elberfeld-West', 'Uellendahl-Katernberg', 'Vohwinkel', 'Cronenberg', 'Barmen', 'Oberbarmen', 'Heckinghausen', 'Langerfeld-Beyenburg', 'Ronsdorf'] },
  solingen: { kreis: K, teileArt: 'Stadtbezirke', anfahrt: 'über die A3', teile: ['Mitte', 'Ohligs', 'Wald', 'Höhscheid', 'Gräfrath', 'Burg'] },
  remscheid: { kreis: K, teileArt: 'Stadtbezirke', anfahrt: 'über die A1', teile: ['Alt-Remscheid', 'Süd', 'Lennep', 'Lüttringhausen'] },
  velbert: { kreis: 'Kreis Mettmann', teileArt: 'Stadtteile', nachbar: true, teile: ['Velbert-Mitte', 'Langenberg', 'Neviges'] },
  hattingen: { kreis: 'Ennepe-Ruhr-Kreis', teileArt: 'Stadtteile', nachbar: true, teile: ['Mitte', 'Welper', 'Blankenstein', 'Holthausen', 'Niederwenigern', 'Bredenscheid', 'Elfringhausen', 'Winz-Baak'] },
  gevelsberg: { kreis: 'Ennepe-Ruhr-Kreis', teileArt: 'Stadtteile', anfahrt: 'über die A1', teile: ['Mitte', 'Silschede', 'Vogelsang', 'Berge'] },
  iserlohn: { kreis: 'Märkischer Kreis', teileArt: 'Stadtteile', hochschule: true, anfahrt: 'über die A46', teile: ['Innenstadt', 'Letmathe', 'Hennen', 'Sümmern', 'Kesbern', 'Drüpplingsen', 'Oestrich', 'Grüne'] },
  luedenscheid: { kreis: 'Märkischer Kreis (Kreisstadt)', teileArt: 'Stadtteile', anfahrt: 'über die A45', teile: ['Innenstadt', 'Brügge', 'Oberrahmede'] },
  schwelm: { kreis: 'Ennepe-Ruhr-Kreis (Kreisstadt)', teileArt: 'Stadtteile', anfahrt: 'über die A1', teile: ['Innenstadt', 'Linderhausen', 'Möllenkotten'] },
  ennepetal: { kreis: 'Ennepe-Ruhr-Kreis', teileArt: 'Stadtteile', anfahrt: 'über die A1', teile: ['Milspe', 'Voerde', 'Altenvoerde', 'Rüggeberg', 'Oberbauer', 'Büttenberg'] },
  sprockhoefel: { kreis: 'Ennepe-Ruhr-Kreis', teileArt: 'Stadtteile', anfahrt: 'über die A43', teile: ['Niedersprockhövel', 'Haßlinghausen', 'Hiddinghausen', 'Obersprockhövel', 'Herzkamp', 'Gennebreck'] },
  'wetter-ruhr': { kreis: 'Ennepe-Ruhr-Kreis', teileArt: 'Stadtteile', anfahrt: 'über die A43 und die A1', teile: ['Alt-Wetter', 'Wengern', 'Volmarstein', 'Esborn', 'Grundschöttel'] },
  menden: { kreis: 'Märkischer Kreis', teileArt: 'Stadtteile', anfahrt: 'über die A46', teile: ['Menden-Mitte', 'Lendringsen', 'Bösperde', 'Halingen', 'Schwitten', 'Oesbern', 'Platte Heide'] },
  schwerte: { kreis: 'Kreis Unna', teileArt: 'Stadtteile', anfahrt: 'über die A1', teile: ['Mitte', 'Ergste', 'Westhofen', 'Geisecke', 'Villigst', 'Wandhofen', 'Holzen'] },

  // --- Köln/Bonn ---
  koeln: { kreis: K, teileArt: 'Stadtbezirke', hochschule: true, anfahrt: 'über die A3', teile: ['Innenstadt', 'Rodenkirchen', 'Lindenthal', 'Ehrenfeld', 'Nippes', 'Chorweiler', 'Porz', 'Kalk', 'Mülheim'] },
  leverkusen: { kreis: K, teileArt: 'Stadtteile', anfahrt: 'über die A3', teile: ['Wiesdorf', 'Opladen', 'Schlebusch', 'Manfort', 'Küppersteg', 'Bürrig', 'Hitdorf', 'Lützenkirchen', 'Quettingen', 'Rheindorf', 'Steinbüchel', 'Bergisch Neukirchen'] },
  bonn: { kreis: K, teileArt: 'Stadtbezirke', hochschule: true, anfahrt: 'über die A3 und die A59', teile: ['Bonn', 'Bad Godesberg', 'Beuel', 'Hardtberg'] },
  'bergisch-gladbach': { kreis: 'Rheinisch-Bergischer Kreis (Kreisstadt)', teileArt: 'Stadtteile', anfahrt: 'über die A3 und die A4', teile: ['Stadtmitte', 'Bensberg', 'Refrath', 'Paffrath', 'Schildgen', 'Herkenrath', 'Moitzfeld', 'Hand'] },
  troisdorf: { kreis: 'Rhein-Sieg-Kreis', teileArt: 'Stadtteile', anfahrt: 'über die A3', teile: ['Troisdorf-Mitte', 'Sieglar', 'Spich', 'Oberlar', 'Bergheim', 'Müllekoven', 'Eschmar', 'Kriegsdorf', 'Altenrath'] },
  siegburg: { kreis: 'Rhein-Sieg-Kreis (Kreisstadt)', teileArt: 'Stadtteile', anfahrt: 'über die A3', teile: ['Innenstadt', 'Kaldauen', 'Wolsdorf', 'Stallberg', 'Brückberg', 'Deichhaus', 'Braschoß'] },
  huerth: { kreis: 'Rhein-Erft-Kreis', teileArt: 'Stadtteile', anfahrt: 'über die A3 und die A4', teile: ['Hermülheim', 'Efferen', 'Gleuel', 'Kendenich', 'Fischenich', 'Stotzheim', 'Alstädten-Burbach', 'Berrenrath', 'Kalscheuren', 'Alt-Hürth'] },
  bruehl: { kreis: 'Rhein-Erft-Kreis', teileArt: 'Stadtteile', anfahrt: 'über den Kölner Autobahnring und die A553', teile: ['Brühl-Mitte', 'Vochem', 'Kierberg', 'Pingsdorf', 'Badorf', 'Schwadorf', 'Heide'] },
  pulheim: { kreis: 'Rhein-Erft-Kreis', teileArt: 'Stadtteile', anfahrt: 'über die A57', teile: ['Pulheim', 'Brauweiler', 'Stommeln', 'Sinnersdorf', 'Dansweiler', 'Geyen', 'Sinthern'] },

  // --- Münsterland, Aachen, Ostwestfalen, Siegerland ---
  muenster: { kreis: K, teileArt: 'Stadtbezirke', hochschule: true, anfahrt: 'über die A43', teile: ['Mitte', 'Nord', 'Ost', 'West', 'Süd-Ost', 'Hiltrup'] },
  aachen: { kreis: 'Städteregion Aachen', teileArt: 'Stadtbezirke', hochschule: true, anfahrt: 'über die A52 und die A44', teile: ['Aachen-Mitte', 'Brand', 'Eilendorf', 'Haaren', 'Kornelimünster/Walheim', 'Laurensberg', 'Richterich'] },
  bielefeld: { kreis: K, teileArt: 'Stadtbezirke', hochschule: true, anfahrt: 'über die A2', teile: ['Mitte', 'Schildesche', 'Gadderbaum', 'Brackwede', 'Dornberg', 'Jöllenbeck', 'Heepen', 'Stieghorst', 'Sennestadt', 'Senne'] },
  paderborn: { kreis: 'Kreis Paderborn (Kreisstadt)', teileArt: 'Stadtteile', hochschule: true, anfahrt: 'über die A44 und die A33', teile: ['Kernstadt', 'Elsen', 'Schloß Neuhaus', 'Sande', 'Wewer', 'Marienloh', 'Dahl', 'Benhausen', 'Neuenbeken'] },
  siegen: { kreis: 'Kreis Siegen-Wittgenstein (Kreisstadt)', teileArt: 'Stadtteile', hochschule: true, anfahrt: 'über die A45', teile: ['Innenstadt', 'Weidenau', 'Geisweid', 'Kaan-Marienborn', 'Eiserfeld', 'Niederschelden', 'Seelbach', 'Bürbach'] },

  // --- Niederrhein ---
  wesel: { kreis: 'Kreis Wesel (Kreisstadt)', teileArt: 'Stadtteile', anfahrt: 'über die A3', teile: ['Innenstadt', 'Feldmark', 'Fusternberg', 'Blumenkamp', 'Flüren', 'Obrighoven-Lackhausen', 'Büderich', 'Bislich', 'Schepersfeld'] },
  kleve: { kreis: 'Kreis Kleve (Kreisstadt)', teileArt: 'Stadtteile', hochschule: true, anfahrt: 'über die A57', teile: ['Kleve-Mitte', 'Materborn', 'Kellen', 'Reichswalde', 'Rindern', 'Donsbrüggen', 'Griethausen'] },
  xanten: { kreis: 'Kreis Wesel', teileArt: 'Ortsteile', anfahrt: 'über die A57', teile: ['Xanten', 'Birten', 'Lüttingen', 'Marienbaum', 'Obermörmter', 'Vynen', 'Wardt'] },
  voerde: { kreis: 'Kreis Wesel', teileArt: 'Ortsteile', anfahrt: 'über die A3', teile: ['Voerde', 'Friedrichsfeld', 'Spellen', 'Möllen', 'Holthausen'] },
  emmerich: { kreis: 'Kreis Kleve', teileArt: 'Ortsteile', anfahrt: 'über die A3', teile: ['Emmerich', 'Elten', 'Hüthum', 'Borghees', 'Praest', 'Dornick', 'Vrasselt', 'Speelberg'] },
  geldern: { kreis: 'Kreis Kleve', teileArt: 'Ortsteile', anfahrt: 'über die A57', teile: ['Geldern', 'Kapellen', 'Pont', 'Veert', 'Walbeck', 'Hartefeld', 'Lüllingen', 'Vernum'] },
  schermbeck: { kreis: 'Kreis Wesel', teileArt: 'Ortsteile', gemeinde: true, anfahrt: 'über die A31', teile: ['Schermbeck', 'Gahlen', 'Altschermbeck', 'Damm', 'Weselerwald', 'Overbeck', 'Dämmerwald'] },

  // --- Kreis Heinsberg ---
  heinsberg: { kreis: 'Kreis Heinsberg (Kreisstadt)', teileArt: 'Ortsteile', anfahrt: 'über die A52 und die A46', teile: ['Heinsberg', 'Oberbruch', 'Dremmen', 'Karken', 'Kirchhoven', 'Randerath', 'Porselen', 'Unterbruch'] },
  erkelenz: { kreis: 'Kreis Heinsberg', teileArt: 'Ortsteile', anfahrt: 'über die A52 und die A46', teile: ['Erkelenz', 'Hetzerath', 'Lövenich', 'Kückhoven', 'Gerderath', 'Holzweiler', 'Venrath', 'Granterath'] },
};
