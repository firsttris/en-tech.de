# en-tech.de

Neue Webseite der EnTech GmbH, Bühl (Heizung, Wärmepumpe, Bad). Astro, statisch, ohne Cookies und Tracking.

- Entwickeln: `npm install`, `npm run dev`
- Bauen: `npm run build` (mit `astro check`)
- Veröffentlichen: jeder Push auf `main` baut über GitHub Actions und stellt auf GitHub Pages bereit
  (Repo-Einstellungen → Pages → Source: „GitHub Actions“).

Firmendaten stehen zentral in `src/data/firma.ts`.

## Offen

- E-Mail-Adresse, Öffnungszeiten und Logo von EnTech
- Echte Fotos (Team, Bäder, Anlagen); die alten Bilder haben nur 200 × 200 px
- Leistungen bestätigen lassen (z. B. Klimaanlagen, Energieberatung)
- Impressum und Datenschutzerklärung von EnTech prüfen lassen
- Eigene Domain: `public/CNAME` mit `www.en-tech.de`, in `astro.config.mjs` `site` auf die Domain setzen und `base` entfernen, DNS umstellen
