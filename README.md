# 💶 €konomia – The Monetary Policy Game

**€konomia** puts you in charge of the euro area's interest rate. Lead the Monetary Council for 8 years (32 quarters), listen to your advisors, weather storms, market crashes and oil shocks, and keep prices stable. Play it in a browser, on a computer or on a phone, in English or Italian.

**[▶️ Play now](https://guidezg.github.io/ekonomia/)**

---

## 🎯 Objective

Keep annual inflation **just below 2%** during your term, which runs from 2011 to 2018.

* **Set the interest rate:** Choose a rate between `0.00%` and `20.00%` in steps of `0.25%` each quarter.
* **Think ahead:** Production reacts to your decisions first, and inflation follows several quarters later.
* **Earn Gold Stars ⭐:** Every year, your average inflation and its ups and downs are reviewed. Stay close to `1.9%` with little variation to earn up to 8 stars and a top spot in the **Hall of Fame** 🏆.

---

## ✨ Features

* **🎚️ Three difficulty levels:** Easy, Medium and Hard change how often shocks strike, how strong they are and how strict the yearly review is.
* **🏆 Shared Hall of Fame:** Players on all devices compete in the same ranking, one for each difficulty. The server replays every game to calculate its score, so scores can't be made up.
* **📊 Economic model:** Simulates production, inflation, money growth and unemployment with time lags, and shows a 3-quarter forecast.
* **🗺️ Living map:** A 3D map of the euro area with real geography. Its look changes with floods, freezes and market crashes, and new members join in the years they adopted the euro.
* **⚡ Economic shocks:** Stock market crashes and rallies, floods, deep freezes, oil price spikes, export booms and confidence slumps.
* **👥 Five advisors:** Each one looks at the economy from a different angle.
* **📰 Press room:** Three newspapers react to your decisions and to the state of the economy.
* **📖 Glossary:** Explains the most important terms in plain language.
* **🌍 Two languages:** American English and Italian. You can switch at any time.
* **💾 Saved games:** The game is saved after every quarter.
* **📱 One game, every screen:** The layout adapts to phones, tablets and computers. Text never gets smaller than 14 pixels.
* **✈️ Offline play:** Play without a connection. Your scores are added to the Hall of Fame when you are back online.

---

## 🚀 Getting started

| Device | How to play |
| --- | --- |
| **Any browser** | Open [guidezg.github.io/ekonomia](https://guidezg.github.io/ekonomia/). To install it, use your browser's **Install** or **Add to Home Screen** command. |
| **Windows** | Download the `windows-setup` installer, or `windows-portable` to play without installing. |
| **macOS** | Download the `.dmg` file: `arm64` for Apple silicon, `x64` for Intel. |
| **Linux** | Download the `.AppImage` or `.deb` file. |
| **Android** | Download the `.apk` file and allow your browser to install apps when asked. |
| **iPhone and iPad** | Open the web version in Safari and choose **Share > Add to Home Screen**. |

Downloads appear on the [Releases page](https://github.com/guidezg/ekonomia/releases). The desktop apps have no paid signing certificate, so Windows and macOS show a warning the first time you open them.

### Running from source

You need [Node.js](https://nodejs.org) 24 or newer.

```bash
git clone https://github.com/guidezg/ekonomia.git
cd ekonomia
npm install
npm run dev
```

| Command | What it does |
| --- | --- |
| `npm run dev` | Runs the game in the browser and reloads it when you change the code |
| `npm run build` | Builds the web version in `dist/` |
| `npm run desktop` | Runs the desktop app |
| `npm run desktop:build` | Builds the desktop downloads for your system in `release/` |
| `npm run android:open` | Opens the Android project in Android Studio |
| `npm run ios:open` | Opens the iOS project in Xcode (macOS only) |

See [CONTRIBUTING.md](CONTRIBUTING.md) for the structure of the code and the tests, [docs/releasing.md](docs/releasing.md) for publishing a version and [docs/scores.md](docs/scores.md) for the server of the Hall of Fame.

---

## 🕹️ Controls

* **Interest rate:** Drag the slider or press `<` / `>`. You can also select the rate to type a value, or focus the slider and use the arrow keys. Press **OK** to move on to the next quarter.
* **Menu:** Start a new game, open the Hall of Fame, share your scorecard or change the language.
* **Tabs:**
  * **Indicators:** Money growth and the forecasts for inflation and production.
  * **Your Team:** Advice from your five advisors.
  * **Map:** The main chart, the key figures and the map of the euro area.
  * **Press Room:** The newspapers. Select one to read the full article.
  * **Glossary:** Explanations of economic terms.

---

## ⚖️ License

Copyright © 2026 guidezg. Released under the [MIT License](LICENSE).

The Monetary Council, its advisors and the newspapers are fictional.
