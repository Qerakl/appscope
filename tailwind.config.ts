import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        cream: "#F7F4EE",
        ink: "#222722",
        green: "#386A56",
        blue: "#345C7D",
        amber: "#8E551E",
        soft: "#E7EEE9",
        card: "#FFFFFF",
        warn: "#F4E6D4",
      },
      fontFamily: {
        sans: ["var(--font-sans)", "ui-sans-serif", "system-ui", "sans-serif"],
        display: ["var(--font-display)", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      boxShadow: {
        sheet: "0 18px 40px rgba(34, 39, 34, 0.08)",
      },
    },
  },
  plugins: [],
};

export default config;
