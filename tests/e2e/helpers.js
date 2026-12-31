import { createGame } from "../../src/game/game.js";

/** Opens the game with a saved state, so that the test starts on the board. */
export async function resumeGame(page, change = () => {}) {
  const game = createGame({ name: "Alex" });
  game.shockSchedule = {};
  change(game);
  await page.addInitScript((saved) => {
    if (!sessionStorage.getItem("prepared")) {
      sessionStorage.setItem("prepared", "yes");
      localStorage.setItem("ekonomia_saved_game_v1", saved);
    }
  }, JSON.stringify(game));
  await page.goto("/");
  await page.locator("#continue").click();
}

export function openView(page, name) {
  return page.locator(`#tabs [data-view="${name}"]`).click();
}

export async function openMenuItem(page, item) {
  await page.locator("#menu").click();
  await page.locator(`.menu [data-item="${item}"]`).click();
}

/** Answers for the score server. Returns the list of games that it receives. */
export async function mockScoreServer(page, scores = []) {
  const received = [];
  await page.route("**/scores*", async (route) => {
    const request = route.request();
    if (request.method() === "POST") received.push(request.postDataJSON());
    await route.fulfill({ json: { scores }, headers: { "Access-Control-Allow-Origin": "*", "Access-Control-Allow-Headers": "*" } });
  });
  return received;
}
