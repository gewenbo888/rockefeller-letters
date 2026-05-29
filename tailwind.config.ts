import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        // void — deep aged-paper night, the colour of an oil-lamp study
        void: {
          950: "#0a0808",
          900: "#13100c",
          800: "#1d1813",
          700: "#28201a",
          600: "#352a22",
          500: "#43352a",
        },
        // vital — ANTIQUE GOLD: the Rockefeller fortune accent (PRIMARY)
        vital: {
          600: "#a88638",
          500: "#d4af55",
          400: "#e8c466",
          300: "#f3d77c",
        },
        // pulse — OXBLOOD / WAX SEAL: the seal, action, conviction
        pulse: {
          600: "#9a1f33",
          500: "#c4304a",
          400: "#dc4664",
          300: "#e87a93",
        },
        // bio — DEEP EMERALD: wisdom, growth, the philanthropy that came later
        bio: {
          600: "#1f8868",
          500: "#2eb88c",
          400: "#52d2a8",
          300: "#80e1c0",
        },
        // clinical — SEPIA-BLUE: correspondence, distance, memory
        clinical: {
          600: "#5e7a94",
          500: "#8aa5bf",
          400: "#abc1d5",
          300: "#c8d6e3",
        },
        // neuro — DEEP PLUM: philosophical depth, the soul
        neuro: {
          600: "#6b4592",
          500: "#8a5bb3",
          400: "#a982c8",
          300: "#c5acd9",
        },
        // ghost — aged ivory paper (the letter)
        ghost: {
          50:  "#f7eed8",
          100: "#ede0c0",
          200: "#d4c19a",
          300: "#a89876",
          500: "#7a6c54",
          700: "#4a3f30",
        },
      },
      fontFamily: {
        // display — Playfair Display (high-contrast Gilded Age serif)
        display: ['"Playfair Display"', '"Cormorant Garamond"', "ui-serif", "Georgia", "serif"],
        sans: ['"Manrope"', "ui-sans-serif", "system-ui", "sans-serif"],
        mono: ['"JetBrains Mono"', "ui-monospace", "monospace"],
        zh: ['"Noto Serif SC"', "serif"],
      },
      boxShadow: {
        biocard: "inset 0 1px 0 rgba(232,196,102,0.08), 0 24px 60px -28px rgba(0,0,0,0.94)",
        glow:    "0 0 40px -8px rgba(212,175,85,0.55)",
        seal:    "0 0 36px -8px rgba(196,48,74,0.55)",
      },
    },
  },
  plugins: [],
};

export default config;
