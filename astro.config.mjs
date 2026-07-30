import { fileURLToPath } from "node:url";
import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";
import mdx from "@astrojs/mdx";
import sitemap from "@astrojs/sitemap";

// ASSUMPTION: inferred from this repository's folder name
// (C:\Projects\pritishbanerjee.com), not explicitly confirmed. Update
// if the real production domain differs — this value drives canonical
// URLs, sitemap entries, RSS links and JSON-LD, and must stay in sync
// with SITE.url in src/data/site.ts.
const SITE_URL = "https://www.pritishbanerjee.com";

export default defineConfig({
  site: SITE_URL,
  trailingSlash: "never",
  integrations: [
    mdx(),
    sitemap({
      // /design-system is a real route (contributor-only component
      // reference — see its own file header for why) but should never
      // appear in the sitemap alongside actual site content.
      filter: (page) => !page.includes("/design-system"),
    }),
  ],
  vite: {
    // Tailwind v4 ships as a Vite plugin rather than an Astro
    // integration — this is the current documented Astro + Tailwind
    // setup (no @astrojs/tailwind, no tailwind.config.* file; design
    // tokens live in src/styles/global.css via @theme).
    plugins: [tailwindcss()],
    resolve: {
      // Mirrors the path aliases declared in tsconfig.json. TypeScript
      // resolves those for type-checking; Vite needs its own alias map
      // to resolve the same specifiers at build time — the two must be
      // kept in sync if a new alias is ever added.
      alias: {
        "@": fileURLToPath(new URL("./src", import.meta.url)),
        "@components": fileURLToPath(new URL("./src/components", import.meta.url)),
        "@layouts": fileURLToPath(new URL("./src/layouts", import.meta.url)),
        "@data": fileURLToPath(new URL("./src/data", import.meta.url)),
        "@lib": fileURLToPath(new URL("./src/lib", import.meta.url)),
        "@styles": fileURLToPath(new URL("./src/styles", import.meta.url)),
        "@assets": fileURLToPath(new URL("./src/assets", import.meta.url)),
      },
    },
  },
  markdown: {
    shikiConfig: {
      themes: {
        light: "github-light",
        dark: "github-dark",
      },
      // Shiki's dual-theme output defaults to switching via
      // prefers-color-scheme, which would ignore ThemeToggle's
      // explicit .dark class. defaultColor: false disables that
      // built-in switch so global.css can drive it off the same
      // class-based mechanism every other token uses instead.
      defaultColor: false,
      wrap: true,
    },
  },
  // Image optimization uses Astro's built-in Sharp service (the
  // default — no config needed) for AVIF/WebP + responsive srcset
  // generation on every <Image /> use across the site.
  build: {
    format: "directory",
  },
});
