import { START_YEAR, TOTAL_QUARTERS, TOTAL_YEARS } from "./calendar.js";
import { DEFAULT_DIFFICULTY, DIFFICULTIES } from "./difficulty.js";
import { round2, stepMacroQuarter } from "./economy.js";
import { createRandom, randomId, randomSeed } from "./random.js";
import { evaluateInflationWindow, evaluateMandate } from "./scoring.js";
import { SHOCKS, generateShockSchedule } from "./shocks.js";

// Increase this number whenever a change to the rules makes the same decisions lead to
// another score. The score server only accepts games played with its own rules.
export const RULES_VERSION = 1;

// Quarters before the mandate starts, followed by quarter 1. The model needs two
// quarters and the charts show four.
const OPENING_HISTORY = [
  { qIndex: -2, keyRate: 1.75, inflation: 1.82, production: 2.40, moneyGrowth: 3.10, unemployment: 7.35 },
  { qIndex: -1, keyRate: 1.75, inflation: 1.89, production: 2.58, moneyGrowth: 3.22, unemployment: 7.25 },
  { qIndex: 0, keyRate: 2.00, inflation: 1.93, production: 2.68, moneyGrowth: 3.30, unemployment: 7.19 },
  { qIndex: 1, keyRate: 2.00, inflation: 1.96, production: 2.75, moneyGrowth: 3.35, unemployment: 7.15 }
];

/**
 * Creates the state of a new game. It holds plain data only, so it can be saved as JSON.
 *
 * @param {object} options
 * @param {string} options.name Name of the player.
 * @param {string} [options.difficulty] Key of DIFFICULTIES.
 * @param {number} [options.seed] Decides which shocks strike and when.
 */
export function createGame({ name, difficulty = DEFAULT_DIFFICULTY, seed = randomSeed() }) {
  return {
    rules: RULES_VERSION,
    id: randomId(),
    name,
    difficulty,
    seed,
    moves: [],
    currentQuarter: 1,
    candidateRate: 2.00,
    activeShockId: null,
    shockSchedule: generateShockSchedule(TOTAL_QUARTERS, DIFFICULTIES[difficulty].shockGap, createRandom(seed)),
    starsEarned: Array(TOTAL_YEARS).fill(false),
    history: OPENING_HISTORY.map((record) => ({ ...record })),
    result: null
  };
}

/**
 * Plays a finished game again from its seed and decisions.
 *
 * @param {{difficulty: string, seed: number, moves: [number, ?string][]}} game
 * @returns {object} The final result, as in game.result.
 */
export function replayGame({ difficulty, seed, moves }) {
  const game = createGame({ name: "", difficulty, seed });
  for (const [rate, forcedShockId] of moves) {
    game.candidateRate = rate;
    advanceQuarter(game, forcedShockId);
  }
  return game.result;
}

export function currentRecord(game) {
  return game.history.at(-1);
}

export function previousRecord(game) {
  return game.history.at(-2);
}

export function activeShock(game) {
  return SHOCKS[game.activeShockId] ?? null;
}

/**
 * Applies the selected rate and simulates the next quarter.
 *
 * @param {object} game State from createGame(), updated in place.
 * @param {?string} [forcedShockId] Shock that replaces the scheduled one.
 * @returns {{shock: ?object, review: ?object, result: ?object}} The shock that struck,
 *   the review of a completed year and the final result, each null if there is none.
 */
export function advanceQuarter(game, forcedShockId = null) {
  if (game.result) {
    return { shock: null, review: null, result: game.result };
  }

  const curr = currentRecord(game);
  const prev = previousRecord(game);
  const completedQuarter = game.currentQuarter;
  const nextQuarter = completedQuarter + 1;
  const isLastQuarter = completedQuarter >= TOTAL_QUARTERS;
  const { shockScale, star } = DIFFICULTIES[game.difficulty];

  curr.keyRate = round2(game.candidateRate);
  game.moves.push([curr.keyRate, forcedShockId]);

  const shock = SHOCKS[forcedShockId ?? game.shockSchedule[nextQuarter]] ?? null;
  const { inflation, production, moneyGrowth, unemployment } = stepMacroQuarter(
    {
      pi_t: curr.inflation,
      pi_prev: prev.inflation,
      g_t: curr.production,
      m_t: curr.moneyGrowth,
      m_prev: prev.moneyGrowth,
      u_t: curr.unemployment,
      rate_prev: prev.keyRate
    },
    curr.keyRate,
    shock,
    shockScale
  );
  const outcome = { inflation, production, moneyGrowth, unemployment };

  const review = completedQuarter % 4 === 0 ? reviewYear(game, inflation) : null;

  if (isLastQuarter) {
    // There is no next quarter, so store the final outcome in the last record.
    Object.assign(curr, outcome);
    game.result = evaluateMandate(game.history.slice(-TOTAL_QUARTERS), game.starsEarned, star);
    return { shock: null, review, result: game.result };
  }

  game.currentQuarter = nextQuarter;
  game.activeShockId = shock?.id ?? null;
  game.history.push({
    qIndex: nextQuarter,
    keyRate: curr.keyRate,
    ...outcome
  });
  return { shock, review, result: null };
}

// Rate decisions show up a quarter later, so the review covers the year's Q2 to Q4
// plus the quarter being simulated.
function reviewYear(game, nextInflation) {
  const yearIndex = game.currentQuarter / 4 - 1;
  const review = evaluateInflationWindow([...game.history.slice(-3), { inflation: nextInflation }], DIFFICULTIES[game.difficulty].star);
  game.starsEarned[yearIndex] = review.starEarned;
  return { yearNumber: yearIndex + 1, calendarYear: START_YEAR + yearIndex, ...review };
}

/** Compares the last two rate decisions. */
export function lastRateDecision(game) {
  const [before, decided] = game.history.slice(-3);
  const change = Math.sign(decided.keyRate - before.keyRate);
  return { action: { 1: "raised", [-1]: "cut", 0: "held" }[change], rate: decided.keyRate };
}
