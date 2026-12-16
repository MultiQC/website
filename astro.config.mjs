import netlify from "@astrojs/netlify";
import sitemap from "@astrojs/sitemap";
import svelte from "@astrojs/svelte";
import tailwindcss from "@tailwindcss/vite";
import icon from "astro-icon";
import { defineConfig } from "astro/config";

// https://astro.build/config
export default defineConfig({
  site: "https://multiqc.info",
  adapter: netlify({ imageCDN: false, devFeatures: false }),
  // Astro 7 defaults to "jsx" whitespace rules, which collapse inline spacing in the templates
  compressHTML: true,
  integrations: [
    sitemap(),
    svelte(),
    icon({
      include: {
        // Include only subset of icon bundles
        mdi: ["*"],
        bi: ["file-earmark-zip"],
        logos: ["twitter", "mastodon-icon"],
      },
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
  prefetch: true,
});
