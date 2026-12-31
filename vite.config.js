import { defineConfig } from "vite";
import { VitePWA } from "vite-plugin-pwa";
import pkg from "./package.json" with { type: "json" };

export default defineConfig({
  // Relative paths let the same build run on any web address and inside the apps.
  base: "./",
  define: {
    __APP_VERSION__: JSON.stringify(pkg.version)
  },
  plugins: [
    VitePWA({
      registerType: "autoUpdate",
      injectRegister: false, // src/platform.js registers it, in browsers only
      workbox: {
        globPatterns: ["**/*.{html,js,css,svg,png,woff2}"]
      },
      manifest: {
        name: "€konomia – The Monetary Policy Game",
        short_name: "€konomia",
        description: "Set interest rates for the euro area and keep inflation just below 2% for eight years.",
        lang: "en",
        categories: ["games", "education"],
        display: "standalone",
        theme_color: "#143366",
        background_color: "#dce6e0",
        icons: [
          { src: "icons/icon-192.png", sizes: "192x192", type: "image/png" },
          { src: "icons/icon-512.png", sizes: "512x512", type: "image/png" },
          { src: "icons/maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" }
        ]
      }
    })
  ],
  test: {
    include: ["tests/unit/**/*.test.js"]
  }
});
