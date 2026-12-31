# The server of the Hall of Fame

All versions of the game share one ranking. It is stored by a small server in the `server` folder, which runs on [Cloudflare Workers](https://workers.cloudflare.com) with a D1 database. The free plan is enough and needs no credit card.

The game sends the player's decisions, not a score. The server replays the game with the same code and calculates the score itself. It stores the username, difficulty, decisions, score and date, but no addresses or other personal data.

If the server cannot be reached, the game keeps finished games on the device and sends them later.

## Publishing changes

The server is online at `https://ekonomia-scores.ekonomia.workers.dev`. After a change to its code or to the rules of the game, publish it again:

```bash
npx wrangler login
npm run scores:deploy
```

## Setting it up

This is already done. You only need these steps for a server of your own, for example for a copy of the game.

1. Create a free account at [dash.cloudflare.com](https://dash.cloudflare.com/sign-up) and sign in from the project folder:
   ```bash
   npx wrangler login
   ```
2. Create the database. When asked, don't let Wrangler change the configuration.
   ```bash
   npx wrangler d1 create ekonomia-scores
   ```
   Copy the `database_id` that it prints into `wrangler.jsonc`, next to `database_name`:
   ```jsonc
   { "binding": "DB", "database_name": "ekonomia-scores", "database_id": "…", "migrations_dir": "server/migrations" }
   ```
3. Create the table and publish the server:
   ```bash
   npx wrangler d1 migrations apply ekonomia-scores --remote
   npm run scores:deploy
   ```
4. Copy the address that the last command prints, such as `https://ekonomia-scores.example.workers.dev`, into `src/config.js`:
   ```js
   export const SCORES_URL = import.meta.env.VITE_SCORES_URL ?? "https://ekonomia-scores.example.workers.dev";
   ```
5. Commit both files. New builds of all versions now use the shared Hall of Fame.

## Moderating

Usernames are public and are not checked for offensive words. To remove a game, find its ID and delete it:

```bash
npx wrangler d1 execute ekonomia-scores --remote --command "SELECT id, name, score FROM scores WHERE name = 'Example'"
npx wrangler d1 execute ekonomia-scores --remote --command "DELETE FROM scores WHERE id = '…'"
```

This cannot be undone.

## Changing the rules

The server only accepts games that were played with its own rules. If you change the economic model, the shocks, the difficulty levels or the scoring, increase `RULES_VERSION` in `src/game/game.js` and publish the server again together with the new version of the game. Saved and unsent games from the old version are then no longer accepted.

## Trying it on your computer

```bash
npx wrangler d1 migrations apply ekonomia-scores --local
npm run scores:dev
```

In a second terminal, start the game with the address of the local server:

```bash
VITE_SCORES_URL=http://localhost:8787 npm run dev
```
