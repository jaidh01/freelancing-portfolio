import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        paper: "#F3EFE7",
        "paper-deep": "#EAE4D8",
        surface: "#FBF9F4",
        ink: "#121311",
        muted: "#625F58",
        line: "#D8D1C4",
        cobalt: "#2146E8",
        "cobalt-deep": "#1734B8",
        clay: "#D5653D",
        "clay-deep": "#B34A24",
        sage: "#DDE6DC"
      },
      fontFamily: {
        sans: ["var(--font-manrope)", "ui-sans-serif", "system-ui", "sans-serif"],
        serif: ["var(--font-instrument-serif)", "Georgia", "serif"]
      },
      letterSpacing: {
        tightest: "-0.055em"
      },
      maxWidth: {
        shell: "1280px",
        prose: "720px"
      },
      screens: {
        xs: "480px"
      },
      transitionTimingFunction: {
        smooth: "cubic-bezier(0.22, 1, 0.36, 1)"
      }
    }
  },
  plugins: []
};

export default config;
