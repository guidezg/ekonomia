import { TOTAL_YEARS } from "../game/calendar.js";
import { currentRecord } from "../game/game.js";
import { formatPercent, formatScore, t } from "../i18n/index.js";
import { quarterLabel } from "./labels.js";

export function buildShareText({ difficulty, result, starsEarned, ...game }) {
  const common = { difficulty: t(`difficulty.${difficulty}.name`), total: TOTAL_YEARS };
  if (!result) {
    return t("share.inProgress", {
      ...common,
      quarter: quarterLabel(game.currentQuarter),
      stars: starsEarned.filter(Boolean).length,
      inflation: formatPercent(currentRecord(game).inflation)
    });
  }
  return t("share.finished", {
    ...common,
    rank: t(`result.ranks.${result.rank}.title`),
    stars: result.totalStars,
    score: formatScore(result.score),
    inflation: formatPercent(result.avgInflation),
    variation: t(`variation.${result.variation}`)
  });
}
