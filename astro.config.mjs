import alpinejs from "@astrojs/alpinejs";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";
import { satteri, satteriHeadingIdsPlugin } from "@astrojs/markdown-satteri";
import { defineConfig } from "astro/config";
import { defaultLocale, locales } from "./src/i18n/locale";
import { headingAnchors } from "./src/plugins/heading-anchors";

export default defineConfig({
  site: "https://bastien.tanesie.fr",
  i18n: { locales: [...locales], defaultLocale },
  markdown: {
    shikiConfig: {
      themes: { light: "github-light", dark: "github-dark" },
      defaultColor: false,
    },
    processor: satteri({
      hastPlugins: [satteriHeadingIdsPlugin(), headingAnchors],
    }),
  },
  security: {
    csp: {
      algorithm: "SHA-256",
      directives: [
        "default-src 'self'",
        "img-src 'self' data:",
        "object-src 'none'",
        "base-uri 'self'",
        "form-action 'self'",
      ],
      styleDirective: {
        resources: [{ resource: "'unsafe-inline'", kind: "attribute" }],
      },
    },
  },
  integrations: [alpinejs({ entrypoint: "/src/alpine" }), sitemap()],
  vite: {
    plugins: [tailwindcss()],
    resolve: {
      // @astrojs/alpinejs imports "alpinejs" itself; this swaps in the CSP-safe build.
      alias: { alpinejs: "@alpinejs/csp" },
    },
  },
});
