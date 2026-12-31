import { TOTAL_YEARS } from "../game/calendar.js";
import { DEFAULT_DIFFICULTY, DIFFICULTIES } from "../game/difficulty.js";
import { loadHallOfFame } from "../hall-of-fame.js";
import { formatPercent, formatScore, t } from "../i18n/index.js";
import { openDialog } from "./dialog.js";
import { byId, escapeHtml } from "./dom.js";
import { sound } from "./sound.js";

let latestRequest = 0;

/** @param {{difficulty?: string, onClose?: () => void}} [options] */
export function showHallOfFame({ difficulty = DEFAULT_DIFFICULTY, onClose } = {}) {
  openDialog({
    title: t("hallOfFame.title"),
    onClose,
    body: `
      <div class="segments" role="group" aria-label="${t("registration.difficulty")}">
        ${Object.keys(DIFFICULTIES).map((id) => `<button type="button" data-difficulty="${id}">${t(`difficulty.${id}.name`)}</button>`).join("")}
      </div>
      <div id="scores" aria-live="polite"></div>
    `,
    actions: [{ label: t("close"), primary: true }]
  });
  byId("dialog-body").querySelector(".segments").addEventListener("click", (event) => {
    const button = event.target.closest("button");
    if (!button) return;
    sound.playClick();
    showScores(button.dataset.difficulty);
  });
  showScores(difficulty);
}

async function showScores(difficulty) {
  for (const button of document.querySelectorAll(".segments button")) {
    button.setAttribute("aria-pressed", button.dataset.difficulty === difficulty);
  }
  const container = byId("scores");
  container.innerHTML = `<p>${t("hallOfFame.loading")}</p>`;

  latestRequest += 1;
  const thisRequest = latestRequest;
  const hallOfFame = await loadHallOfFame(difficulty);
  // The player may have picked another difficulty or closed the dialog in the meantime.
  if (thisRequest === latestRequest) container.innerHTML = buildScores(hallOfFame);
}

function buildScores({ isShared, entries }) {
  const notice = isShared ? "" : `<p class="note">${t("hallOfFame.offline")}</p>`;
  if (entries.length === 0) return `${notice}<p>${t("hallOfFame.empty")}</p>`;
  const rows = entries.map(({ rank, name, isOwn, avgInflation, stars, score }) => `
    <tr class="${isOwn ? "own-score" : ""}">
      <td>${Number(rank)}</td>
      <td>
        ${escapeHtml(name)}${isOwn ? ` ${t("hallOfFame.you")}` : ""}
        <small>${t("hallOfFame.average", { value: formatPercent(Number(avgInflation)) })}</small>
      </td>
      <td>${Number(stars)} / ${TOTAL_YEARS}</td>
      <td>${formatScore(Number(score))}</td>
    </tr>
  `);
  const headings = ["rank", "player", "stars", "score"].map((key) => `<th>${t(`hallOfFame.${key}`)}</th>`);
  return `
    ${notice}
    <table>
      <thead><tr>${headings.join("")}</tr></thead>
      <tbody>${rows.join("")}</tbody>
    </table>
  `;
}
