/** Texte und Listen der Startseite. Fotos liegen in src/assets/fotos und werden über ihren Dateinamen angesprochen. */

export const leistungen = [
  {
    titel: "Wärmepumpen",
    zeile: "Unser Schwerpunkt",
    text: "Wärmepumpen für Neubau und Bestand, überwiegend von WOLF. Mit Heizlastberechnung, hydraulischem Abgleich und einer Regelung, die auf Ihr Haus eingestellt ist.",
  },
  {
    titel: "Bäder",
    zeile: "Neubau und Sanierung",
    text: "Vom neuen Duschbad bis zur Komplettsanierung. Wir planen gemeinsam mit Ihnen und bauen fachgerecht ein.",
  },
  {
    titel: "Pellets und Holz",
    zeile: "Heizen mit Holz",
    text: "Pellet-, Holzvergaser- und Naturzugkessel samt Pelletlager. Wasserführende Kaminöfen und Kachelöfen binden wir in die Heizung ein.",
  },
  {
    titel: "Gas- und Öl-Brennwert",
    zeile: "Modernisierung im Bestand",
    text: "Wo eine Wärmepumpe noch nicht passt, senkt ein Brennwertgerät den Verbrauch gegenüber alten Kesseln deutlich.",
  },
  {
    titel: "Solarthermie",
    zeile: "Warmwasser vom eigenen Dach",
    text: "Kollektoren für Warmwasser und Heizungsunterstützung, abgestimmt auf Speicher und Wärmeerzeuger.",
  },
  {
    titel: "Kundendienst und Wartung",
    zeile: "Für Anlagen, die wir kennen",
    text: "Regelmäßige Wartung hält die Anlage sparsam und betriebssicher. Bei einer Störung kommt jemand, der Ihre Heizung kennt.",
  },
];

export const waermepumpePunkte = [
  { titel: "Heizlast berechnen", text: "Wir ermitteln, wie viel Wärme Ihr Haus braucht. Danach richtet sich die Größe der Wärmepumpe." },
  { titel: "Bestand prüfen", text: "Heizkörper, Vorlauftemperatur, Warmwasser: Wir zeigen, was bleiben kann und was angepasst werden sollte." },
  { titel: "Hydraulik abstimmen", text: "Speicher, Pumpen und Heizkreise werden abgeglichen, die Regelung auf Ihr Haus eingestellt." },
  { titel: "Förderung nutzen", text: "Wir nennen Ihnen die Zuschüsse, die es für Ihr Vorhaben aktuell gibt." },
];

/** Eigene Projekte von EnTech. Fotos und Titel stammen von der bisherigen Seite en-tech.de. */
export const referenzen: { foto: string; titel: string; art: string; alt: string }[] = [
  { foto: "heizraum-waermepumpe", titel: "Wärmepumpe mit Fußbodenheizung", art: "Wärmepumpe", alt: "Heizraum mit Speicher und gedämmten Rohrleitungen" },
  { foto: "heizkreisverteiler", titel: "Heizkreisverteiler der Fußbodenheizung", art: "Wärmepumpe", alt: "Heizkreisverteiler einer Fußbodenheizung mit angeschlossenen Rohren" },
  { foto: "waermepumpe-garten", titel: "Wärmepumpe im Bestand", art: "Wärmepumpe", alt: "Außengerät einer Wärmepumpe im Garten vor einer Hauswand" },
  { foto: "pelletkessel", titel: "Pelletheizung mit Pelletbunker", art: "Pellets", alt: "Gelber Pelletkessel mit Saugschläuchen im Heizraum" },
  { foto: "solarkollektoren", titel: "Ölbrennwertanlage mit Solaranlage", art: "Solarthermie", alt: "Solarkollektoren auf einem dunklen Ziegeldach" },
  { foto: "waermepumpe-aussengeraet", titel: "Wärmepumpe mit Sichtschutz aus Granit", art: "Wärmepumpe", alt: "Außengerät einer Wärmepumpe vor einer Wand aus Granitstelen" },
];

export const ablauf = [
  { titel: "Erstgespräch", text: "Sie schildern Ihr Vorhaben. Wir klären, was Sie brauchen und was möglich ist." },
  { titel: "Termin vor Ort", text: "Wir nehmen Haus, Heizung oder Bad auf und messen, was für die Planung nötig ist." },
  { titel: "Angebot", text: "Sie erhalten ein Angebot mit allen Positionen, verständlich erklärt." },
  { titel: "Einbau", text: "Unsere Monteure bauen termingerecht ein, nehmen in Betrieb und weisen Sie ein." },
  { titel: "Betreuung", text: "Wartung und Kundendienst übernehmen wir auch nach der Übergabe." },
];

/**
 * OFFEN: Mit Herrn Kohler abstimmen, welche Stellen tatsächlich zu besetzen sind.
 * Ist die Liste leer, zeigt die Seite nur den allgemeinen Aufruf ohne Stellenliste.
 */
export const stellen: { titel: string; zusatz: string }[] = [
  { titel: "Anlagenmechaniker SHK (m/w/d)", zusatz: "Heizung, Sanitär, Wärmepumpe" },
  { titel: "Kundendiensttechniker (m/w/d)", zusatz: "Wartung und Störungsdienst" },
  { titel: "Ausbildung zum Anlagenmechaniker SHK (m/w/d)", zusatz: "Sanitär-, Heizungs- und Klimatechnik" },
];
