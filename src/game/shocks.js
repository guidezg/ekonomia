// Economic shocks. Their texts are in src/i18n. epsG, epsPi and epsM are one-off changes, in percentage
// points, to production growth, inflation and money growth.
export const SHOCKS = {
  stock_crash: {
    id: "stock_crash",
    epsG: -2.20,
    epsPi: -0.60,
    epsM: -0.80,
    mapTheme: "bear"
  },
  stock_rally: {
    id: "stock_rally",
    epsG: 2.00,
    epsPi: 0.50,
    epsM: 0.75,
    mapTheme: "normal"
  },
  floods: {
    id: "floods",
    epsG: -1.10,
    epsPi: 1.10,
    epsM: 0.10,
    mapTheme: "flood"
  },
  winter_weather: {
    id: "winter_weather",
    epsG: -1.40,
    epsPi: 0.90,
    epsM: 0.00,
    mapTheme: "winter"
  },
  oil_surge: {
    id: "oil_surge",
    epsG: -0.95,
    epsPi: 1.25,
    epsM: 0.20,
    mapTheme: "normal"
  },
  global_boom: {
    id: "global_boom",
    epsG: 1.65,
    epsPi: 0.45,
    epsM: 0.50,
    mapTheme: "normal"
  },
  confidence_slump: {
    id: "confidence_slump",
    epsG: -1.50,
    epsPi: -0.55,
    epsM: -0.45,
    mapTheme: "bear"
  }
};

const SHOCK_IDS = Object.keys(SHOCKS);

/**
 * Returns a map of quarter number to shock ID. The same shock never strikes twice in a row.
 *
 * @param {number} totalQuarters
 * @param {[number, number]} gap Shortest and longest number of quarters between two shocks.
 * @param {() => number} random
 */
export function generateShockSchedule(totalQuarters, [minGap, maxGap], random) {
  const schedule = {};
  let quarter = 3 + Math.floor(random() * 2);
  let lastId = null;

  while (quarter < totalQuarters) {
    const candidates = SHOCK_IDS.filter((id) => id !== lastId);
    lastId = candidates[Math.floor(random() * candidates.length)];
    schedule[quarter] = lastId;
    quarter += minGap + Math.floor(random() * (maxGap - minGap + 1));
  }
  return schedule;
}
