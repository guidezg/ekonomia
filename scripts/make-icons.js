// Renders the icons of all platforms from public/icons/icon.svg.
import { existsSync } from "node:fs";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname } from "node:path";
import { chromium } from "@playwright/test";

const ANDROID = "android/app/src/main/res";
const ANDROID_DENSITIES = { mdpi: 1, hdpi: 1.5, xhdpi: 2, xxhdpi: 3, xxxhdpi: 4 };

const icon = await readFile("public/icons/icon.svg", "utf8");
const square = icon.replace(' rx="112"', "");
const round = icon.replace('rx="112"', 'rx="256"');
// Systems that crop icons to their own shape only keep the center, so shrink the symbol.
const padded = square.replace("<g ", '<g transform="translate(256 256) scale(0.72) translate(-256 -256)" ');
const symbol = padded.replace(/<rect.*?\/>/, "");
// A macOS icon has a transparent margin around the rounded square.
const mac = icon.replace('viewBox="0 0 512 512"', 'viewBox="-56 -56 624 624"');

const images = [
  { path: "public/icons/icon-192.png", size: 192, svg: icon },
  { path: "public/icons/icon-512.png", size: 512, svg: icon },
  { path: "public/icons/maskable-512.png", size: 512, svg: padded },
  { path: "public/icons/apple-touch-icon.png", size: 180, svg: square },
  { path: "build/icon.png", size: 1024, svg: icon },
  { path: "build/icon-mac.png", size: 1024, svg: mac }
];
if (existsSync(ANDROID)) {
  for (const [density, scale] of Object.entries(ANDROID_DENSITIES)) {
    const folder = `${ANDROID}/mipmap-${density}`;
    images.push(
      { path: `${folder}/ic_launcher.png`, size: 48 * scale, svg: icon },
      { path: `${folder}/ic_launcher_round.png`, size: 48 * scale, svg: round },
      { path: `${folder}/ic_launcher_foreground.png`, size: 108 * scale, svg: symbol }
    );
  }
}
if (existsSync("ios")) {
  const assets = "ios/App/App/Assets.xcassets";
  // The launch screen crops this image to the shape of the screen.
  const splash = square.replace("<g ", '<g transform="translate(256 256) scale(0.2) translate(-256 -256)" ');
  images.push({ path: `${assets}/AppIcon.appiconset/AppIcon-512@2x.png`, size: 1024, svg: square });
  for (const suffix of ["", "-1", "-2"]) {
    images.push({ path: `${assets}/Splash.imageset/splash-2732x2732${suffix}.png`, size: 2732, svg: splash });
  }
}

const browser = await chromium.launch({ channel: process.env.PLAYWRIGHT_CHANNEL });
const page = await browser.newPage();
for (const { path, size, svg } of images) {
  await page.setViewportSize({ width: size, height: size });
  await page.setContent(`<style>body { margin: 0 } svg { display: block }</style>${svg}`);
  await mkdir(dirname(path), { recursive: true });
  await writeFile(path, await page.screenshot({ omitBackground: svg !== square }));
}
await browser.close();
