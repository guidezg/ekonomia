// @vitest-environment node
import { readFileSync } from "node:fs";
import { DatabaseSync } from "node:sqlite";
import { beforeEach, describe, expect, it } from "vitest";
import worker from "../../server/worker.js";
import { TOTAL_QUARTERS } from "../../src/game/calendar.js";
import { snapRate } from "../../src/game/economy.js";
import { advanceQuarter, createGame, currentRecord } from "../../src/game/game.js";

const SCHEMA = readFileSync("server/migrations/0001_scores.sql", "utf8");

// The part of the D1 interface that the worker uses, on top of the SQLite of Node.js
function createDatabase() {
  const database = new DatabaseSync(":memory:");
  database.exec(SCHEMA);
  return {
    prepare: (sql) => ({
      bind: (...values) => ({
        all: async () => ({ results: database.prepare(sql).all(...values) }),
        first: async () => database.prepare(sql).get(...values) ?? null,
        run: async () => database.prepare(sql).run(...values)
      })
    })
  };
}

let env;
beforeEach(() => {
  env = { DB: createDatabase(), SUBMISSIONS: { limit: async () => ({ success: true }) } };
});

// Plays a decent game, or a hopeless one if a fixed rate is given.
function finishedGame(name, { rate, ...options } = {}) {
  const game = createGame({ name, ...options });
  for (let i = 0; i < TOTAL_QUARTERS; i++) {
    const { inflation, production } = currentRecord(game);
    game.candidateRate = rate ?? snapRate(1.5 * inflation + 0.15 + 0.5 * (production - 2.25));
    advanceQuarter(game);
  }
  return game;
}

const submission = ({ id, name, difficulty, rules, seed, moves }) => ({ id, name, difficulty, rules, seed, moves });
const post = (body) =>
  worker.fetch(new Request("https://scores.test/scores", { method: "POST", body: typeof body === "string" ? body : JSON.stringify(body) }), env);
const list = async (query) => (await worker.fetch(new Request(`https://scores.test/scores?${query}`), env)).json();

describe("the score server", () => {
  it("calculates the score itself and lists games by difficulty", async () => {
    const good = finishedGame("Ann");
    const bad = finishedGame("Bob", { rate: 20 });
    const hard = finishedGame("Cleo", { difficulty: "hard" });
    for (const game of [bad, good, hard]) {
      const response = await post({ ...submission(game), score: 999999, stars: 8 });
      expect(response.status).toBe(200);
      expect(await response.json()).toEqual({ score: game.result.score });
    }
    const { scores } = await list("difficulty=medium");
    expect(scores).toMatchObject([
      { rank: 1, id: good.id, name: "Ann", score: good.result.score, stars: good.result.totalStars, avgInflation: good.result.avgInflation },
      { rank: 2, id: bad.id }
    ]);
    expect((await list("difficulty=hard")).scores.map(({ name }) => name)).toEqual(["Cleo"]);
  });

  it("counts a game once, even under another name", async () => {
    const game = submission(finishedGame("Ann"));
    await post(game);
    expect((await post(game)).status).toBe(200);
    await post({ ...game, id: "f".repeat(32), name: "Thief" });
    expect((await list("difficulty=medium")).scores.map(({ name }) => name)).toEqual(["Ann"]);
  });

  it("adds the player's own game with its rank if it is not among the best", async () => {
    const own = finishedGame("Own", { seed: 1, rate: 20 });
    for (let seed = 2; seed < 122; seed++) await post(submission(finishedGame(`Player ${seed}`, { seed })));
    await post(submission(own)); // Last, because the earlier of two equal games ranks higher
    const { scores } = await list(`difficulty=medium&own=${own.id}`);
    expect(scores).toHaveLength(101);
    expect(scores.at(-1)).toMatchObject({ rank: 121, name: "Own" });
    expect((await list(`difficulty=hard&own=${own.id}`)).scores).toEqual([]);
  });

  it("refuses games that break the rules", async () => {
    const game = submission(finishedGame("Ann"));
    const withMove = (move) => ({ ...game, moves: [move, ...game.moves.slice(1)] });
    const invalid = [
      "", "null", "[]", "{oops",
      { ...game, name: "A" }, { ...game, name: undefined }, { ...game, id: "1" },
      { ...game, difficulty: "toString" }, { ...game, difficulty: ["easy"] }, { ...game, rules: 99 },
      { ...game, seed: -1 }, { ...game, seed: 1.5 }, { ...game, seed: "1" },
      { ...game, moves: game.moves.slice(1) }, { ...game, moves: "x" },
      withMove([2.1, null]), withMove([21, null]), withMove(["2", null]), withMove([2]), withMove([2, "toString"]), withMove(null)
    ];
    for (const body of invalid) expect((await post(body)).status, JSON.stringify(body)).toBe(400);
    expect((await post(`{"x":"${"x".repeat(5000)}"}`)).status).toBe(413);
    expect((await list("difficulty=medium")).scores).toEqual([]);
  });

  it("limits requests and answers all origins", async () => {
    env.SUBMISSIONS.limit = async () => ({ success: false });
    expect((await post(submission(finishedGame("Ann")))).status).toBe(429);
    const options = await worker.fetch(new Request("https://scores.test/scores", { method: "OPTIONS" }), env);
    expect(options.headers.get("Access-Control-Allow-Origin")).toBe("*");
    expect((await worker.fetch(new Request("https://scores.test/scores?difficulty=x"), env)).status).toBe(400);
    expect((await worker.fetch(new Request("https://scores.test/"), env)).status).toBe(404);
  });
});
