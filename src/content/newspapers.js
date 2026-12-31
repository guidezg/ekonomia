import { activeShock, currentRecord, lastRateDecision } from "../game/game.js";
import { formatPercent, t } from "../i18n/index.js";

// Without a shock, the front page depends on the state of the economy.
const NEWSPAPERS = [
  { id: "gazette", assess: ({ inflation }) => (inflation > 2 ? "high" : "ok") },
  { id: "herald", assess: ({ production }) => (production > 2.5 ? "high" : "ok") },
  { id: "ledger", assess: ({ inflation }) => (inflation < 1.6 ? "low" : "ok") }
];

/** Returns the texts of today's newspapers. */
export function writeNewspapers(game) {
  const record = currentRecord(game);
  const shock = activeShock(game);
  const { action, rate } = lastRateDecision(game);
  const values = {
    decision: t(`rateDecision.${action}`, { rate: formatPercent(rate) }),
    unemployment: formatPercent(record.unemployment),
    inflation: formatPercent(record.inflation)
  };
  const shockValues = shock && {
    shock: t(`shocks.${shock.id}.title`),
    headline: t(`shocks.${shock.id}.headline`)
  };

  return NEWSPAPERS.map(({ id, assess }) => ({
    name: t(`newspapers.${id}.name`),
    headline: shock ? t(`newspapers.${id}.shock`, shockValues) : t(`newspapers.${id}.${assess(record)}`),
    subhead: t(`newspapers.${id}.subhead`, values),
    paragraphs: [
      // The gazette reports the shock itself instead of a calm day on the markets.
      shock && id === "gazette" ? t(`shocks.${shock.id}.text`) : t(`newspapers.${id}.body`),
      t(`newspapers.${id}.body2`),
      t("press.lag", { rate: formatPercent(record.keyRate) })
    ]
  }));
}
