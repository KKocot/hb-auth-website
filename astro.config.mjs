import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  output: "static",
  vite: {
    plugins: [tailwindcss()],
    build: {
      // Keeps -webkit-backdrop-filter in minified CSS for Safari below 18
      cssTarget: [
        "chrome111",
        "edge111",
        "firefox114",
        "safari16.4",
        "ios16.4",
      ],
    },
  },
});
