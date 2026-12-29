import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  base: "/",
  plugins: [react()],
  build: {
    // keep the CRA output folder so docker/frontend.dockerfile is unchanged
    outDir: "build",
  },
  css: {
    preprocessorOptions: {
      scss: {
        // bootstrap 5.3 and our own stylesheets still use sass @import and legacy color functions
        quietDeps: true,
        silenceDeprecations: ["import", "global-builtin", "color-functions", "if-function"],
      },
    },
  },
  server: {
    port: 3000,
    proxy: {
      // match /api and /api/... only, not client routes such as /api-access
      "^/api(/|\\?|$)": "http://localhost:9000",
    },
  },
  test: {
    environment: "jsdom",
    globals: true,
    setupFiles: "src/setupTests.js",
  },
});
