CREATE TABLE scores (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  difficulty TEXT NOT NULL,
  stars INTEGER NOT NULL,
  avg_inflation REAL NOT NULL,
  score INTEGER NOT NULL,
  seed INTEGER NOT NULL,
  moves TEXT NOT NULL,
  created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now'))
);

CREATE INDEX scores_by_rank ON scores (difficulty, score DESC, stars DESC, created_at);

-- Sending a copy of somebody's game must not count as a new one.
CREATE UNIQUE INDEX scores_unique_game ON scores (difficulty, seed, moves);
