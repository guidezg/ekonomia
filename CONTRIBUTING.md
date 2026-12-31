# Contributing

Bug reports and suggestions are welcome as [GitHub issues](https://github.com/guidezg/ekonomia/issues). For a bug, please include your device and browser, the steps to reproduce it and what you expected to happen.

## Changing the code

The game is written in plain JavaScript, HTML and CSS. [Vite](https://vite.dev) builds it, and the same build runs in the browser, in the desktop app ([Electron](https://www.electronjs.org)) and in the mobile apps ([Capacitor](https://capacitorjs.com)).

| Folder | Contents |
| --- | --- |
| `src/game` | Economic model, shocks, scoring and saved games. No interface code. |
| `src/i18n` | All texts, in American English and Italian |
| `src/content` | Decides what the advisors and newspapers say |
| `src/ui` | Interface, one module per view |
| `src/art`, `src/styles` | Drawings and styles |
| `server` | Server of the shared Hall of Fame |
| `electron` | Desktop app |
| `android`, `ios` | Mobile apps |
| `tests` | Unit tests and browser tests |

1. Fork the repository, create a branch and run `npm install`.
2. Run `npm run dev` and make your change.
3. Run the checks:
   ```bash
   npm run lint
   npm test
   npx playwright install
   npm run test:ui
   ```
   The browser tests open every screen at 23 window sizes in both languages and fail if text is smaller than 14px, cut off or overlapping.
4. Update `README.md` if the controls or features change.
5. Open a pull request that explains what changed and why.

Every text needs an entry in both `src/i18n/en.js` and `src/i18n/it.js`. The advisors are drawn in `src/ui/advisor-art.js`. The map is generated: change `scripts/make-map.js` or `scripts/map-template.svg` and run `npm run map`.

Keep font sizes in `rem` and use the sizes at the top of `src/styles/base.css`. If something does not fit, let the layout wrap or scroll instead of making the text smaller.

By contributing, you agree that your work is released under the [MIT License](LICENSE).
