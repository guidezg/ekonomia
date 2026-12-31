import trophy from "../art/trophy.svg?raw";
import { TOTAL_YEARS } from "../game/calendar.js";
import { formatPercent, formatScore, t } from "../i18n/index.js";
import { openDialog } from "./dialog.js";
import { byId, escapeHtml } from "./dom.js";
import { showHallOfFame } from "./hall-of-fame-dialog.js";
import { showLanguages } from "./language-dialog.js";
import { buildShareText } from "./share-text.js";

const REPOSITORY = "https://github.com/guidezg/ekonomia";

function openInfo(title, paragraphs) {
  openDialog({
    title,
    body: paragraphs.map((text) => `<p>${text}</p>`).join(""),
    actions: [{ label: t("close"), primary: true }]
  });
}

export function showHelp() {
  openInfo(t("menu.help"), ["goal", "rate", "lags", "advice", "stars", "saving"].map((key) => t(`help.${key}`)));
}

function showAbout() {
  const link = `<a href="${REPOSITORY}" target="_blank" rel="noopener">GitHub</a>`;
  openInfo(t("menu.about"), [
    t("about.text"),
    t("about.license", { link }),
    `${t("about.fonts")} ${t("about.map")}`,
    t("about.version", { version: __APP_VERSION__ })
  ]);
}

export function showShare(game, onClose) {
  const text = buildShareText(game);
  const actions = [{ label: t("share.copy"), primary: true, keepOpen: true, onSelect: copyShareText }];
  if (navigator.share) {
    actions.unshift({
      label: t("share.share"),
      keepOpen: true,
      // Rejected when the player cancels, which needs no message.
      onSelect: () => navigator.share({ text }).catch(() => {})
    });
  }
  openDialog({
    title: t("share.title"),
    body: `<textarea id="share-text" rows="5" aria-label="${t("share.text")}" readonly>${escapeHtml(text)}</textarea>`,
    actions,
    onClose
  });
}

async function copyShareText(button) {
  const field = byId("share-text");
  try {
    await navigator.clipboard.writeText(field.value);
    button.textContent = t("share.copied");
  } catch {
    // Clipboard access can be blocked; select the text for a manual copy.
    field.select();
    button.textContent = t("share.manual");
  }
}

/** @param {{game: object, onNewGame: () => void}} options */
export function showMenu({ game, onNewGame }) {
  const items = {
    newGame: () => confirmNewGame(onNewGame),
    hallOfFame: () => showHallOfFame({ difficulty: game.difficulty }),
    share: () => showShare(game),
    help: showHelp,
    language: showLanguages,
    about: showAbout
  };
  openDialog({
    title: t("menu.title"),
    body: `
      <ul class="menu">
        ${Object.keys(items).map((id) => `<li><button type="button" class="button" data-item="${id}">${t(`menu.${id}`)}</button></li>`).join("")}
      </ul>
    `
  });
  byId("dialog-body").querySelectorAll("[data-item]").forEach((button) => {
    button.addEventListener("click", items[button.dataset.item]);
  });
}

function confirmNewGame(onConfirm) {
  openDialog({
    title: t("newGame.title"),
    body: `<p>${t("newGame.text")}</p>`,
    actions: [
      { label: t("cancel") },
      { label: t("newGame.confirm"), primary: true, onSelect: onConfirm }
    ]
  });
}

function buildStats(stats) {
  return `<dl class="stats">${stats.map(([label, value]) => `<div><dt>${label}</dt><dd>${value}</dd></div>`).join("")}</dl>`;
}

export function showYearReview(review, onClose) {
  const verdict = `review.verdicts.${review.verdict}`;
  openDialog({
    title: t("review.title", { year: review.calendarYear, number: review.yearNumber }),
    body: `
      <div class="result-banner">
        <svg class="star ${review.starEarned ? "earned" : ""}" viewBox="0 0 64 64" aria-hidden="true">
          <polygon points="32,4 40.5,21.5 60,24.3 45.8,38 49.2,57.5 32,48.3 14.8,57.5 18.2,38 4,24.3 23.5,21.5" />
        </svg>
        <h3>${t(`${verdict}.title`)}</h3>
        <p>${t(review.starEarned ? "review.starEarned" : "review.starMissed")}</p>
      </div>
      ${buildStats([
        [t("review.averageInflation"), formatPercent(review.avgInflation)],
        [t("review.variation"), t(`variation.${review.variation}`)]
      ])}
      <p>${t(`${verdict}.text`)}</p>
    `,
    actions: [{ label: t("continue"), primary: true }],
    onClose
  });
}

/** @param {{game: object, onNewGame: () => void}} options */
export function showFinalResult(options) {
  const { result, name, difficulty } = options.game;
  const reopen = () => showFinalResult(options);
  openDialog({
    title: t("result.title"),
    className: "wide",
    body: `
      <div class="final-result">
        <div class="result-banner">
          ${trophy}
          <h3>${t("result.stars", { stars: result.totalStars, total: TOTAL_YEARS })}</h3>
          <p>${t("result.score", { score: formatScore(result.score) })}</p>
        </div>
        <div>
          <p class="tag">${t(`result.ranks.${result.rank}.title`)}</p>
          <h3>${t("result.heading", { name: escapeHtml(name) })}</h3>
          <p>${t(`result.ranks.${result.rank}.text`)}</p>
        </div>
      </div>
      ${buildStats([
        [t("review.averageInflation"), formatPercent(result.avgInflation)],
        [t("review.variation"), t(`variation.${result.variation}`)],
        [t("result.averageProduction"), formatPercent(result.avgProduction)],
        [t("result.unemployment"), formatPercent(result.endUnemployment)]
      ])}
    `,
    actions: [
      { label: t("result.share"), onSelect: () => showShare(options.game, reopen) },
      { label: t("hallOfFame.title"), onSelect: () => showHallOfFame({ difficulty, onClose: reopen }) },
      { label: t("result.again"), primary: true, onSelect: options.onNewGame }
    ]
  });
}
