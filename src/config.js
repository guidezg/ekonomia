// Address of the score server that all versions of the game share. See docs/scores.md.
// Without an address the game keeps scores on the device and sends them once there is one.
export const SCORES_URL = import.meta.env.VITE_SCORES_URL ?? "";
