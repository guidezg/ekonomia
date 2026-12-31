// Address of the score server that all versions of the game share. See docs/scores.md.
// If it cannot be reached, the game keeps scores on the device and sends them later.
export const SCORES_URL = import.meta.env.VITE_SCORES_URL ?? "https://ekonomia-scores.ekonomia.workers.dev";
