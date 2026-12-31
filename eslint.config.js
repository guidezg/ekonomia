import js from "@eslint/js";
import globals from "globals";

export default [
  { ignores: ["dist", "release", "android", "ios"] },
  js.configs.recommended,
  { files: ["src/**"], languageOptions: { globals: { ...globals.browser, __APP_VERSION__: "readonly" } } },
  { files: ["server/**"], languageOptions: { globals: globals.serviceworker } },
  { files: ["tests/**"], languageOptions: { globals: { ...globals.browser, ...globals.node } } },
  { files: ["electron/**", "scripts/**", "*.config.js"], languageOptions: { globals: globals.node } }
];
