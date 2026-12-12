import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./sections/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    colors: {
      transparent: "transparent",
      current: "currentColor",
      emerald: "#092B23",
      jade: "#16A085",
      champagne: "#D8C49A",
      cream: "#FFF5E6",
    },
    extend: {
      fontFamily: {
        display: ["var(--font-oswald)", "sans-serif"],
        accent: ["var(--font-cormorant)", "serif"],
        sans: ["var(--font-inter)", "sans-serif"],
      },
      boxShadow: {
        "jade-glow": "0 0 30px -6px rgba(22, 160, 133, 0.45)",
        "champagne-glow": "0 0 28px -6px rgba(216, 196, 154, 0.35)",
        "glass-glow": "0 8px 32px -12px rgba(9, 43, 35, 0.7)",
      },
    },
  },
  plugins: [],
};

export default config;
