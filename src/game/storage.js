import { TOTAL_QUARTERS } from "./calendar.js";
import { DIFFICULTIES } from "./difficulty.js";
import { RULES_VERSION } from "./game.js";

const SCORES_KEY = "ekonomia_scores_v1";
const SAVE_KEY = "ekonomia_saved_game_v1";
const MUTED_KEY = "ekonomia_muted_v1";
const LANGUAGE_KEY = "ekonomia_language_v1";

// Storage can be full, blocked or corrupt. The game must keep working without it.
function read(key) {
  try {
    return JSON.parse(localStorage.getItem(key));
  } catch {
    return null;
  }
}

function write(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Nothing useful can be done; the data is lost when the app closes.
  }
}

/**
 * Returns the finished games of this device, oldest first. Games that the score server
 * has not received yet have isPending set and include everything it needs.
 */
export function loadScores() {
  const stored = read(SCORES_KEY);
  return Array.isArray(stored) ? stored : [];
}

export function recordScore({ rules, id, name, difficulty, seed, moves, result }) {
  const { totalStars: stars, avgInflation, score } = result;
  const entry = { id, name, difficulty, stars, avgInflation, score, rules, seed, moves, isPending: true };
  write(SCORES_KEY, [...loadScores(), entry]);
}

/** Marks a game as received, or as refused, by the score server. */
export function settleScore(id) {
  write(SCORES_KEY, loadScores().map((entry) => {
    if (entry.id !== id) return entry;
    const { name, difficulty, stars, avgInflation, score } = entry;
    return { id, name, difficulty, stars, avgInflation, score };
  }));
}

export function saveGame(game) {
  write(SAVE_KEY, game);
}

export function clearSavedGame() {
  try {
    localStorage.removeItem(SAVE_KEY);
  } catch {
    // See write().
  }
}

// Returns the unfinished game, or null if there is none or it cannot be used.
export function loadSavedGame() {
  const game = read(SAVE_KEY);
  const isUsable =
    game?.rules === RULES_VERSION &&
    typeof game.name === "string" &&
    game.difficulty in DIFFICULTIES &&
    Number.isInteger(game.currentQuarter) &&
    game.currentQuarter >= 1 &&
    game.currentQuarter <= TOTAL_QUARTERS &&
    Number.isFinite(game.candidateRate) &&
    Array.isArray(game.moves) &&
    Array.isArray(game.starsEarned) &&
    Array.isArray(game.history) &&
    game.history.length === game.currentQuarter + 3 &&
    typeof game.shockSchedule === "object" &&
    !game.result;
  return isUsable ? game : null;
}

export function loadMuted() {
  return read(MUTED_KEY) === true;
}

export function saveMuted(muted) {
  write(MUTED_KEY, muted);
}

export function loadLanguage() {
  return read(LANGUAGE_KEY);
}

export function saveLanguage(code) {
  write(LANGUAGE_KEY, code);
}
