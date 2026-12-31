import { writeNewspapers } from "../content/newspapers.js";
import { t } from "../i18n/index.js";
import { openDialog } from "./dialog.js";
import { byId } from "./dom.js";
import { quarterLabel } from "./labels.js";
import { sound } from "./sound.js";

/** @param {() => object} getGame */
export function initPressView(getGame) {
  byId("newspapers").addEventListener("click", (event) => {
    const paper = event.target.closest("[data-paper]");
    if (!paper) return;
    sound.playTabSwitch("press");
    const game = getGame();
    showNewspaper(writeNewspapers(game)[paper.dataset.paper], quarterLabel(game.currentQuarter));
  });
}

export function renderPressView(game) {
  const date = quarterLabel(game.currentQuarter);
  byId("newspapers").innerHTML = writeNewspapers(game).map(({ name, headline, subhead, paragraphs }, index) => `
    <li>
      <button type="button" class="paper" data-paper="${index}">
        <span class="paper-name">${name}</span>
        <span class="paper-date">${date}</span>
        <strong class="paper-headline">${headline}</strong>
        <em>${subhead}</em>
        <span class="paper-body">${paragraphs[0]}</span>
        <span class="paper-more">${t("press.more")}</span>
      </button>
    </li>
  `).join("");
}

function showNewspaper({ name, headline, subhead, paragraphs }, date) {
  openDialog({
    title: name,
    className: "wide newspaper",
    body: `
      <p class="paper-date">${date}</p>
      <h3 class="paper-headline">${headline}</h3>
      <p><em>${subhead}</em></p>
      <div class="paper-columns">${paragraphs.map((paragraph) => `<p>${paragraph}</p>`).join("")}</div>
    `,
    actions: [{ label: t("press.close"), primary: true }]
  });
}
