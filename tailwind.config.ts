import type { Config } from "tailwindcss";

// Design tokens live here. Change these to re-skin the whole site.
// See docs/design-prompt/04-color-palette.md and 03-typography.md.
const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    container: { center: true, padding: "1.25rem", screens: { "2xl": "1240px" } },
    extend: {
      colors: {
        brand: {
          50: "#f1f7ee",
          100: "#dcebd3",
          300: "#9cc58a",
          500: "#4f8a3c", // primary green
          700: "#2f5a24", // dark green (headings, footer)
          900: "#1b3315",
        },
        earth: { 100: "#f6f1e7", 300: "#e3d3b3", 500: "#b98a4b" }, // warm neutrals
        sky: { 500: "#2d7fa6" }, // accent / links
        ink: "#1f2421",
      },
      fontFamily: {
        heading: ["var(--font-heading)", "Georgia", "serif"],
        body: ["var(--font-body)", "system-ui", "sans-serif"],
      },
      borderRadius: { card: "1rem" },
      maxWidth: { prose: "68ch" },
    },
  },
  plugins: [],
};

export default config;
