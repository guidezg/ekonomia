import { saveLanguage } from "../game/storage.js";
import { LANGUAGES, getLanguage, setLanguage, t } from "../i18n/index.js";
import { closeDialog, openDialog } from "./dialog.js";
import { byId } from "./dom.js";
import { flag } from "./flags.js";

export function showLanguages() {
  openDialog({
    title: t("language.title"),
    focus: '[aria-pressed="true"]',
    body: `
      <ul class="menu">
        ${Object.entries(LANGUAGES).map(([code, { name }]) => `
          <li><button type="button" class="button" lang="${code}" aria-pressed="${code === getLanguage()}">${flag(code)}${name}</button></li>
        `).join("")}
      </ul>
    `
  });
  byId("dialog-body").querySelectorAll(".menu button").forEach((button) => {
    button.addEventListener("click", () => {
      closeDialog();
      saveLanguage(button.lang);
      setLanguage(button.lang);
    });
  });
}
