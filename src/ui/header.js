import { START_YEAR, TOTAL_QUARTERS, TOTAL_YEARS } from "../game/calendar.js";
import { clamp } from "../game/economy.js";
import { currentRecord } from "../game/game.js";
import { formatPercent, t } from "../i18n/index.js";
import { byId, setText } from "./dom.js";
import { quarterLabel } from "./labels.js";

export function renderHeader(game) {
  setText("player-name", t("player", { difficulty: t(`difficulty.${game.difficulty}.name`), name: game.name }));
  setText("period", t("period", {
    quarter: quarterLabel(game.currentQuarter),
    current: game.currentQuarter,
    total: TOTAL_QUARTERS
  }));
  renderTimeline(game);
  renderStability(currentRecord(game).inflation);
}

function renderTimeline(game) {
  const years = Array.from({ length: TOTAL_YEARS }, (_, index) => {
    const quarters = [1, 2, 3, 4].map((q) => index * 4 + q);
    const isCurrentYear = quarters.includes(game.currentQuarter);
    const dots = quarters.map((quarter) => {
      const state = quarter < game.currentQuarter ? "passed" : quarter === game.currentQuarter ? "current" : "";
      return `<i class="${state}"></i>`;
    });
    const hasStar = game.starsEarned[index];
    return `
      <li class="${isCurrentYear ? "current-year" : ""}"${isCurrentYear ? ' aria-current="date"' : ""}>
        <svg class="star ${hasStar ? "earned" : ""}" viewBox="0 0 24 24" role="img" aria-label="${hasStar ? t("goldStar") : t("noStar")}">
          <polygon points="12,2 15,9 22,9.5 17,14.5 18.5,21.5 12,18 5.5,21.5 7,14.5 2,9.5 9,9" />
        </svg>
        <span>${START_YEAR + index}</span>
        <span class="quarters" aria-hidden="true">${dots.join("")}</span>
      </li>
    `;
  });
  byId("timeline").innerHTML = years.join("");
}

function describeStability(inflation) {
  if (inflation < 1.0) return { key: "deflation", level: "bad" };
  if (inflation < 1.4) return { key: "low", level: "warning" };
  if (inflation > 2.5) return { key: "high", level: "bad" };
  if (inflation > 2.05) return { key: "elevated", level: "warning" };
  return { key: "stable", level: "good" };
}

function renderStability(inflation) {
  const { key, level } = describeStability(inflation);
  byId("stability").dataset.level = level;
  setText("stability-label", t(`stability.${key}`));
  setText("stability-value", formatPercent(inflation));

  // Inflation of -1% to 5% maps to a needle angle of -75 to +75 degrees.
  const angle = -75 + ((clamp(inflation, -1, 5) + 1) / 6) * 150;
  byId("gauge-needle").style.transform = `rotate(${angle.toFixed(1)}deg)`;
}
