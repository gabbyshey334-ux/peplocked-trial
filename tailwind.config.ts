import type { Config } from "tailwindcss";
import defaultTheme from "tailwindcss/defaultTheme";

const config: Config = {
  darkMode: "class",
  content: [
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          red: "#ef4444",
          dark: "#0a0a0a",
          surface: "#111111",
          border: "#1f1f1f",
        },
      },
      fontFamily: {
        sans: ["Inter", ...defaultTheme.fontFamily.sans],
      },
      maxWidth: {
        hero: "42.5rem",
      },
      backgroundImage: {
        "hero-radial":
          "radial-gradient(ellipse at top left, rgb(239 68 68 / 0.07) 0%, transparent 60%)",
      },
    },
  },
  plugins: [],
};

export default config;
