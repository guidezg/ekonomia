import euroMap from "../art/euro-map.svg?raw";
import { calendarQuarter } from "../game/calendar.js";
import { computeForecast } from "../game/economy.js";
import { activeShock, currentRecord, previousRecord } from "../game/game.js";
import { formatChange, formatPercent, t } from "../i18n/index.js";
import { drawChart } from "./chart.js";
import { SERIES_COLORS } from "./colors.js";
import { byId, setText } from "./dom.js";
import { icon } from "./icons.js";
import { shortQuarterLabel } from "./labels.js";
import { sound } from "./sound.js";

const SHOCK_BUTTONS = ["stock_crash", "stock_rally", "floods", "winter_weather", "oil_surge"];

const PILLS = ["rate", "inflation", "production", "moneyGrowth", "unemployment"];

/** @param {(shockId: string) => void} onForceShock Called when the player triggers a shock. */
export function initMapView(onForceShock) {
  byId("map-art").innerHTML = euroMap;

  byId("pills").innerHTML = PILLS.map((id) => `
    <div class="pill ${id}">
      <dt data-text="map.${id}"></dt>
      <dd><strong id="pill-${id}"></strong> <span id="delta-${id}"></span></dd>
    </div>
  `).join("");

  byId("shock-buttons").innerHTML = SHOCK_BUTTONS
    .map((id) => `<button type="button" class="button small" data-shock="${id}">${icon(id)}<span data-text="shockButtons.${id}"></span></button>`)
    .join("");
  byId("shock-buttons").addEventListener("click", (event) => {
    const button = event.target.closest("[data-shock]");
    if (button) onForceShock(button.dataset.shock);
  });

  byId("shock-close").addEventListener("click", () => {
    sound.playClick();
    hideShockNotice();
  });
}

export function renderMapView(game) {
  renderPills(game);
  renderChart(game);
  byId("map-stage").dataset.theme = activeShock(game)?.mapTheme ?? "normal";

  // Latvia and Lithuania adopted the euro while the player is in office.
  const { year } = calendarQuarter(game.currentQuarter);
  for (const country of document.querySelectorAll("#map-art [data-joins]")) {
    country.classList.toggle("outside", year < Number(country.dataset.joins));
  }
}

function renderPills(game) {
  const curr = { ...currentRecord(game), rate: game.candidateRate };
  const prev = { ...previousRecord(game), rate: previousRecord(game).keyRate };
  for (const id of PILLS) {
    const change = curr[id] - prev[id];
    setText(`pill-${id}`, formatPercent(curr[id]));
    setText(`delta-${id}`, formatChange(change));
  }
}

function renderChart(game) {
  const past = game.history.slice(-4);
  const curr = past.at(-1);
  const forecast = computeForecast(game.history, game.candidateRate);

  drawChart(byId("map-chart"), {
    columns: 7,
    nowColumn: 3,
    labels: [
      ...past.map((record, i) => ({ text: shortQuarterLabel(record.qIndex), column: i, strong: i === 3 })),
      { text: t("forecast"), column: 5 }
    ],
    range: [-2, 6],
    references: [{ value: 2, color: SERIES_COLORS.target }],
    series: [
      {
        color: SERIES_COLORS.production,
        values: [...past, ...forecast].map((record) => record.production),
        min: [curr.production, ...forecast.map((f) => f.prodMin)],
        max: [curr.production, ...forecast.map((f) => f.prodMax)]
      },
      {
        color: SERIES_COLORS.inflation,
        values: [...past, ...forecast].map((record) => record.inflation),
        min: [curr.inflation, ...forecast.map((f) => f.inflMin)],
        max: [curr.inflation, ...forecast.map((f) => f.inflMax)]
      },
      {
        color: SERIES_COLORS.rate,
        values: [...past.slice(0, 3).map((record) => record.keyRate), ...Array(4).fill(game.candidateRate)]
      }
    ]
  });
}

export function showShockNotice(shockId) {
  byId("shock-icon").innerHTML = icon(shockId);
  setText("shock-title", t(`shocks.${shockId}.title`));
  setText("shock-text", t(`shocks.${shockId}.text`));
  byId("shock-notice").hidden = false;
}

export function hideShockNotice() {
  byId("shock-notice").hidden = true;
}
