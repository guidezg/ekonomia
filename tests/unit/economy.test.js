import { describe, expect, it } from "vitest";
import { computeForecast, snapRate, stepMacroQuarter } from "../../src/game/economy.js";
import { advanceQuarter, createGame, currentRecord } from "../../src/game/game.js";
import { SHOCKS } from "../../src/game/shocks.js";

const EQUILIBRIUM = { pi_t: 2, pi_prev: 2, g_t: 2.25, m_t: 4.5, m_prev: 4.5, u_t: 7.5, rate_prev: 3 };

describe("snapRate", () => {
  it("rounds to steps of 0.25 and stays between 0 and 20", () => {
    expect(snapRate(2.6)).toBe(2.5);
    expect(snapRate(-1)).toBe(0);
    expect(snapRate(99)).toBe(20);
  });
});

describe("stepMacroQuarter", () => {
  it("cools production at once and inflation a quarter later when the rate rises", () => {
    const steady = stepMacroQuarter(EQUILIBRIUM, 3, null);
    const tight = stepMacroQuarter(EQUILIBRIUM, 6, null);
    expect(tight.production).toBeLessThan(steady.production);
    expect(tight.inflation).toBe(steady.inflation);

    const afterHike = stepMacroQuarter({ ...EQUILIBRIUM, rate_prev: 6 }, 3, null);
    expect(afterHike.inflation).toBeLessThan(steady.inflation);
  });

  it("adds the effects of a shock", () => {
    const calm = stepMacroQuarter(EQUILIBRIUM, 3, null);
    const oil = stepMacroQuarter(EQUILIBRIUM, 3, SHOCKS.oil_surge);
    expect(oil.inflation - calm.inflation).toBeCloseTo(SHOCKS.oil_surge.epsPi);
    expect(oil.production - calm.production).toBeCloseTo(SHOCKS.oil_surge.epsG);

    const mildOil = stepMacroQuarter(EQUILIBRIUM, 3, SHOCKS.oil_surge, 0.6);
    expect(mildOil.inflation - calm.inflation).toBeCloseTo(0.6 * SHOCKS.oil_surge.epsPi);
  });
});

describe("computeForecast", () => {
  it("matches what happens when the rate is held and no shock strikes", () => {
    const game = createGame({ name: "Test" });
    game.shockSchedule = {};
    game.candidateRate = 3.5;
    const forecast = computeForecast(game.history, game.candidateRate);
    for (const expected of forecast) {
      advanceQuarter(game);
      expect(currentRecord(game).inflation).toBe(expected.inflation);
      expect(currentRecord(game).production).toBe(expected.production);
    }
  });
});
