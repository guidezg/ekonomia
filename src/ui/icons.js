// Line icons drawn on a 24x24 grid. They use the text color of their container.
const PATHS = {
  help: '<path d="M8.5 9a3.5 3.5 0 1 1 5 3.2c-1 .5-1.5 1.1-1.5 2.3" /><path d="M12 18.5v.1" />',
  soundOn: '<path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5z" /><path d="M15.5 9a4.5 4.5 0 0 1 0 6" /><path d="M18 6.5a8 8 0 0 1 0 11" />',
  soundOff: '<path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5z" /><path d="M16 9.5l5 5" /><path d="M21 9.5l-5 5" />',
  menu: '<path d="M4 7h16" /><path d="M4 12h16" /><path d="M4 17h16" />',
  close: '<path d="M6 6l12 12" /><path d="M18 6L6 18" />',
  stock_crash: '<path d="M3 5l6 6 4-3 7 9" /><path d="M20 11v6h-6" />',
  stock_rally: '<path d="M3 18l6-6 4 3 7-9" /><path d="M14 6h6v6" />',
  floods: '<path d="M3 9c3-3 6 3 9 0s6 3 9 0" /><path d="M3 14c3-3 6 3 9 0s6 3 9 0" /><path d="M3 19c3-3 6 3 9 0s6 3 9 0" />',
  winter_weather: '<path d="M12 3v18" /><path d="M4.2 7.5l15.6 9" /><path d="M19.8 7.5l-15.6 9" /><path d="M9.5 4.5L12 7l2.5-2.5" /><path d="M9.5 19.5L12 17l2.5 2.5" />',
  oil_surge: '<path d="M12 3c4 5 6 8 6 11a6 6 0 0 1-12 0c0-3 2-6 6-11z" /><path d="M12 17a3 3 0 0 0 3-3" />',
  global_boom: '<circle cx="12" cy="12" r="9" /><path d="M3 12h18" /><path d="M12 3c-5 5-5 13 0 18 5-5 5-13 0-18z" />',
  confidence_slump: '<circle cx="12" cy="12" r="9" /><path d="M8.5 16.5c1.5-2.5 5.5-2.5 7 0" /><path d="M9 9.5v.1" /><path d="M15 9.5v.1" />'
};

export function icon(name) {
  return `<svg class="icon" viewBox="0 0 24 24" aria-hidden="true">${PATHS[name]}</svg>`;
}
