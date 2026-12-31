// Sound effects, generated with the Web Audio API
export const sound = {
  ctx: null,
  muted: false,
  lastTickTime: 0,

  ensureContext() {
    if (this.muted) return null;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === "suspended") {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  },

  playTone(freq, type, duration, gainVal, delay = 0) {
    const ctx = this.ensureContext();
    if (!ctx) return;
    try {
      const now = ctx.currentTime + delay;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type || "sine";
      osc.frequency.setValueAtTime(freq, now);
      gain.gain.setValueAtTime(gainVal, now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + duration);
    } catch {
      // Sound is optional; ignore audio errors.
    }
  },

  playClick() {
    this.playTone(620, "triangle", 0.055, 0.08, 0);
  },

  playSliderTick(rateVal) {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const nowMs = performance.now();
    if (nowMs - this.lastTickTime < 28) return;
    this.lastTickTime = nowMs;
    const freq = 320 + (rateVal / 20) * 520;
    this.playTone(freq, "sine", 0.04, 0.06, 0);
  },

  playTabSwitch(tabName) {
    if (tabName === "press") {
      this.playTone(280, "triangle", 0.09, 0.06, 0);
      this.playTone(420, "sine", 0.08, 0.05, 0.03);
    } else if (tabName === "team") {
      this.playTone(523.25, "sine", 0.14, 0.07, 0);
      this.playTone(659.25, "sine", 0.18, 0.07, 0.06);
    } else {
      this.playTone(480, "sine", 0.07, 0.06, 0);
    }
  },

  playQuarterAdvance() {
    this.playTone(440, "sine", 0.09, 0.08, 0);
    this.playTone(554.37, "sine", 0.12, 0.08, 0.05);
  },

  playShockAlert() {
    this.playTone(220, "sawtooth", 0.22, 0.08, 0);
    this.playTone(196, "sawtooth", 0.32, 0.09, 0.14);
  },

  playYearReview(starEarned) {
    if (starEarned) {
      // Rising C major arpeggio: C5, E5, G5, C6
      this.playTone(523.25, "triangle", 0.18, 0.1, 0.00);
      this.playTone(659.25, "triangle", 0.18, 0.1, 0.10);
      this.playTone(783.99, "triangle", 0.22, 0.1, 0.20);
      this.playTone(1046.50, "triangle", 0.42, 0.12, 0.32);
    } else {
      // Two falling notes
      this.playTone(349.23, "sine", 0.20, 0.09, 0.00);
      this.playTone(311.13, "sine", 0.32, 0.09, 0.16);
    }
  },

  playTrophyFanfare() {
    const notes = [523.25, 659.25, 783.99, 1046.5, 783.99, 1046.5];
    const delays = [0.0, 0.11, 0.22, 0.34, 0.50, 0.64];
    notes.forEach((n, idx) => {
      this.playTone(n, "triangle", idx === notes.length - 1 ? 0.55 : 0.18, 0.11, delays[idx]);
    });
  }
};
