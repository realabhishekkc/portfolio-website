import type { Config } from "tailwindcss";

/**
 * Brand palette — intentional use of red + blue accents over a
 * near-black/white base. Red drives primary CTAs, blue signals
 * trust + the "network/AI" motif, ink is the typographic base.
 */
const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          red: "#E11D2A",
          "red-soft": "#FF4D5A",
          blue: "#1D4ED8",
          "blue-soft": "#3B82F6",
        },
        ink: {
          DEFAULT: "#0A0A0B",
          800: "#141417",
          700: "#1E1E22",
          500: "#3A3A40",
          300: "#8A8A93",
        },
        paper: {
          DEFAULT: "#FFFFFF",
          alt: "#F6F7F9",
          line: "#E7E9EE",
        },
      },
      fontFamily: {
        display: ["var(--font-display)", "system-ui", "sans-serif"],
        sans: ["var(--font-body)", "system-ui", "sans-serif"],
      },
      maxWidth: {
        content: "1200px",
      },
      keyframes: {
        "marquee": {
          from: { transform: "translateX(0)" },
          to: { transform: "translateX(-50%)" },
        },
        "pulse-ring": {
          "0%": { transform: "scale(0.9)", opacity: "0.6" },
          "100%": { transform: "scale(1.6)", opacity: "0" },
        },
      },
      animation: {
        marquee: "marquee 32s linear infinite",
        "pulse-ring": "pulse-ring 2.4s ease-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
