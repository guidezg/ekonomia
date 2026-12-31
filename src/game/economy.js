// Macroeconomic model. The starred values are the long-run equilibrium levels
// of the real interest rate, production growth, money growth and unemployment.
export const MODEL_PARAMS = {
  rStar: 1.00,
  gStar: 2.25,
  mStar: 4.50,
  uStar: 7.50
};

export const RATE_MIN = 0;
export const RATE_MAX = 20;
export const RATE_STEP = 0.25;

export function clamp(val, min, max) {
  return Math.max(min, Math.min(max, val));
}

export function round2(val) {
  return Math.round(val * 100) / 100;
}

export function snapRate(rate) {
  return Math.round(clamp(rate, RATE_MIN, RATE_MAX) / RATE_STEP) * RATE_STEP;
}

/**
 * Calculates the next quarter from the current one.
 *
 * Production and money growth react to the current rate straight away.
 * Inflation reacts one quarter later, through production, money growth and
 * the previous rate.
 *
 * @param {object} prev Current values (_t) and those one quarter earlier (_prev).
 * @param {number} rateT Key Interest Rate set this quarter, in percent.
 * @param {?object} shock Entry from SHOCKS, or null.
 * @param {number} [shockScale] Strength of the shock, which depends on the difficulty.
 */
export function stepMacroQuarter(prev, rateT, shock, shockScale = 1) {
  const epsG = shock ? shock.epsG * shockScale : 0.0;
  const epsPi = shock ? shock.epsPi * shockScale : 0.0;
  const epsM = shock ? shock.epsM * shockScale : 0.0;

  // Gap between the policy rate and its neutral level (inflation + rStar)
  const deltaR_t = rateT - (prev.pi_t + MODEL_PARAMS.rStar);
  const deltaR_prev = prev.rate_prev - (prev.pi_prev + MODEL_PARAMS.rStar);

  const rawG =
    0.65 * prev.g_t +
    0.35 * MODEL_PARAMS.gStar -
    0.32 * deltaR_t -
    0.18 * deltaR_prev +
    epsG;
  const g_next = round2(clamp(rawG, -8.0, 10.0));

  const rawM =
    0.60 * prev.m_t +
    0.40 * MODEL_PARAMS.mStar +
    0.35 * (prev.g_t - MODEL_PARAMS.gStar) -
    0.40 * deltaR_t +
    epsM;
  const m_next = round2(clamp(rawM, -5.0, 18.0));

  const rawU =
    prev.u_t -
    0.28 * (g_next - MODEL_PARAMS.gStar) +
    0.08 * (MODEL_PARAMS.uStar - prev.u_t);
  const u_next = round2(clamp(rawU, 2.5, 22.0));

  const rawPi =
    0.72 * prev.pi_t +
    0.28 * (prev.g_t - MODEL_PARAMS.gStar) +
    0.18 * (prev.m_prev - MODEL_PARAMS.mStar) -
    0.15 * deltaR_prev +
    epsPi;
  const pi_next = round2(clamp(rawPi, -6.0, 18.0));

  return {
    keyRate: round2(rateT),
    inflation: pi_next,
    production: g_next,
    moneyGrowth: m_next,
    unemployment: u_next
  };
}

// Projects three quarters ahead at a constant rate and without shocks. The
// range widens with the horizon and with recent inflation volatility.
export function computeForecast(history, candidateRate) {
  const [prev, curr] = history.slice(-2);

  const recentSlice = history.slice(-4).map((r) => r.inflation);
  const meanPi = recentSlice.reduce((a, b) => a + b, 0) / recentSlice.length;
  const variancePi = recentSlice.reduce((acc, v) => acc + (v - meanPi) * (v - meanPi), 0) / recentSlice.length;
  const stdPi = Math.sqrt(variancePi);
  const volBonus = clamp(stdPi * 0.35, 0, 0.45);

  let simState = {
    pi_t: curr.inflation,
    pi_prev: prev.inflation,
    g_t: curr.production,
    m_t: curr.moneyGrowth,
    m_prev: prev.moneyGrowth,
    u_t: curr.unemployment,
    rate_prev: curr.keyRate
  };

  const baseBandsInfl = [0.55, 0.90, 1.30];
  const baseBandsProd = [0.60, 0.95, 1.35];
  const projections = [];

  for (let step = 1; step <= 3; step++) {
    const nextQNum = curr.qIndex + step;
    const stepResult = stepMacroQuarter(simState, candidateRate, null);

    const inflHalf = round2(baseBandsInfl[step - 1] + volBonus);
    const prodHalf = round2(baseBandsProd[step - 1] + volBonus * 0.8);

    projections.push({
      step,
      qNum: nextQNum,
      keyRate: round2(candidateRate),
      inflation: stepResult.inflation,
      inflMin: round2(stepResult.inflation - inflHalf),
      inflMax: round2(stepResult.inflation + inflHalf),
      production: stepResult.production,
      prodMin: round2(stepResult.production - prodHalf),
      prodMax: round2(stepResult.production + prodHalf),
      moneyGrowth: stepResult.moneyGrowth,
      unemployment: stepResult.unemployment
    });

    simState = {
      pi_t: stepResult.inflation,
      pi_prev: simState.pi_t,
      g_t: stepResult.production,
      m_t: stepResult.moneyGrowth,
      m_prev: simState.m_t,
      u_t: stepResult.unemployment,
      rate_prev: candidateRate
    };
  }

  return projections;
}
