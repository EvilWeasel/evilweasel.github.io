import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://evilweasel.github.io",
  base: process.env.PORTFOLIO_PREVIEW === "1" ? "/portfolio-preview" : "/",
  build: { inlineStylesheets: "never" },
});
