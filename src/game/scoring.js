import { round2 } from "./economy.js";

/**
 * Rates a period on its average inflation and standard deviation.
 *
 * @param {{inflation: number}[]} records
 * @param {{min: number, max: number, maxStdDev: number}} star Limits from DIFFICULTIES.
 * @returns {object} variation and verdict are keys of the texts in src/i18n.
 */
export function evaluateInflationWindow(records, star) {
  const vals = records.map((r) => r.inflation);
  const avg = vals.reduce((a, b) => a + b, 0) / vals.length;
  const variance = vals.reduce((acc, v) => acc + (v - avg) * (v - avg), 0) / vals.length;
  const stdDev = Math.sqrt(variance);

  let variation = "veryLow";
  if (stdDev >= 0.95) variation = "high";
  else if (stdDev >= 0.60) variation = "moderate";
  else if (stdDev >= 0.30) variation = "low";

  const starEarned = avg >= star.min && avg < star.max && stdDev < star.maxStdDev;

  let verdict = "unsteady";
  if (starEarned) verdict = avg >= 1.65 && avg <= 2.00 && stdDev < 0.35 ? "excellent" : "good";
  else if (avg < 0) verdict = "deflation";
  else if (avg < star.min) verdict = "tooLow";
  else if (avg >= star.max) verdict = "tooHigh";

  return { avgInflation: round2(avg), stdDev: round2(stdDev), variation, starEarned, verdict };
}

export function evaluateMandate(playedRecords, starsEarned, star) {
  const eval8 = evaluateInflationWindow(playedRecords, star);
  const totalStars = starsEarned.filter(Boolean).length;

  const avgProd = round2(
    playedRecords.reduce((acc, r) => acc + r.production, 0) / playedRecords.length
  );
  const endUnemp = playedRecords[playedRecords.length - 1].unemployment;

  // The score ranges from 600 to 10,000. Stars set the ceiling; distance from
  // target, volatility and high unemployment reduce it.
  const starPoints = totalStars * 900;
  const distPenalty = Math.abs(eval8.avgInflation - 1.88) * 950;
  const volPenalty = eval8.stdDev * 850;
  const unempPenalty = Math.max(0, endUnemp - 7.5) * 180;
  const rawScore = Math.round(7200 + 2800 - distPenalty - volPenalty - unempPenalty);
  const score = Math.max(600, Math.min(10000, Math.min(starPoints + 2800, rawScore)));

  let rank = "apprentice";
  if (totalStars >= 7) rank = "grandMaster";
  else if (totalStars >= 5) rank = "steadyHand";
  else if (totalStars >= 3) rank = "prudent";

  return {
    totalStars,
    avgInflation: eval8.avgInflation,
    variation: eval8.variation,
    avgProduction: avgProd,
    endUnemployment: endUnemp,
    score,
    rank
  };
}
