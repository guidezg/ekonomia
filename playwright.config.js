import { defineConfig } from "@playwright/test";

// Locally, PLAYWRIGHT_CHANNEL=msedge or chrome uses an installed browser instead of
// the one from "npx playwright install chromium".
export default defineConfig({
  testDir: "tests/e2e",
  fullyParallel: true,
  forbidOnly: Boolean(process.env.CI),
  reporter: process.env.CI ? "github" : "list",
  timeout: 45_000,
  use: {
    baseURL: "http://localhost:4173",
    locale: "en-US",
    serviceWorkers: "block",
    screenshot: "only-on-failure",
    contextOptions: { reducedMotion: "reduce" } // Moving elements cannot be clicked reliably
  },
  // WebKit is the engine of Safari and of every browser and app on iPhone and iPad.
  projects: [
    { name: "chromium", use: { browserName: "chromium", channel: process.env.PLAYWRIGHT_CHANNEL } },
    { name: "webkit", use: { browserName: "webkit" } },
    { name: "firefox", use: { browserName: "firefox" } }
  ],
  webServer: {
    command: "npm run build && npm run preview -- --port 4173 --strictPort",
    url: "http://localhost:4173",
    env: { VITE_SCORES_URL: "https://scores.test" }, // The tests answer for this server
    reuseExistingServer: !process.env.CI
  }
});
