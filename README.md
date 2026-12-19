# en-tech.de

Neue Webseite der EnTech GmbH, Bühl (Heizung, Wärmepumpe, Bad). Astro, statisch, ohne Cookies und Tracking.

- Entwickeln: `npm install`, `npm run dev`
- Bauen: `npm run build` (mit `astro check`)
- Veröffentlichen: jeder Push auf `main` baut über GitHub Actions und stellt auf GitHub Pages bereit
  (Repo-Einstellungen → Pages → Source: „GitHub Actions“).

## Aufbau

| Ort | Inhalt |
| --- | --- |
| `src/data/firma.ts` | Firmendaten (Name, Anschrift, Telefon, Slogan). Nur hier ändern. |
| `src/data/inhalte.ts` | Texte und Listen der Startseite: Leistungen, Referenzen, Ablauf, Stellen. |
| `src/components/abschnitte/` | Ein Abschnitt der Startseite je Datei, mit eigenem Layout-CSS. |
| `src/components/` | Kopf, Fuß, Logo, Foto, Icon. |
| `src/styles/global.css` | Farben, Schriften, Maße und wiederverwendbare Bausteine (Knopf, Pfeillink). |
| `src/assets/fotos/` | Fotos. Werden beim Bauen in mehreren Größen als AVIF, WebP und JPEG erzeugt. |

Farben: Rot `#c5262b` und Blau `#346ca7` stammen aus dem Firmenlogo. Schriften: Archivo (Überschriften) und
Source Sans 3 (Text), beide lokal eingebunden.

### Foto austauschen oder ergänzen

Neues Bild als `.jpg` in `src/assets/fotos/` legen (gern 1600 px breit oder mehr) und den Dateinamen ohne Endung
in `inhalte.ts` bzw. im jeweiligen Abschnitt eintragen. Ein gleichnamiges Bild ersetzt das alte ohne weitere Änderung.

## Herkunft des Materials

- **Fotos:** von der bisherigen Seite en-tech.de (Referenzgalerie, ca. 2010). Die Originale sind nur 600 × 450 px groß
  und wurden rechnerisch auf die doppelte Größe hochskaliert (EDSR). Es wurden nur Bilder ohne erkennbare Personen und
  Kennzeichen verwendet.
- **Logo:** nach der 190 px breiten Grafik der bisherigen Seite als Vektor nachgezeichnet (`src/components/Logo.astro`).
  Die Buchstabenformen sind angenähert, nicht identisch mit dem Original.
- **Texte:** auf Grundlage der bisherigen Seite neu geschrieben. Referenztitel wurden übernommen.

## Offen

### Von EnTech zu bestätigen oder zu liefern

- [ ] **Freigabe der Seite insgesamt** durch Herrn Kohler, insbesondere Fotos, Zitat und Portrait
- [ ] **Stellenangebote:** Die drei Stellen in `src/data/inhalte.ts` (`stellen`) sind eine Annahme. Welche Stellen sind
      wirklich offen? Was bietet der Betrieb (Arbeitszeit, Bezahlung, Fahrzeug, Weiterbildung)?
- [ ] **Anrede im Job-Bereich:** Du oder Sie? Aktuell neutral formuliert.
- [ ] **Zitat** im Abschnitt „Der Betrieb“: aus dem alten Philosophie-Text gekürzt und umformuliert, braucht seine Zustimmung
- [ ] **Leistungen** bestätigen. Fehlt etwas (Klimaanlagen, Wohnraumlüftung, Photovoltaik, Notdienst)? Wird etwas nicht
      mehr angeboten (Öl)?
- [ ] **Eckdaten:** Gründungsjahr, Zahl der Mitarbeiter, Meisterbetrieb, Herstellerpartner, Einzugsgebiet.
      Verzeichnisse im Netz nennen 2010 und 10 bzw. 20 Mitarbeiter, das ist unbestätigt und steht deshalb nicht auf der Seite.
- [ ] **E-Mail-Adresse** (in `firma.ts` eintragen, erscheint dann automatisch in Kontakt, Job-Bereich, Fußzeile und
      Impressum). Solange sie fehlt, nennt der Job-Bereich für Bewerbungen nur den Postweg.
- [ ] **Öffnungszeiten** und Erreichbarkeit bei Störungen
- [ ] **Logo als Originaldatei** (Vektor), falls vorhanden. Sonst die Nachzeichnung freigeben lassen.
- [ ] **Neue Fotos:** Team, Fahrzeuge, aktuelle Anlagen, vor allem fertige Bäder (bisher gibt es nur eine Dusche).
      Aktuelles Portrait von Herrn Kohler; das jetzige ist ein 200-px-Ausschnitt von der alten Seite.
- [ ] **Impressum und Datenschutzerklärung** prüfen lassen

### Technisch

- [ ] **Kontaktformular und Rückrufbitte:** braucht einen Dienst, der die Nachricht zustellt; GitHub Pages kann das nicht.
      Bis dahin läuft der Kontakt nur über das Telefon.
- [ ] **Eigene Domain:** `public/CNAME` mit `www.en-tech.de`, in `astro.config.mjs` `site` auf die Domain setzen und
      `base` entfernen, DNS umstellen
- [ ] **Vorschaubild für Links** (`og:image`) und Öffnungszeiten in den strukturierten Daten
- [ ] **Referenzen mit mehreren Fotos:** Von der alten Seite liegen 53 Bilder aus 8 Projekten vor, gezeigt wird je eines.
      Eine Galerie pro Projekt wäre der nächste Schritt.
- [ ] **Eigene Unterseiten** je Leistung (z. B. „Wärmepumpe Bühl“) für die Auffindbarkeit bei Google
- [ ] **Später geplant:** Terminbuchung, Wärmepumpen-Rechner, eigene Karriere-Seite
