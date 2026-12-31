import { describe, expect, it } from "vitest";
import { TOTAL_QUARTERS } from "../../src/game/calendar.js";
import { DIFFICULTIES } from "../../src/game/difficulty.js";
import { advanceQuarter, createGame, lastRateDecision, replayGame } from "../../src/game/game.js";
import { cleanName } from "../../src/game/player-name.js";
import { createRandom } from "../../src/game/random.js";
import { evaluateInflationWindow } from "../../src/game/scoring.js";
import { generateShockSchedule } from "../../src/game/shocks.js";

const LEVELS = Object.entries(DIFFICULTIES);

function playToEnd(game, chooseRate = () => 2) {
  const outcomes = [];
  for (let i = 0; i < TOTAL_QUARTERS; i++) {
    game.candidateRate = chooseRate(i);
    outcomes.push(advanceQuarter(game));
  }
  return outcomes;
}

describe("a full term", () => {
  it("has eight reviews and ends once, after 32 quarters", () => {
    const game = createGame({ name: "Test" });
    const outcomes = playToEnd(game);
    expect(outcomes.filter((o) => o.review)).toHaveLength(8);
    expect(outcomes.filter((o) => o.result)).toHaveLength(1);
    expect(outcomes.at(-1).result).toBe(game.result);
    expect(game.history).toHaveLength(TOTAL_QUARTERS + 3);
    expect(game.moves).toHaveLength(TOTAL_QUARTERS);
  });

  it("does not change after it has ended", () => {
    const game = createGame({ name: "Test" });
    playToEnd(game);
    const before = structuredClone(game);
    advanceQuarter(game);
    expect(game).toEqual(before);
  });

  it("can be saved and resumed at any point", () => {
    const original = createGame({ name: "Test" });
    let resumed = structuredClone(original);
    for (let i = 0; i < TOTAL_QUARTERS; i++) {
      resumed = JSON.parse(JSON.stringify(resumed));
      advanceQuarter(original);
      advanceQuarter(resumed);
    }
    expect(resumed).toEqual(original);
  });

  it.each(LEVELS)("on %s can be replayed from its seed and decisions", (difficulty) => {
    for (let seed = 0; seed < 50; seed++) {
      const game = createGame({ name: "Test", difficulty, seed });
      for (let i = 0; i < TOTAL_QUARTERS; i++) {
        game.candidateRate = ((seed + i) % 20) / 4;
        advanceQuarter(game, i === 9 ? "floods" : null);
      }
      expect(replayGame({ difficulty, seed, moves: game.moves })).toEqual(game.result);
    }
  });
});

describe("shocks", () => {
  it.each(LEVELS)("on %s respect the gaps and never repeat back to back", (_name, { shockGap }) => {
    for (let seed = 0; seed < 200; seed++) {
      const entries = Object.entries(generateShockSchedule(TOTAL_QUARTERS, shockGap, createRandom(seed)));
      entries.forEach(([quarter, id], i) => {
        expect(Number(quarter)).toBeLessThan(TOTAL_QUARTERS);
        if (i === 0) return;
        const gap = quarter - entries[i - 1][0];
        expect(gap).toBeGreaterThanOrEqual(shockGap[0]);
        expect(gap).toBeLessThanOrEqual(shockGap[1]);
        expect(id).not.toBe(entries[i - 1][1]);
      });
    }
  });

  it("can be forced", () => {
    const game = createGame({ name: "Test" });
    expect(advanceQuarter(game, "floods").shock.id).toBe("floods");
    expect(game.activeShockId).toBe("floods");
  });
});

describe("difficulty", () => {
  it("makes stars harder to earn at every level", () => {
    const averageStars = LEVELS.map(([difficulty]) => {
      let stars = 0;
      for (let seed = 0; seed < 300; seed++) {
        const game = createGame({ name: "Test", difficulty, seed });
        playToEnd(game);
        stars += game.result.totalStars;
      }
      return stars / 300;
    });
    expect(averageStars[0]).toBeGreaterThan(averageStars[1]);
    expect(averageStars[1]).toBeGreaterThan(averageStars[2]);
    expect(averageStars[2]).toBeGreaterThan(0);
  });
});

describe("evaluateInflationWindow", () => {
  const rate = (...values) =>
    evaluateInflationWindow(values.map((inflation) => ({ inflation })), DIFFICULTIES.medium.star);

  it("awards a star for steady inflation just below 2%", () => {
    expect(rate(1.9, 1.88, 1.92, 1.9)).toMatchObject({ starEarned: true, verdict: "excellent" });
  });

  it("withholds it when inflation is too high, too low or too variable", () => {
    expect(rate(2.6, 2.5, 2.6, 2.5)).toMatchObject({ starEarned: false, verdict: "tooHigh" });
    expect(rate(0.9, 1, 0.9, 1)).toMatchObject({ starEarned: false, verdict: "tooLow" });
    expect(rate(-1, -1, 0, -1)).toMatchObject({ starEarned: false, verdict: "deflation" });
    expect(rate(0.7, 3, 0.7, 3)).toMatchObject({ starEarned: false, verdict: "unsteady" });
  });
});

describe("lastRateDecision", () => {
  it("compares the last two decisions", () => {
    const game = createGame({ name: "Test" });
    const decide = (rate) => {
      game.candidateRate = rate;
      advanceQuarter(game);
      return lastRateDecision(game);
    };
    expect(decide(2.5)).toEqual({ action: "raised", rate: 2.5 });
    expect(decide(2.5)).toEqual({ action: "held", rate: 2.5 });
    expect(decide(1)).toEqual({ action: "cut", rate: 1 });
  });
});

describe("cleanName", () => {
  it("accepts names in any script and removes surplus spaces", () => {
    expect(cleanName("  Zoë   B. ")).toBe("Zoë B.");
    expect(cleanName("Μαρία")).toBe("Μαρία");
  });

  it("rejects names that are too short, too long or contain invisible characters", () => {
    for (const name of ["Al", "   ", "x".repeat(21), "abc\u202Edef", "abc\u0000", null, 12345]) {
      expect(cleanName(name)).toBeNull();
    }
  });
});
