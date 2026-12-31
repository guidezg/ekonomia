import { RATE_STEP, snapRate } from "../game/economy.js";
import { formatPercent, onLanguageChange } from "../i18n/index.js";
import { byId } from "./dom.js";
import { sound } from "./sound.js";

const slider = byId("rate-slider");
const input = byId("rate-input");

let rate = 0;
let onChange = () => {};

/** @param {(rate: number) => void} callback Called when the player selects another rate. */
export function onRateChange(callback) {
  onChange = callback;
}

export function showRate(newRate) {
  rate = newRate;
  slider.value = rate;
  slider.setAttribute("aria-valuetext", formatPercent(rate));
  slider.style.setProperty("--position", (rate - slider.min) / (slider.max - slider.min));
  input.value = formatPercent(rate);
}

function selectRate(value) {
  const newRate = snapRate(value);
  const hasChanged = newRate !== rate;
  showRate(newRate);
  if (hasChanged) {
    sound.playSliderTick(newRate);
    onChange(newRate);
  }
}

onLanguageChange(() => showRate(rate));

slider.addEventListener("input", () => selectRate(Number(slider.value)));
byId("rate-down").addEventListener("click", () => selectRate(rate - RATE_STEP));
byId("rate-up").addEventListener("click", () => selectRate(rate + RATE_STEP));

input.addEventListener("focus", () => input.select());
input.addEventListener("blur", () => {
  // Accept input such as "2,5 %"
  const typed = parseFloat(input.value.replace(",", "."));
  selectRate(Number.isNaN(typed) ? rate : typed);
});
input.addEventListener("keydown", (event) => {
  if (event.key === "Escape") input.value = formatPercent(rate);
  if (event.key === "Escape" || event.key === "Enter") input.blur();
});
