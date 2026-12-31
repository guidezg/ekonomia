import { expect, test } from "@playwright/test";
import { TOTAL_QUARTERS } from "../../src/game/calendar.js";
import { mockScoreServer, openMenuItem, openView, resumeGame } from "./helpers.js";

test.beforeEach(({ page }) => {
  page.on("pageerror", (error) => { throw error; });
});

test("a full game can be played, recorded and started again", async ({ page }) => {
  const received = await mockScoreServer(page);
  await page.goto("/");
  await page.getByRole("button", { name: "Play", exact: true }).click();

  const name = page.getByLabel("Your username");
  await name.fill("Al");
  await page.getByRole("button", { name: "Start" }).click();
  await expect(page.getByRole("alert")).toContainText("3 to 20 characters");
  await page.getByText("Hard", { exact: true }).click();
  await name.fill("<b>Eve</b>");
  await name.press("Enter");
  await expect(page.locator("#player-name")).toHaveText("Hard · President <b>Eve</b>");

  const confirm = page.locator("#confirm");
  const dialog = page.locator("#dialog");
  for (let quarter = 1; quarter <= TOTAL_QUARTERS; quarter++) {
    await expect(page.locator("#period")).toContainText(`${quarter} of 32`);
    await confirm.click();
    if (quarter % 4 === 0) {
      await expect(dialog).toContainText(`(year ${quarter / 4})`);
      // Escape must continue the game in the same way as the button.
      if (quarter % 8 === 0) await page.keyboard.press("Escape");
      else await page.getByRole("button", { name: "Continue" }).click();
    }
  }

  await expect(dialog).toContainText("Your term is over");
  await expect(dialog).toContainText("President <b>Eve</b>!");
  await expect.poll(() => received).toMatchObject([{ name: "<b>Eve</b>", difficulty: "hard" }]);
  expect(received[0].moves).toHaveLength(TOTAL_QUARTERS);

  await page.getByRole("button", { name: "Share" }).click();
  await expect(page.locator("#share-text")).toHaveValue(/Gold Stars: \d \/ 8/);
  await page.keyboard.press("Escape");
  await expect(dialog).toContainText("Your term is over");

  // OK shows the result again without recording it a second time.
  await page.keyboard.press("Escape");
  await confirm.click();
  await expect(dialog).toContainText("Your term is over");
  expect(received).toHaveLength(1);

  await page.getByRole("button", { name: "Play again" }).click();
  await expect(page.getByRole("button", { name: "Play", exact: true })).toBeVisible();
  await expect(page.locator("#continue")).toBeHidden();
});

test("the Hall of Fame shows the games of all players", async ({ page }) => {
  await mockScoreServer(page, [
    { rank: 1, id: "1", name: "<i>Zoe</i>", stars: 8, avgInflation: 1.9, score: 9800 },
    { rank: 2, id: "2", name: "Ben", stars: 3, avgInflation: 2.4, score: 4100 }
  ]);
  await resumeGame(page);
  await openMenuItem(page, "hallOfFame");
  await expect(page.locator("#scores tbody tr").first()).toContainText(/1\s+<i>Zoe<\/i>\s+Average inflation 1.90%\s+8 \/ 8\s+9,800/);
  await expect(page.locator("#scores .note")).toHaveCount(0);

  await page.route("**/scores*", (route) => route.abort());
  await page.getByRole("button", { name: "Hard" }).click();
  await expect(page.locator("#scores")).toContainText("can't be reached");
  await expect(page.getByRole("button", { name: "Hard" })).toHaveAttribute("aria-pressed", "true");
});

test("the language can be changed at any time and is remembered", async ({ page }) => {
  await resumeGame(page);
  await page.locator('[data-shock="floods"]').click();
  await openMenuItem(page, "language");
  await page.getByRole("button", { name: "Italiano" }).click();
  await expect(page.locator("#period")).toHaveText("T2 2011 · 2 di 32");
  await expect(page.locator("#shock-title")).toHaveText("Alluvioni");
  await expect(page.locator("#rate-input")).toHaveValue("2,00%");
  await expect(page.locator("html")).toHaveAttribute("lang", "it");
  await openView(page, "press");
  await expect(page.locator("#newspapers")).toContainText("Speciale: Alluvioni");

  await page.reload();
  await expect(page.locator("#continue")).toHaveText("Continua (T2 2011)");
  await page.locator("#language").click();
  await page.getByRole("button", { name: "English" }).click();
  await expect(page.locator("#continue")).toHaveText("Continue (2011 Q2)");
});

test.describe("on an Italian device", () => {
  test.use({ locale: "it-IT" });

  test("the game starts in Italian", async ({ page }) => {
    await page.goto("/");
    await expect(page.getByRole("button", { name: "Gioca", exact: true })).toBeVisible();
  });
});

test("Latvia joins the euro area on the map in 2014", async ({ page }) => {
  const latvia = page.locator('.map-land [data-joins="2014"]');
  await resumeGame(page);
  await expect(latvia).toHaveClass(/outside/);
  for (let quarter = 1; quarter <= 12; quarter++) {
    await page.locator("#confirm").click();
    if (quarter % 4 === 0) await page.keyboard.press("Escape");
  }
  await expect(page.locator("#period")).toContainText("2014 Q1");
  await expect(latvia).not.toHaveClass(/outside/);
});

test("the game continues after the app is closed", async ({ page }) => {
  await resumeGame(page);
  await page.locator("#rate-up").click();
  await page.locator("#confirm").click();
  await expect(page.locator("#period")).toHaveText("2011 Q2 · 2 of 32");
  const inflation = await page.locator("#stability-value").textContent();

  await page.reload();
  await page.getByRole("button", { name: "Continue (2011 Q2)" }).click();
  await expect(page.locator("#period")).toHaveText("2011 Q2 · 2 of 32");
  await expect(page.locator("#stability-value")).toHaveText(inflation);
  await expect(page.locator("#rate-input")).toHaveValue("2.25%");
});

test("the rate can be set with buttons, slider, keyboard and typing", async ({ page }) => {
  await resumeGame(page);
  const input = page.locator("#rate-input");
  const slider = page.locator("#rate-slider");

  await page.locator("#rate-up").click();
  await expect(input).toHaveValue("2.25%");
  await page.locator("#rate-down").click();
  await page.locator("#rate-down").click();
  await expect(input).toHaveValue("1.75%");
  await expect(page.locator("#pill-rate")).toHaveText("1.75%");

  await input.fill("2,6 %");
  await input.press("Enter");
  await expect(input).toHaveValue("2.50%");
  await input.fill("abc");
  await input.press("Enter");
  await expect(input).toHaveValue("2.50%");
  await input.fill("9");
  await input.press("Escape");
  await expect(input).toHaveValue("2.50%");

  await slider.press("ArrowRight");
  await expect(input).toHaveValue("2.75%");
  await slider.press("End");
  await page.locator("#rate-up").click();
  await expect(input).toHaveValue("20.00%");
  await slider.press("Home");
  await page.locator("#rate-down").click();
  await expect(input).toHaveValue("0.00%");

  const box = await slider.boundingBox();
  await page.mouse.click(box.x + box.width / 2, box.y + box.height / 2);
  await expect(input).toHaveValue("10.00%");
});

test("a triggered shock changes the map, the news and the badges", async ({ page }) => {
  await resumeGame(page);
  await openView(page, "press");
  await openView(page, "map");
  await page.locator('[data-shock="floods"]').click();
  await expect(page.locator("#shock-notice")).toContainText("Floods");
  await expect(page.locator("#map-stage")).toHaveAttribute("data-theme", "flood");
  await expect(page.locator('#tabs [data-view="press"]')).toHaveClass(/has-news/);

  await openView(page, "press");
  await expect(page.locator("#newspapers")).toContainText("Special Report: Floods");
  await expect(page.locator('#tabs [data-view="press"]')).not.toHaveClass(/has-news/);

  await page.locator("#confirm").click();
  await openView(page, "map");
  await expect(page.locator("#shock-notice")).toBeHidden();
  await expect(page.locator("#map-stage")).toHaveAttribute("data-theme", "normal");
});

test("advisors open from the table and the list", async ({ page }) => {
  await resumeGame(page);
  await openView(page, "team");
  await page.locator('.advisor-seat[data-advisor="money"]').click();
  await expect(page.locator("#dialog-title")).toHaveText("Prof. Hans Becker");
  await page.getByRole("button", { name: "Next" }).click();
  await expect(page.locator("#dialog-title")).toHaveText("Marc Laurent");
  await expect(page.getByRole("button", { name: "Next" })).toBeFocused();
  await page.getByRole("button", { name: "Done" }).click();
  await page.locator(".advisor").first().click();
  await expect(page.locator("#dialog-title")).toHaveText("Lukas Weber");
});

test("the glossary can be searched", async ({ page }) => {
  await resumeGame(page);
  await openView(page, "glossary");
  await page.locator("#glossary-search").fill("unemp");
  await expect(page.locator(".term").first()).toBeVisible();
  await page.locator(".term", { hasText: /^Unemployment$/ }).click();
  await expect(page.locator("#glossary-article h2")).toHaveText("Unemployment");
  await page.locator("#glossary-search").fill("zzz");
  await expect(page.locator("#glossary-terms")).toHaveText("No matching topics.");
});

test("the sound setting is remembered", async ({ page }) => {
  await resumeGame(page);
  await page.getByRole("button", { name: "Turn sound off" }).click();
  await page.reload();
  await expect(page.getByRole("button", { name: "Turn sound on" })).toBeVisible();
});

test.describe("offline", () => {
  test.use({ serviceWorkers: "allow" });

  test("the web version works without a connection after the first visit", async ({ page, context }) => {
    await page.goto("/");
    await page.evaluate(() => navigator.serviceWorker.ready);
    await context.setOffline(true);
    await page.reload();
    await page.getByRole("button", { name: "Play", exact: true }).click();
    await expect(page.getByLabel("Your username")).toBeVisible();
  });
});
