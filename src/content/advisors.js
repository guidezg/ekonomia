// Decides what each advisor says about the current quarter. The texts are in src/i18n.
// The order is the order around the table, from left to right.
export const ADVISORS = [
  { id: "growth", metric: "production", assess: (value) => (value < 1.5 ? "low" : value > 3.2 ? "high" : "ok") },
  { id: "inflation", metric: "inflation", assess: (value) => (value < 1.4 ? "low" : value > 2.1 ? "high" : "ok") },
  { id: "chief", metric: "inflation", assess: (value) => (Math.abs(value - 1.9) < 0.25 ? "ok" : "off") },
  { id: "money", metric: "moneyGrowth", assess: (value) => (value > 5.5 ? "high" : "ok") },
  { id: "employment", metric: "unemployment", assess: (value) => (value > 8 ? "high" : "ok") }
];
