import { ADVISORS } from "../content/advisors.js";
import { currentRecord } from "../game/game.js";
import { formatPercent, t } from "../i18n/index.js";
import { drawCouncilRoom, drawPortrait } from "./advisor-art.js";
import { openDialog } from "./dialog.js";
import { byId } from "./dom.js";
import { sound } from "./sound.js";

/** @param {() => object} getGame */
export function initTeamView(getGame) {
  byId("council-room").innerHTML = drawCouncilRoom();
  byId("view-team").addEventListener("click", (event) => {
    const target = event.target.closest("[data-advisor]");
    if (!target) return;
    sound.playClick();
    showAdvisor(getGame(), ADVISORS.findIndex(({ id }) => id === target.dataset.advisor));
  });
}

export function renderTeamView(game) {
  const curr = currentRecord(game);
  const isCalm = Math.abs(curr.inflation - 1.9) < 0.35 && curr.production > 1.8;
  byId("view-team").classList.toggle("chief-asleep", isCalm);

  byId("advisor-list").innerHTML = ADVISORS.map(({ id, metric, assess }) => {
    const isUrgent = id === "inflation" && assess(curr[metric]) !== "ok";
    return `
      <li>
        <button type="button" class="advisor ${isUrgent ? "urgent" : ""}" data-advisor="${id}">
          ${drawPortrait(id)}
          <span class="advisor-text">
            <strong>${t(`advisors.${id}.name`)}</strong>
            <span>${t(`advisors.${id}.role`)}</span>
          </span>
          <span class="advisor-value">${formatPercent(curr[metric])}</span>
        </button>
      </li>
    `;
  }).join("");
}

function showAdvisor(game, index) {
  const { id, metric, assess } = ADVISORS[index];
  const value = currentRecord(game)[metric];
  const text = (key) => t(`advisors.${id}.${key}`, { value: formatPercent(value) });
  const mood = assess(value);
  const show = (offset) => () => showAdvisor(game, (index + offset + ADVISORS.length) % ADVISORS.length);

  openDialog({
    title: text("name"),
    className: "wide",
    body: `
      <div class="advice">
        <div class="advice-portrait">
          ${drawPortrait(id)}
          <p>${text("role")}</p>
          <p><strong>${text("metric")}: ${formatPercent(value)}</strong></p>
        </div>
        <div>
          <blockquote>
            <h3>${text(`${mood}.headline`)}</h3>
            <p>${text("body")}</p>
          </blockquote>
          <p class="note"><strong>${t("team.advice")}</strong> ${text(`${mood}.advice`)}</p>
        </div>
      </div>
    `,
    actions: [
      { label: t("team.previous"), keepOpen: true, onSelect: show(-1) },
      { label: t("team.next"), keepOpen: true, onSelect: show(1) },
      { label: t("team.done"), primary: true }
    ]
  });
}
