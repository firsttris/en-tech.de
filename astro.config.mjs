// @ts-check
import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

// Solange die Seite unter firsttris.github.io/en-tech.de läuft, braucht es den base-Pfad.
// Nach dem Umzug auf die eigene Domain: site = "https://www.en-tech.de", base entfernen, public/CNAME anlegen.
export default defineConfig({
  site: "https://firsttris.github.io",
  base: "/en-tech.de",
  trailingSlash: "ignore",
  integrations: [sitemap()],
});
