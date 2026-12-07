// Lint rules for the control. Runs on every build (pcfconfig.json: skipBuildLinting = false)
// and with `npm run lint`. A lint error fails the build.
import eslintjs from "@eslint/js";
import powerApps from "@microsoft/eslint-plugin-power-apps";
import globals from "globals";
import tseslint from "typescript-eslint";

export default [
  { ignores: ["**/generated/**", "out/**", "node_modules/**", "obj/**", "bin/**"] },
  eslintjs.configs.recommended,
  ...tseslint.configs.recommended,
  // Microsoft's Power Apps checker rules (unsupported APIs, deprecated calls, ...)
  powerApps.configs.paCheckerHosted,
  {
    plugins: { "@microsoft/power-apps": powerApps },
    languageOptions: {
      globals: { ...globals.browser, ComponentFramework: "readonly" },
    },
  },
];
