// VEON demo base: technical setup only. Visual design comes from design/concept.md of each client.
import { defineConfig } from "astro/config";

export default defineConfig({
  build: { inlineStylesheets: "always" }, // inline CSS: no root-absolute /_astro/ links, the demo is served from a sub-path
  compressHTML: true,
  devToolbar: { enabled: false },
});
