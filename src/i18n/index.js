import en from "./en.js";
import it from "./it.js";

export const LANGUAGES = {
  en: { name: "English", locale: "en-US", texts: en },
  it: { name: "Italiano", locale: "it-IT", texts: it }
};

const listeners = [];
let current = "en";

export function getLanguage() {
  return current;
}

export function setLanguage(code) {
  current = code;
  for (const listener of listeners) listener();
}

/** Calls the function after every change of the language. */
export function onLanguageChange(listener) {
  listeners.push(listener);
}

/** Returns the first supported language that the player's device prefers. */
export function preferredLanguage(deviceLanguages) {
  const codes = deviceLanguages.map((tag) => tag.toLowerCase().split("-")[0]);
  return codes.find((code) => code in LANGUAGES) ?? "en";
}

/**
 * Returns a text in the current language.
 *
 * @param {string} key Path in the text files, such as "menu.title".
 * @param {object} [values] Values for the {placeholders} of the text.
 */
export function t(key, values = {}) {
  const text = key.split(".").reduce((node, part) => node?.[part], LANGUAGES[current].texts);
  if (typeof text !== "string") throw new Error(`Missing text: ${key}`);
  return text.replace(/\{(\w+)\}/g, (_match, name) => values[name]);
}

function formatNumber(value, options) {
  return new Intl.NumberFormat(LANGUAGES[current].locale, options).format(value);
}

const TWO_DECIMALS = { minimumFractionDigits: 2, maximumFractionDigits: 2 };

export function formatPercent(value) {
  return `${formatNumber(value, TWO_DECIMALS)}%`;
}

export function formatChange(value) {
  return `${value < 0 ? "-" : "+"}${formatNumber(Math.abs(value), TWO_DECIMALS)}`;
}

export function formatScore(value) {
  return formatNumber(value, { useGrouping: "always" });
}
