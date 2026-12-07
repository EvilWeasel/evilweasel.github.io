import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://evilweasel.github.io",
  build: { inlineStylesheets: "never" },
});
