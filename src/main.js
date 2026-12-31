import "./styles/main.css";
import { activeShock, advanceQuarter, currentRecord } from "./game/game.js";
import { clearSavedGame, loadLanguage, loadMuted, recordScore, saveGame, saveMuted } from "./game/storage.js";
import { sendPendingScores } from "./hall-of-fame.js";
import { LANGUAGES, getLanguage, onLanguageChange, preferredLanguage, setLanguage, t } from "./i18n/index.js";
import { initPlatform } from "./platform.js";
import { byId } from "./ui/dom.js";
import { flag } from "./ui/flags.js";
import { initGlossaryView, renderGlossaryView } from "./ui/glossary-view.js";
import { renderHeader } from "./ui/header.js";
import { icon } from "./ui/icons.js";
import { renderIndicatorsView } from "./ui/indicators-view.js";
import { showFinalResult, showHelp, showMenu, showYearReview } from "./ui/info-dialogs.js";
import { translatePage } from "./ui/labels.js";
import { showLanguages } from "./ui/language-dialog.js";
import { hideShockNotice, initMapView, renderMapView, showShockNotice } from "./ui/map-view.js";
import { initPressView, renderPressView } from "./ui/press-view.js";
import { onRateChange, showRate } from "./ui/rate-control.js";
import { sound } from "./ui/sound.js";
import { initTeamView, renderTeamView } from "./ui/team-view.js";
import { initWelcome, renderWelcome, showScreen, showWelcome } from "./ui/welcome.js";

const VIEWS = {
  indicators: renderIndicatorsView,
  team: renderTeamView,
  map: renderMapView,
  press: renderPressView,
  glossary: renderGlossaryView
};

let game = null;
let activeView = "map";

const getGame = () => game;

function startGame(newGame) {
  game = newGame;
  saveGame(game);
  showRate(game.candidateRate);
  showScreen("board");

  setBadge("indicators", false);
  setBadge("team", true);
  setBadge("press", true);
  if (activeShock(game)) showShockNotice(game.activeShockId);
  else hideShockNotice();
  switchView("map");
  renderHeader(game);
}

function switchView(name) {
  activeView = name;
  for (const view of document.querySelectorAll(".view")) {
    view.hidden = view.id !== `view-${name}`;
  }
  for (const tab of document.querySelectorAll("#tabs button")) {
    if (tab.dataset.view === name) tab.setAttribute("aria-current", "page");
    else tab.removeAttribute("aria-current");
  }
  setBadge(name, false);
  byId("main").scrollTop = 0;
  VIEWS[name](game);
}

function setBadge(name, isVisible) {
  const tab = document.querySelector(`#tabs [data-view="${name}"]`);
  tab.classList.toggle("has-news", isVisible && name !== activeView);
}

function nextQuarter(forcedShockId) {
  if (game.result) {
    showResult();
    return;
  }

  const { shock, review, result } = advanceQuarter(game, forcedShockId);

  // Record the outcome before showing any dialog, so that closing the app loses nothing.
  if (result) {
    recordScore(game);
    clearSavedGame();
    sendPendingScores();
  } else {
    saveGame(game);
  }

  if (shock) {
    sound.playShockAlert();
    showShockNotice(shock.id);
    if (activeView === "map") byId("main").scrollTop = 0;
  } else {
    hideShockNotice();
    if (!review) sound.playQuarterAdvance();
  }

  const { inflation, unemployment } = currentRecord(game);
  const needsAttention = shock || inflation < 1.35 || inflation > 2.15 || unemployment > 8.5;
  setBadge("press", true);
  if (shock) setBadge("map", true);
  if (needsAttention) {
    setBadge("team", true);
    setBadge("indicators", true);
  }

  renderHeader(game);
  VIEWS[activeView](game);

  if (review) {
    sound.playYearReview(review.starEarned);
    showYearReview(review, result ? showResult : undefined);
  }
}

function showResult() {
  sound.playTrophyFanfare();
  showFinalResult({ game, onNewGame: endGame });
}

function endGame() {
  clearSavedGame();
  showWelcome();
}

function setMuted(muted) {
  sound.muted = muted;
  const label = t(muted ? "soundOn" : "soundOff");
  for (const button of document.querySelectorAll(".sound-button")) {
    button.innerHTML = icon(muted ? "soundOff" : "soundOn");
    button.setAttribute("aria-label", label);
    button.title = label;
  }
}

function renderTexts() {
  translatePage();
  renderWelcome();
  setMuted(sound.muted);
  for (const button of document.querySelectorAll(".language-button")) {
    button.innerHTML = flag(getLanguage());
  }
  if (!game) return;
  if (game.activeShockId && !byId("shock-notice").hidden) showShockNotice(game.activeShockId);
  renderHeader(game);
  VIEWS[activeView](game);
}

for (const button of document.querySelectorAll("[data-icon]")) {
  button.innerHTML = icon(button.dataset.icon);
}

for (const button of document.querySelectorAll(".sound-button")) {
  button.addEventListener("click", () => {
    setMuted(!sound.muted);
    saveMuted(sound.muted);
    sound.playClick();
  });
}

byId("language").addEventListener("click", () => {
  sound.playClick();
  showLanguages();
});

byId("tabs").addEventListener("click", (event) => {
  const tab = event.target.closest("button");
  if (!tab) return;
  sound.playTabSwitch(tab.dataset.view);
  switchView(tab.dataset.view);
});

byId("help").addEventListener("click", () => {
  sound.playClick();
  showHelp();
});

byId("menu").addEventListener("click", () => {
  sound.playClick();
  showMenu({ game, onNewGame: endGame });
});

byId("confirm").addEventListener("click", () => nextQuarter());

onRateChange((rate) => {
  game.candidateRate = rate;
  // Only these two views show the forecast for the selected rate.
  if (activeView === "map" || activeView === "indicators") VIEWS[activeView](game);
});

sound.muted = loadMuted();
initMapView(nextQuarter);
initTeamView(getGame);
initPressView(getGame);
initGlossaryView();
initWelcome(startGame);
initPlatform();

onLanguageChange(renderTexts);
const savedLanguage = loadLanguage();
setLanguage(savedLanguage in LANGUAGES ? savedLanguage : preferredLanguage(navigator.languages));

showWelcome();
sendPendingScores();
window.addEventListener("online", sendPendingScores);
