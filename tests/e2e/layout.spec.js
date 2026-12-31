import { expect, test } from "@playwright/test";
import { mockScoreServer, openMenuItem, openView, resumeGame } from "./helpers.js";

const MIN_TEXT_PX = 14;
const MIN_TARGET_PX = 40;

const VIEWPORTS = [
  // Phones, upright and sideways
  [320, 568], [360, 640], [375, 667], [390, 844], [430, 932],
  [568, 320], [667, 375], [740, 360], [844, 390], [932, 430],
  // Split screen, foldables and tablets
  [360, 480], [600, 960], [673, 841], [768, 1024], [834, 1194], [1024, 768],
  // Computers
  [1000, 600], [1280, 720], [1366, 650], [1440, 900], [1920, 1080], [3440, 1440], [3840, 2160]
];

// The longest texts and widest numbers that the game can show
function makeExtreme(game) {
  game.name = "Wilhelmina-Magdalena";
  game.difficulty = "medium";
  game.currentQuarter = 32;
  game.candidateRate = 20;
  game.activeShockId = "winter_weather";
  game.starsEarned.fill(true);
  const record = { keyRate: 20, inflation: -5.55, production: -7.55, moneyGrowth: 17.55, unemployment: 21.55 };
  while (game.history.length < 35) {
    game.history.push({ ...record, qIndex: game.history.length - 2 });
  }
  game.history[33].inflation = 17.95;
  game.history[33].production = 9.95;
}

/** Returns a description of every layout problem in the visible part of the page. */
function findProblems([minText, minTarget]) {
  const problems = [];
  const dialog = document.querySelector("dialog[open]");
  const root = dialog ?? document.querySelector(".screen:not([hidden])");
  const isArt = (element) => element.closest("#welcome-art, #map-art, #council-room, .portrait, .result-banner > svg");
  const name = (element) => `${element.tagName}#${element.id}.${element.getAttribute("class") ?? ""}`;

  // Part of a box that its scrolling or clipping ancestors leave visible
  const visiblePart = (element, rect) => {
    let { left, top, right, bottom } = rect;
    for (let node = element; node; node = node.parentElement) {
      if (getComputedStyle(node).overflow === "visible" || node.tagName === "svg") continue;
      const box = node.getBoundingClientRect();
      left = Math.max(left, box.left);
      top = Math.max(top, box.top);
      right = Math.min(right, box.right);
      bottom = Math.min(bottom, box.bottom);
    }
    return { left, top, right, bottom };
  };

  const texts = [];
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  while (walker.nextNode()) {
    const node = walker.currentNode;
    const element = node.parentElement;
    const text = node.textContent.trim();
    if (!text || !element.checkVisibility() || isArt(element)) continue;

    const size = parseFloat(getComputedStyle(element).fontSize) * (element.getScreenCTM?.().a ?? 1);
    if (size < minText - 0.01) problems.push(`small text (${size.toFixed(1)}px): ${text}`);

    const range = document.createRange();
    range.selectNodeContents(node);
    for (const rect of range.getClientRects()) {
      const visible = visiblePart(element, rect);
      const isShortened = getComputedStyle(element).textOverflow === "ellipsis";
      if (!isShortened && (visible.left > rect.left + 1 || visible.right < rect.right - 1)) {
        problems.push(`cut off sideways: ${text}`);
      }
      if (rect.left < -1 || rect.right > innerWidth + 1) problems.push(`outside the window: ${text}`);
      if (visible.bottom - visible.top > 2 && visible.right - visible.left > 2) texts.push({ text, element, ...visible });
    }
  }

  texts.forEach((a, i) => {
    for (const b of texts.slice(i + 1)) {
      if (a.element === b.element) continue;
      const overlapX = Math.min(a.right, b.right) - Math.max(a.left, b.left);
      const overlapY = Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top);
      // Line boxes are taller than their letters, so neighboring lines may touch.
      const allowed = 0.3 * Math.min(a.bottom - a.top, b.bottom - b.top);
      const isPopup = a.element.closest("#shock-notice") !== b.element.closest("#shock-notice");
      const isSameLine = overlapY > 0.7 * Math.min(a.bottom - a.top, b.bottom - b.top);
      const sharesParent = a.element.parentElement === b.element.parentElement || a.element.contains(b.element) || b.element.contains(a.element);
      if (isSameLine && !sharesParent && !isPopup && overlapX > -3) problems.push(`touching: ${a.text} / ${b.text}`);
      if (overlapX > 1 && overlapY > allowed && !isPopup) problems.push(`overlap: ${a.text} / ${b.text}`);
    }
  });

  for (const element of [root, ...root.querySelectorAll("main, #dialog-body, #tabs, header, section, .card, input")]) {
    if (element.checkVisibility() && element.scrollWidth > element.clientWidth + 1) {
      problems.push(`content wider than its box: ${name(element)}`);
    }
  }
  if (document.documentElement.scrollWidth > innerWidth) problems.push("the page scrolls sideways");

  for (const button of root.querySelectorAll("button, a.button, input")) {
    if (!button.checkVisibility()) continue;
    const target = button.type === "radio" ? button.closest("label") : button;
    const { width, height } = target.getBoundingClientRect();
    if (button.type !== "range" && Math.min(width, height) < minTarget - 0.5) {
      problems.push(`small target (${width.toFixed()}x${height.toFixed()}): ${name(button)}`);
    }
  }

  const main = document.querySelector("#main");
  if (main.checkVisibility() && main.clientHeight < 0.25 * innerHeight) {
    problems.push(`the main area is only ${main.clientHeight}px high`);
  }
  return [...new Set(problems)];
}

const SCORES = Array.from({ length: 30 }, (_, index) => ({
  rank: index + 71, id: String(index), name: index % 2 ? "WWWWWWWWWWWWWWWWWWWW" : "Alex", stars: 8, avgInflation: -5.55, score: 10000
}));

const CASES = ["en-US", "it-IT"].flatMap((locale) => VIEWPORTS.map(([width, height]) => ({ locale, width, height })));

for (const { locale, width, height } of CASES) {
  test.describe(() => {
    test.use({ locale });

    test(`layout at ${width}x${height} (${locale})`, async ({ page }) => {
      await page.setViewportSize({ width, height });
      await mockScoreServer(page, SCORES);

      const check = async (step) => {
        // Charts adapt to a change of size just before the next frame.
      await page.evaluate(() => document.fonts.ready.then(() =>
        new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(done)))
      ));
        const problems = await page.evaluate(findProblems, [MIN_TEXT_PX, MIN_TARGET_PX]);
        expect.soft(problems, step).toEqual([]);
        if (process.env.SCREENSHOTS) {
          await page.screenshot({ path: `${process.env.SCREENSHOTS}/${width}x${height}-${locale.slice(0, 2)}-${step}.png`, scale: "css" });
        }
      };
      const closeDialog = () => page.keyboard.press("Escape");
      // Scrolls the main area and checks what comes into view.
      const checkBottom = async (step) => {
        const canScroll = await page.locator("#main").evaluate((main) => {
          main.scrollTop = main.scrollHeight;
          return main.scrollTop > 0;
        });
        if (canScroll) await check(`${step}-bottom`);
      };

      await page.goto("/");
      await check("welcome");
      await page.locator("#language").click();
      await check("language");
      await closeDialog();
      await page.locator("#enter").click();
      await check("registration");
      await page.locator("#dialog-footer .primary").click();
      await check("registration-error");
      await closeDialog();

      await resumeGame(page, makeExtreme);
      await check("map");
      await checkBottom("map");
      await page.locator("#shock-close").click();
      await check("map-clear");
      for (const view of ["indicators", "team", "press", "glossary"]) {
        await openView(page, view);
        await check(view);
        await checkBottom(view);
      }

      await openView(page, "glossary");
      await page.locator(".term").nth(8).click();
      await check("glossary-term");
      if (await page.locator("#dialog").isVisible()) await closeDialog();

      await openView(page, "team");
      await page.locator(".advisor").nth(3).click();
      await check("advisor");
      await closeDialog();

      await openView(page, "press");
      await page.locator(".paper").first().click();
      await check("newspaper");
      await closeDialog();

      await page.locator("#menu").click();
      await check("menu");
      await closeDialog();
      for (const item of ["hallOfFame", "share", "help", "language", "about", "newGame"]) {
        await openMenuItem(page, item);
        if (item === "hallOfFame") await expect(page.locator("#scores table")).toBeVisible();
        await check(item);
        await closeDialog();
      }

      await page.locator("#confirm").click();
      await check("review");
      await page.locator("#dialog-footer .primary").click();
      await check("result");
    });
  });
}
