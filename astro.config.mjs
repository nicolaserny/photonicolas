import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

export default defineConfig({
  site: "https://photonicolas.com",
  // Emits travel.html, served by Netlify at /travel: same addresses as the previous site
  trailingSlash: "never",
  build: { format: "file" },
  integrations: [sitemap({ filter: (page) => !page.endsWith("/thanks") })],
});
