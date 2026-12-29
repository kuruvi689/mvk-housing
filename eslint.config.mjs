import next from "eslint-config-next/core-web-vitals";

const config = [
  { ignores: [".next/**", "src/theme/mvk.js", "playwright-report/**", "test-results/**"] },
  ...next,
  // The saved language and the ?need= answer can only be read in the browser, after the prebuilt page is shown.
  { rules: { "react-hooks/set-state-in-effect": "off" } },
];
export default config;
