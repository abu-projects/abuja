import { defineConfig } from "vite";
import { fileURLToPath } from "node:url";
import { seoSite } from "./src/seo/vite.mjs";

export default defineConfig({
  base: "/",
  plugins: [seoSite()],
  build: {
    outDir: "dist-local",
    rollupOptions: {
      input: {
        de: fileURLToPath(new URL("./index.html", import.meta.url)),
        en: fileURLToPath(new URL("./en.html", import.meta.url)),
        seoPage: fileURLToPath(new URL("./seo-page.html", import.meta.url)),
      },
    },
  },
});
