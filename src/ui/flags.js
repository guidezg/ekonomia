// Drawn flags, because Windows shows letters instead of flag emojis.
const FLAGS = {
  en: `
    <path fill="#012169" d="M0 0h60v40H0z" />
    <path stroke="#fff" stroke-width="8" d="M0 0l60 40M60 0L0 40" />
    <path fill="#c8102e" d="M0 0l30 20h-6.7L0 4.5zM60 0L30 20v-4.5L53.3 0zM60 40L30 20h6.7L60 35.500zM0 40l30-20v4.500L6.700 40z" />
    <path stroke="#fff" stroke-width="13" d="M30 0v40M0 20h60" />
    <path stroke="#c8102e" stroke-width="8" d="M30 0v40M0 20h60" />`,
  it: `
    <path fill="#008c45" d="M0 0h20v40H0z" />
    <path fill="#f4f5f0" d="M20 0h20v40H20z" />
    <path fill="#cd212a" d="M40 0h20v40H40z" />`
};

export function flag(language) {
  return `<svg class="flag" viewBox="0 0 60 40" aria-hidden="true">${FLAGS[language]}</svg>`;
}
