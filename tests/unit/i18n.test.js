import { afterEach, describe, expect, it } from "vitest";
import { ADVISORS } from "../../src/content/advisors.js";
import { writeNewspapers } from "../../src/content/newspapers.js";
import { TOTAL_QUARTERS } from "../../src/game/calendar.js";
import { advanceQuarter, createGame } from "../../src/game/game.js";
import { SHOCKS } from "../../src/game/shocks.js";
import en from "../../src/i18n/en.js";
import { formatChange, formatPercent, formatScore, preferredLanguage, setLanguage, t } from "../../src/i18n/index.js";
import it_ from "../../src/i18n/it.js";
import { quarterLabel } from "../../src/ui/labels.js";
import { buildShareText } from "../../src/ui/share-text.js";

function flatten(node, path = "") {
  return Object.entries(node).flatMap(([key, value]) =>
    typeof value === "string" ? [[path + key, value]] : flatten(value, `${path}${key}.`)
  );
}
const placeholders = (text) => (text.match(/\{\w+\}/g) ?? []).sort();

afterEach(() => setLanguage("en"));

describe("the translations", () => {
  it("contain the same texts with the same placeholders", () => {
    const english = flatten(en).map(([key, text]) => [key, placeholders(text)]);
    const italian = flatten(it_).map(([key, text]) => [key, placeholders(text)]);
    expect(italian).toEqual(english);
  });

  it("cover every shock and everything an advisor can say", () => {
    for (const id of Object.keys(SHOCKS)) t(`shocks.${id}.title`);
    for (const { id, assess } of ADVISORS) {
      for (let value = -8; value <= 22; value += 0.05) t(`advisors.${id}.${assess(value)}.headline`);
    }
  });

  it.each(["en", "it"])("fill in every placeholder of the newspapers and scorecards (%s)", (language) => {
    setLanguage(language);
    const game = createGame({ name: "Test", seed: 5 });
    for (let i = 0; i < TOTAL_QUARTERS; i++) {
      expect(JSON.stringify(writeNewspapers(game)) + buildShareText(game)).not.toMatch(/undefined|[{]\w+[}]/);
      game.candidateRate = i % 5;
      advanceQuarter(game);
    }
    expect(buildShareText(game)).toContain(t(`result.ranks.${game.result.rank}.title`));
  });
});

describe("formats", () => {
  it("follow the language", () => {
    expect([formatPercent(2.5), formatChange(-0.3), formatScore(9640), quarterLabel(1)]).toEqual(["2.50%", "-0.30", "9,640", "2011 Q1"]);
    setLanguage("it");
    expect([formatPercent(2.5), formatChange(0), formatScore(9640), quarterLabel(-2)]).toEqual(["2,50%", "+0,00", "9.640", "T2 2010"]);
  });

  it("start in the language of the device if there is a translation", () => {
    expect(preferredLanguage(["de-DE", "it-CH", "en"])).toBe("it");
    expect(preferredLanguage(["de"])).toBe("en");
  });
});
