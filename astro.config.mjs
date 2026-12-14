import path from "node:path";
import process from "node:process";

import mdx from "@astrojs/mdx";
import netlify from "@astrojs/netlify";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig, fontProviders } from "astro/config";

export default defineConfig({
  server: {
    port: 3000,
  },
  vite: {
    plugins: [tailwindcss()],
    resolve: {
      alias: {
        "@": path.resolve(import.meta.dirname, "./src"),
      },
    },
  },
  fonts: [
    {
      provider: fontProviders.fontsource(),
      name: "Outfit",
      cssVariable: "--font-outfit",
      weights: ["300 800"],
      styles: ["normal"],
      subsets: ["latin"],
      fallbacks: ["ui-sans-serif", "system-ui", "sans-serif"],
    },
  ],
  i18n: {
    defaultLocale: "en",
    locales: ["en", "es"],
    routing: {
      prefixDefaultLocale: false,
    },
  },
  integrations: [
    {
      name: "showcase",
      hooks: {
        "astro:config:setup": ({ injectRoute }) => {
          if (process.env.SHOWCASE) {
            for (const pattern of ["/showcase", "/es/showcase"]) {
              injectRoute({
                pattern,
                entrypoint: "./src/showcase/showcase-page.astro",
                prerender: true,
              });
            }
          }
        },
      },
    },
    mdx(),
    sitemap({
      i18n: {
        defaultLocale: "en",
        locales: { en: "en", es: "es" },
      },
    }),
  ],
  adapter: netlify(),
  site: "https://isaacaguilar.dev",
});
