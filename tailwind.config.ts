import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ["var(--font-display)", "serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
      },
      colors: {
        ink: {
          DEFAULT: "#111111",
          soft: "#2a2a2a",
        },
        stone: {
          50: "#fafaf9",
          100: "#f5f4f2",
          200: "#e7e5e1",
          300: "#d4d1cb",
          400: "#9a968e",
          500: "#6b6862",
          600: "#4a4743",
          700: "#34322f",
        },
        accent: {
          DEFAULT: "#c8a968",
          dark: "#a88b4d",
        },
      },
      maxWidth: {
        container: "1280px",
      },
    },
  },
  plugins: [],
};
export default config;
