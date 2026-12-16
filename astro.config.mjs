import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";
import sitemap from "@astrojs/sitemap";

export default defineConfig({
  // Confirmar el dominio definitivo antes de publicar.
  site: process.env.PUBLIC_SITE_URL || "https://femax.pe",
  build: {
    inlineStylesheets: "always",
  },
  integrations: [
    sitemap({
      filter: (page) =>
        !/^\/productos\/femax-|^\/anexo-|^\/terminos-y-condiciones\/?$/.test(new URL(page).pathname) &&
        !/\/legal\/(apis|pse)\/[^/]+\/?$|\/legal\/privacidad\/?$/.test(new URL(page).pathname),
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});
