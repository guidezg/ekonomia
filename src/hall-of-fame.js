// Client of the score server in server/. Finished games are stored on the device first
// and sent when there is a connection, so that no score is lost.
import { SCORES_URL } from "./config.js";
import { loadScores, settleScore } from "./game/storage.js";

const TIMEOUT_MS = 8000;

let sending = null;

async function request(path, options) {
  if (!SCORES_URL) throw new Error("There is no score server");
  return fetch(`${SCORES_URL}${path}`, { ...options, signal: AbortSignal.timeout(TIMEOUT_MS) });
}

/** Sends all finished games that the server has not received yet. */
export function sendPendingScores() {
  sending ??= sendAll().finally(() => {
    sending = null;
  });
  return sending;
}

async function sendAll() {
  for (const { isPending, id, name, difficulty, rules, seed, moves } of loadScores()) {
    if (!isPending) continue;
    try {
      const response = await request("/scores", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, name, difficulty, rules, seed, moves })
      });
      // Trying again only helps if the server is busy or broken, not if it refused the game.
      const isTemporary = response.status === 429 || response.status >= 500;
      if (isTemporary) return;
      settleScore(id);
    } catch {
      return; // No connection. The next attempt sends the rest.
    }
  }
}

const byRank = (a, b) => b.score - a.score || b.stars - a.stars;

/**
 * Returns the best games of all players, or those of this device if the server cannot
 * be reached.
 *
 * @param {string} difficulty
 * @returns {Promise<{isShared: boolean, entries: object[]}>} Entries have a rank and
 *   isOwn set for games played on this device. The player's best game is always included.
 */
export async function loadHallOfFame(difficulty) {
  await sendPendingScores();
  const own = loadScores().filter((entry) => entry.difficulty === difficulty).sort(byRank);
  const ownIds = new Set(own.map(({ id }) => id));
  const query = new URLSearchParams({ difficulty });
  const bestSent = own.find((entry) => !entry.isPending);
  if (bestSent) query.set("own", bestSent.id);

  try {
    const response = await request(`/scores?${query}`);
    if (!response.ok) throw new Error(`Status ${response.status}`);
    const { scores } = await response.json();
    return { isShared: true, entries: scores.map((entry) => ({ ...entry, isOwn: ownIds.has(entry.id) })) };
  } catch {
    return { isShared: false, entries: own.map((entry, index) => ({ ...entry, rank: index + 1, isOwn: true })) };
  }
}
