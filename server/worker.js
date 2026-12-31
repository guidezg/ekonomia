/*
 * Score server of the shared Hall of Fame, a Cloudflare Worker with a D1 database.
 *
 *   GET  /scores?difficulty=medium&own=<id>  The best games, plus the player's own one.
 *   POST /scores                             Adds a finished game.
 *
 * Players send their decisions, not their score. The server replays the game with the
 * same rules as the app and calculates the score itself, so scores cannot be made up.
 */
import { TOTAL_QUARTERS } from "../src/game/calendar.js";
import { DIFFICULTIES } from "../src/game/difficulty.js";
import { snapRate } from "../src/game/economy.js";
import { RULES_VERSION, replayGame } from "../src/game/game.js";
import { cleanName } from "../src/game/player-name.js";
import { SHOCKS } from "../src/game/shocks.js";

const LIST_SIZE = 100;
const MAX_BODY_LENGTH = 4000;

const ID = /^[0-9a-f]{32}$/;

// The game runs on several origins: the website, the desktop app and the mobile apps.
const HEADERS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "Content-Type",
  "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
  "Access-Control-Max-Age": "86400",
  "Cache-Control": "no-store",
  "X-Content-Type-Options": "nosniff"
};

function reply(status, body = null) {
  return body === null
    ? new Response(null, { status, headers: HEADERS })
    : Response.json(body, { status, headers: HEADERS });
}

export default {
  async fetch(request, env) {
    if (request.method === "OPTIONS") return reply(204);
    const url = new URL(request.url);
    if (url.pathname !== "/scores") return reply(404, { error: "Not found" });
    if (request.method === "GET") return listScores(url.searchParams, env);
    if (request.method === "POST") return addScore(request, env);
    return reply(405, { error: "Method not allowed" });
  }
};

const COLUMNS = "id, name, stars, avg_inflation AS avgInflation, score, created_at";

async function listScores(params, env) {
  const difficulty = params.get("difficulty");
  if (!Object.hasOwn(DIFFICULTIES, difficulty)) return reply(400, { error: "Unknown difficulty" });

  const { results } = await env.DB
    .prepare(`SELECT ${COLUMNS} FROM scores WHERE difficulty = ? ORDER BY score DESC, stars DESC, created_at, id LIMIT ?`)
    .bind(difficulty, LIST_SIZE)
    .all();
  const scores = results.map((row, index) => ({ rank: index + 1, ...withoutDate(row) }));

  const ownId = params.get("own");
  if (ownId && !scores.some(({ id }) => id === ownId)) {
    const own = await findRanked(ownId, difficulty, env);
    if (own) scores.push(own);
  }
  return reply(200, { scores });
}

function withoutDate(row) {
  const { id, name, stars, avgInflation, score } = row;
  return { id, name, stars, avgInflation, score };
}

async function findRanked(id, difficulty, env) {
  const row = await env.DB
    .prepare(`SELECT ${COLUMNS} FROM scores WHERE id = ? AND difficulty = ?`)
    .bind(id, difficulty)
    .first();
  if (!row) return null;
  const { better } = await env.DB
    .prepare("SELECT COUNT(*) AS better FROM scores WHERE difficulty = ?1 AND (score > ?2 OR (score = ?2 AND (stars > ?3 OR (stars = ?3 AND (created_at < ?4 OR (created_at = ?4 AND id < ?5))))))")
    .bind(difficulty, row.score, row.stars, row.created_at, id)
    .first();
  return { rank: better + 1, ...withoutDate(row) };
}

async function addScore(request, env) {
  const { success } = await env.SUBMISSIONS.limit({ key: request.headers.get("CF-Connecting-IP") ?? "unknown" });
  if (!success) return reply(429, { error: "Too many games" });

  const body = await request.text();
  if (body.length > MAX_BODY_LENGTH) return reply(413, { error: "Too long" });
  const game = readGame(body);
  if (!game) return reply(400, { error: "Invalid game" });

  const { totalStars, avgInflation, score } = replayGame(game);
  // A repeated request, for example after a lost reply, changes nothing.
  await env.DB
    .prepare("INSERT INTO scores (id, name, difficulty, stars, avg_inflation, score, seed, moves) VALUES (?, ?, ?, ?, ?, ?, ?, ?) ON CONFLICT DO NOTHING")
    .bind(game.id, game.name, game.difficulty, totalStars, avgInflation, score, game.seed, JSON.stringify(game.moves))
    .run();
  return reply(200, { score });
}

/** Returns the game in the request, or null unless it is complete and follows the rules. */
function readGame(body) {
  let game;
  try {
    game = JSON.parse(body);
  } catch {
    return null;
  }
  const name = cleanName(game?.name);
  const isValid =
    name !== null &&
    game.rules === RULES_VERSION &&
    typeof game.id === "string" &&
    ID.test(game.id) &&
    typeof game.difficulty === "string" &&
    Object.hasOwn(DIFFICULTIES, game.difficulty) &&
    Number.isInteger(game.seed) &&
    game.seed >= 0 &&
    game.seed <= 0xffffffff &&
    Array.isArray(game.moves) &&
    game.moves.length === TOTAL_QUARTERS &&
    game.moves.every(isMove);
  return isValid ? { ...game, name } : null;
}

function isMove(move) {
  if (!Array.isArray(move) || move.length !== 2) return false;
  const [rate, shockId] = move;
  return typeof rate === "number" && snapRate(rate) === rate && (shockId === null || (typeof shockId === "string" && Object.hasOwn(SHOCKS, shockId)));
}
