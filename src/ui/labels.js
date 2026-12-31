import { calendarQuarter } from "../game/calendar.js";
import { getLanguage, t } from "../i18n/index.js";

export function quarterLabel(quarterIndex) {
  return t("quarter", calendarQuarter(quarterIndex));
}

export function shortQuarterLabel(quarterIndex) {
  return t("quarterShort", calendarQuarter(quarterIndex));
}

/** Translates the texts in index.html, which are marked with data-text attributes. */
export function translatePage() {
  document.documentElement.lang = getLanguage();
  document.title = t("title");
  for (const element of document.querySelectorAll("[data-text]")) {
    element.textContent = t(element.dataset.text);
  }
  for (const element of document.querySelectorAll("[data-text-label]")) {
    element.setAttribute("aria-label", t(element.dataset.textLabel));
  }
  for (const element of document.querySelectorAll("[data-text-title]")) {
    element.title = t(element.dataset.textTitle);
  }
  for (const element of document.querySelectorAll("[data-text-placeholder]")) {
    element.placeholder = t(element.dataset.textPlaceholder);
  }
}
