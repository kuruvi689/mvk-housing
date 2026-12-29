import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        ink: "#1c1815",
        obsidian: "#0a0906",
        cream: { DEFAULT: "#f7f3ea", soft: "#f1ece2" },
        gold: "#c9a15e",
      },
      fontFamily: {
        display: ["var(--font-display)", "var(--font-display-ta)", "serif"],
        sans: ["var(--font-sans)", "var(--font-sans-ta)", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
