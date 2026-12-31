export const START_YEAR = 2011;
export const TOTAL_QUARTERS = 32;
export const TOTAL_YEARS = TOTAL_QUARTERS / 4;

// Quarter 1 is the first quarter of START_YEAR. Earlier quarters are zero or negative.
export function calendarQuarter(quarterIndex) {
  return {
    year: START_YEAR + Math.floor((quarterIndex - 1) / 4),
    quarter: ((((quarterIndex - 1) % 4) + 4) % 4) + 1
  };
}
