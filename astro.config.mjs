import { defineConfig, envField } from "astro/config";
import expressiveCode from "astro-expressive-code";
import { pluginLineNumbers } from "@expressive-code/plugin-line-numbers";
import tailwindcss from "@tailwindcss/vite";

import mdx from "@astrojs/mdx";
import sitemap from "@astrojs/sitemap";

// https://astro.build/config
export default defineConfig({
  site: "https://www.aroandriamaro.com",
  // Le blog est devenu la page d'accueil
  redirects: {
    "/blog": "/",
  },
  integrations: [expressiveCode({
    themes: ["dracula"],
    plugins: [pluginLineNumbers()],
    defaultProps: {
      showLineNumbers: false,
    },
    styleOverrides: {
      frames: {
        frameBoxShadowCssValue: "unset",
      },
    },
  }), mdx(), sitemap()],
  env: {
    schema: {
      GHOST_API_URL: envField.string({ context: "server", access: "secret", url: true }),
      GHOST_CONTENT_API_KEY: envField.string({ context: "server", access: "secret" }),
    },
  },
  vite: {
    plugins: [tailwindcss()],
  },
});