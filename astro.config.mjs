import { defineConfig } from "astro/config";
import mdx from "@astrojs/mdx";

export default defineConfig({
  site: "https://stanhatk.github.io",
  trailingSlash: "always",
  build: { format: "directory" },
  integrations: [mdx()],
  markdown: {
    shikiConfig: { themes: { light: "github-light-high-contrast", dark: "github-dark" }, wrap: false },
  },
});
