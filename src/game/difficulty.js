/*
 * shockScale  multiplies the effects of every shock.
 * shockGap    shortest and longest number of quarters between two shocks.
 * star        limits of a year that earns a Gold Star: average inflation from min
 *             up to, but not including, max, and the highest standard deviation.
 */
export const DIFFICULTIES = {
  easy: { shockScale: 0.6, shockGap: [5, 7], star: { min: 1.3, max: 2.2, maxStdDev: 0.85 } },
  medium: { shockScale: 1, shockGap: [3, 5], star: { min: 1.4, max: 2.05, maxStdDev: 0.65 } },
  hard: { shockScale: 1.2, shockGap: [2, 4], star: { min: 1.5, max: 2.0, maxStdDev: 0.6 } }
};

export const DEFAULT_DIFFICULTY = "medium";
