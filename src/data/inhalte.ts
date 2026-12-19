/** Texte und Listen der Startseite. Fotos liegen in src/assets/fotos und werden über ihren Dateinamen angesprochen. */

export const leistungen = [
  {
    titel: "Wärmepumpen",
    zeile: "Für Neubau und Bestand",
    text: "Richtig ausgelegt, mit abgestimmter Hydraulik und einer Regelung, die zum Haus passt. Besonders sparsam in Verbindung mit einer Fußbodenheizung.",
  },
  {
    titel: "Bäder",
    zeile: "Von der Planung bis zur letzten Fuge",
    text: "Neue Bäder und Teilsanierungen: Dusche, Waschtisch, WC, Leitungen. Geplant mit Ihnen, eingebaut von unseren Fachleuten.",
  },
  {
    titel: "Pellets und Holz",
    zeile: "Heizen mit Holz",
    text: "Pellet-, Holzvergaser- und Naturzugkessel samt Pelletlager. Wasserführende Kaminöfen und Kachelöfen binden wir in die Heizung ein.",
  },
  {
    titel: "Gas- und Öl-Brennwert",
    zeile: "Der Klassiker, sparsam betrieben",
    text: "Brennwertgeräte nutzen auch die Wärme im Abgas und brauchen deutlich weniger Brennstoff als alte Standardkessel.",
  },
  {
    titel: "Solarthermie",
    zeile: "Warmwasser vom eigenen Dach",
    text: "Kollektoren für Warmwasser und Heizungsunterstützung, kombiniert mit Brennwertkessel oder Wärmepumpe.",
  },
  {
    titel: "Kundendienst und Wartung",
    zeile: "Damit die Anlage läuft",
    text: "Regelmäßige Wartung hält Ihre Heizung effizient und betriebssicher. Bei Störungen sind wir Ihr Ansprechpartner.",
  },
];

export const waermepumpePunkte = [
  { titel: "Heizlast und Auslegung", text: "Wir berechnen, wie viel Wärme Ihr Haus wirklich braucht. Nicht zu groß, nicht zu klein." },
  { titel: "Bestand prüfen", text: "Heizkörper, Vorlauftemperatur, Warmwasser: Wir zeigen, was bleiben kann und was angepasst werden sollte." },
  { titel: "Hydraulik und Regelung", text: "Sauber abgeglichen und eingestellt, damit die Anlage sparsam und leise arbeitet." },
  { titel: "Förderung", text: "Wir sagen Ihnen, welche Fördermöglichkeiten es für Ihr Vorhaben aktuell gibt." },
];

/** Projekte und Titel stammen von der bisherigen Seite en-tech.de. */
export const referenzen: { foto: string; titel: string; art: string; alt: string; hoch?: boolean }[] = [
  { foto: "heizkreisverteiler", titel: "Wärmepumpe mit Fußbodenheizung", art: "Wärmepumpe", alt: "Heizkreisverteiler einer Fußbodenheizung mit angeschlossenen Rohren" },
  { foto: "kaminofen", hoch: true, titel: "Kaminofen mit Edelstahlkamin", art: "Holz", alt: "Kaminofen mit Sichtfenster und Holzfach in einem Wohnraum" },
  { foto: "waermepumpe-garten", titel: "Wärmepumpe", art: "Wärmepumpe", alt: "Außengerät einer Wärmepumpe im Garten vor einer Hauswand" },
  { foto: "pelletkessel", titel: "Pelletheizung mit Pelletbunker", art: "Pellets", alt: "Gelber Pelletkessel mit Saugschläuchen im Heizraum" },
  { foto: "solarkollektoren", titel: "Ölbrennwertanlage mit Solaranlage", art: "Solarthermie", alt: "Solarkollektoren auf einem dunklen Ziegeldach" },
  { foto: "dusche-3", hoch: true, titel: "Echtglas-Duschtrennwand", art: "Bad", alt: "Geflieste Dusche mit Trennwand aus Echtglas" },
  { foto: "fussbodenheizung", titel: "Wärmepumpe mit Fußbodenheizung", art: "Wärmepumpe", alt: "Frisch verlegte Rohre einer Fußbodenheizung im Rohbau" },
  { foto: "oelbrennwert", titel: "Ölbrennwertanlage mit Solaranlage", art: "Öl-Brennwert", alt: "Öl-Brennwertkessel mit Speicher und gedämmten Rohrleitungen" },
  { foto: "gas-kompaktgeraet", titel: "Gas-Kompaktgerät mit Schichtladespeicher", art: "Gas-Brennwert", alt: "Bedienfeld eines Gas-Kompaktgeräts" },
];

export const ablauf = [
  { titel: "Gespräch", text: "Sie rufen an. Wir klären, worum es geht und was Ihnen wichtig ist." },
  { titel: "Termin vor Ort", text: "Wir sehen uns Haus, Heizung oder Bad an und nehmen Maß." },
  { titel: "Angebot", text: "Sie erhalten ein nachvollziehbares Angebot ohne Überraschungen." },
  { titel: "Einbau", text: "Unsere Fachleute bauen sauber ein und erklären Ihnen die Anlage." },
  { titel: "Betreuung", text: "Wir bleiben Ihr Ansprechpartner für Wartung und Kundendienst." },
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
