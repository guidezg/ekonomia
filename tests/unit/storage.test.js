import { beforeEach, describe, expect, it, vi } from "vitest";
import { TOTAL_QUARTERS } from "../../src/game/calendar.js";
import { advanceQuarter, createGame } from "../../src/game/game.js";
import { loadSavedGame, loadScores, recordScore, saveGame } from "../../src/game/storage.js";

vi.mock("../../src/config.js", () => ({ SCORES_URL: "https://scores.test" }));
const { loadHallOfFame, sendPendingScores } = await import("../../src/hall-of-fame.js");

function finishedGame(name) {
  const game = createGame({ name });
  for (let i = 0; i < TOTAL_QUARTERS; i++) advanceQuarter(game);
  return game;
}

const stubServer = (respond) => {
  const fetch = vi.fn(respond);
  vi.stubGlobal("fetch", fetch);
  return fetch;
};
const offline = () => Promise.reject(new TypeError("Failed to fetch"));

beforeEach(() => {
  const items = new Map();
  vi.stubGlobal("localStorage", {
    getItem: (key) => items.get(key) ?? null,
    setItem: (key, value) => items.set(key, value),
    removeItem: (key) => items.delete(key)
  });
});

describe("saved games", () => {
  it("are restored as they were", () => {
    const game = createGame({ name: "Test", difficulty: "hard" });
    advanceQuarter(game);
    saveGame(game);
    expect(loadSavedGame()).toEqual(game);
  });

  it("are ignored when missing, corrupt, finished or from other rules", () => {
    expect(loadSavedGame()).toBeNull();
    localStorage.setItem("ekonomia_saved_game_v1", "{oops");
    expect(loadSavedGame()).toBeNull();
    saveGame(finishedGame("Test"));
    expect(loadSavedGame()).toBeNull();
    saveGame({ ...createGame({ name: "Test" }), rules: 0 });
    expect(loadSavedGame()).toBeNull();
  });
});

describe("finished games", () => {
  it("wait on the device until there is a connection and are then sent once", async () => {
    stubServer(offline);
    recordScore(finishedGame("First"));
    recordScore(finishedGame("Second"));
    await sendPendingScores();
    expect(loadScores().every((entry) => entry.isPending)).toBe(true);

    const fetch = stubServer(async () => Response.json({}));
    await Promise.all([sendPendingScores(), sendPendingScores()]);
    await sendPendingScores();
    expect(fetch.mock.calls.map(([, { body }]) => JSON.parse(body).name)).toEqual(["First", "Second"]);
    expect(loadScores().some((entry) => entry.isPending)).toBe(false);
  });

  it("are kept if the server is busy, but not sent again if it refuses them", async () => {
    recordScore(finishedGame("Test"));
    stubServer(async () => new Response(null, { status: 503 }));
    await sendPendingScores();
    expect(loadScores()[0].isPending).toBe(true);
    stubServer(async () => new Response(null, { status: 400 }));
    await sendPendingScores();
    expect(loadScores()[0].isPending).toBeUndefined();
  });

  it("are shown from the device if the shared Hall of Fame cannot be reached", async () => {
    stubServer(offline);
    recordScore(finishedGame("Test"));
    const { isShared, entries } = await loadHallOfFame("medium");
    expect(isShared).toBe(false);
    expect(entries).toMatchObject([{ rank: 1, name: "Test", isOwn: true }]);
    expect((await loadHallOfFame("hard")).entries).toEqual([]);
  });

  it("do not break the game when storage is blocked", () => {
    const blocked = () => { throw new Error("blocked"); };
    vi.stubGlobal("localStorage", { getItem: blocked, setItem: blocked });
    recordScore(finishedGame("Test"));
    expect(loadScores()).toEqual([]);
  });
});
