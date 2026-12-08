import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  base: process.env.GITHUB_PAGES_BASE_PATH || "/",
  ssr: {
    // CommonJS packages that need bundling for the build-time prerender.
    noExternal: ["react-fast-marquee"],
  },
  build: {
    outDir: "dist",
    assetsDir: "",
    sourcemap: false,
  },
});
