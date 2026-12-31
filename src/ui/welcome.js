import { DEFAULT_DIFFICULTY, DIFFICULTIES } from "../game/difficulty.js";
import { createGame } from "../game/game.js";
import { cleanName } from "../game/player-name.js";
import { loadSavedGame } from "../game/storage.js";
import { t } from "../i18n/index.js";
import { drawWelcomeScene } from "./advisor-art.js";
import { closeDialog, openDialog } from "./dialog.js";
import { byId, setText } from "./dom.js";
import { showHelp } from "./info-dialogs.js";
import { quarterLabel } from "./labels.js";
import { sound } from "./sound.js";

const LOADER_STEPS = 10;
const LOADER_STEP_MS = 120;

let startGame = () => {};

/** @param {(game: object) => void} onStart Called with a new or resumed game. */
export function initWelcome(onStart) {
  startGame = onStart;
  byId("welcome-art").innerHTML = drawWelcomeScene();
  byId("loader-dots").innerHTML = "<i></i>".repeat(LOADER_STEPS);

  byId("enter").addEventListener("click", () => {
    sound.playClick();
    showRegistration();
  });
  byId("continue").addEventListener("click", () => {
    sound.playClick();
    startGame(loadSavedGame());
  });
  byId("welcome-help").addEventListener("click", () => {
    sound.playClick();
    showHelp();
  });
}

/** Shows one of the top-level screens: "welcome", "loader" or "board". */
export function showScreen(id) {
  for (const screen of document.querySelectorAll(".screen")) {
    screen.hidden = screen.id !== id;
  }
}

export function showWelcome() {
  renderWelcome();
  showScreen("welcome");
}

export function renderWelcome() {
  const savedGame = loadSavedGame();
  byId("continue").hidden = !savedGame;
  byId("enter").classList.toggle("primary", !savedGame);
  setText("enter", t(savedGame ? "welcome.newGame" : "welcome.play"));
  if (savedGame) setText("continue", t("welcome.resume", { quarter: quarterLabel(savedGame.currentQuarter) }));
}

function showRegistration() {
  openDialog({
    title: t("registration.title"),
    focus: "#name",
    body: `
      <form id="registration" novalidate>
        <div>
          <label for="name">${t("registration.name")}</label>
          <input type="text" id="name" maxlength="40" placeholder="${t("registration.namePlaceholder")}" autocomplete="off" aria-describedby="name-hint registration-error" />
          <p id="name-hint" class="hint">${t("registration.nameHint")}</p>
          <p id="registration-error" class="error" role="alert"></p>
        </div>
        <fieldset>
          <legend>${t("registration.difficulty")}</legend>
          ${Object.keys(DIFFICULTIES).map((id) => `
            <label class="option">
              <input type="radio" name="difficulty" value="${id}" ${id === DEFAULT_DIFFICULTY ? "checked" : ""} />
              <span><strong>${t(`difficulty.${id}.name`)}</strong> <small>${t(`difficulty.${id}.text`)}</small></span>
            </label>
          `).join("")}
        </fieldset>
      </form>
    `,
    actions: [{ label: t("registration.start"), primary: true, keepOpen: true, onSelect: submitRegistration }]
  });
  // The submit button sits outside the form, so handle the Enter key here.
  byId("registration").addEventListener("keydown", (event) => {
    if (event.key !== "Enter") return;
    event.preventDefault();
    submitRegistration();
  });
}

function submitRegistration() {
  const name = cleanName(byId("name").value);
  if (!name) {
    setText("registration-error", t("registration.nameError"));
    byId("name").focus();
    return;
  }
  const difficulty = byId("registration").elements.difficulty.value;
  closeDialog();
  runLoader(() => startGame(createGame({ name, difficulty })));
}

function runLoader(onDone) {
  const dots = [...byId("loader-dots").children];
  dots.forEach((dot) => dot.classList.remove("lit"));
  showScreen("loader");
  dots.forEach((dot, i) => setTimeout(() => dot.classList.add("lit"), (i + 1) * LOADER_STEP_MS));
  setTimeout(onDone, (LOADER_STEPS + 3) * LOADER_STEP_MS);
}
