import en from "../i18n/en.js";
import { t } from "../i18n/index.js";
import { openDialog } from "./dialog.js";
import { byId } from "./dom.js";
import { sound } from "./sound.js";

const ARTICLE_IDS = Object.keys(en.glossary.articles);

let selectedId = ARTICLE_IDS[0];

export function initGlossaryView() {
  byId("glossary-search").addEventListener("input", renderGlossaryView);

  byId("glossary-terms").addEventListener("click", (event) => {
    const button = event.target.closest("[data-term]");
    if (!button) return;
    sound.playClick();
    selectedId = button.dataset.term;
    renderGlossaryView();

    // Narrow screens hide the article panel and show the article in a dialog.
    if (byId("glossary-article").offsetParent === null) showArticleDialog();
  });
}

const articleText = (id, part) => t(`glossary.articles.${id}.${part}`);

function articleBody(id) {
  return `
    <p class="tag">${articleText(id, "category")}</p>
    <p>${articleText(id, "text")}</p>
    <p class="note"><strong>${t("glossary.tip")}</strong> ${articleText(id, "tip")}</p>
  `;
}

function showArticleDialog() {
  openDialog({
    title: articleText(selectedId, "title"),
    body: articleBody(selectedId),
    actions: [{ label: t("close"), primary: true }]
  });
}

export function renderGlossaryView() {
  const query = byId("glossary-search").value.toLowerCase().trim();
  const matches = ARTICLE_IDS.filter((id) =>
    ["title", "category", "text"].some((part) => articleText(id, part).toLowerCase().includes(query))
  );

  byId("glossary-terms").innerHTML = matches.map((id) => `
    <li><button type="button" class="term" data-term="${id}" ${id === selectedId ? 'aria-current="true"' : ""}>${articleText(id, "title")}</button></li>
  `).join("") || `<li>${t("glossary.empty")}</li>`;

  byId("glossary-article").innerHTML = `<h2>${articleText(selectedId, "title")}</h2>${articleBody(selectedId)}`;
}
