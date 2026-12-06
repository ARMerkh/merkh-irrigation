import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";
import { business } from "./src/config/site";

// Static output only. The Worker in ./worker serves ./dist and handles /api/*.
export default defineConfig({
  site: business.url,
  output: "static",
  trailingSlash: "ignore",
  build: {
    // Inline small CSS to save a render-blocking request (helps Lighthouse).
    inlineStylesheets: "auto",
  },
  integrations: [
    sitemap({
      filter: (page) => !page.includes("/thanks"),
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});
