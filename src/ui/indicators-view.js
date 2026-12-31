import { MODEL_PARAMS, computeForecast } from "../game/economy.js";
import { currentRecord } from "../game/game.js";
import { formatPercent, t } from "../i18n/index.js";
import { drawChart } from "./chart.js";
import { SERIES_COLORS } from "./colors.js";
import { byId, setText } from "./dom.js";
import { shortQuarterLabel } from "./labels.js";

export function renderIndicatorsView(game) {
  const curr = currentRecord(game);
  const past = game.history.slice(-4);
  const forecast = computeForecast(game.history, game.candidateRate);

  setText("indicator-money", formatPercent(curr.moneyGrowth));
  setText("indicator-inflation", formatPercent(curr.inflation));
  setText("indicator-production", formatPercent(curr.production));

  drawChart(byId("chart-money"), {
    columns: 4,
    nowColumn: 3,
    labels: past.map((record, i) => ({ text: shortQuarterLabel(record.qIndex), column: i, strong: i === 3 })),
    range: [0, 8],
    references: [{ value: MODEL_PARAMS.mStar, color: SERIES_COLORS.money }],
    series: [{ color: SERIES_COLORS.money, values: past.map((record) => record.moneyGrowth) }]
  });

  drawForecast("chart-inflation", forecast, {
    color: SERIES_COLORS.inflation,
    reference: { value: 2, color: SERIES_COLORS.target },
    now: curr.inflation,
    keys: ["inflation", "inflMin", "inflMax"]
  });

  drawForecast("chart-production", forecast, {
    color: SERIES_COLORS.production,
    reference: { value: MODEL_PARAMS.gStar, color: SERIES_COLORS.production },
    now: curr.production,
    keys: ["production", "prodMin", "prodMax"]
  });
}

function drawForecast(id, forecast, { color, reference, now, keys }) {
  const [values, min, max] = keys.map((key) => [now, ...forecast.map((f) => f[key])]);
  drawChart(byId(id), {
    columns: 4,
    nowColumn: 0,
    labels: [
      { text: t("now"), column: 0, strong: true },
      ...forecast.map((f, i) => ({ text: shortQuarterLabel(f.qNum), column: i + 1 }))
    ],
    range: [-2, 6],
    references: [reference],
    series: [{ color, values, min, max }]
  });
}
