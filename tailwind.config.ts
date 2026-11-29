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
        paper: "#E9EEF5",
        ink: "#0C1222",
        muted: "#5A6578",
        line: "#C5D0DE",
        surface: "#FFFFFF",
        teal: "#0A7A72",
        "teal-deep": "#065F5A",
        signal: "#FF4D2E",
        mist: "#D7E2EF",
        night: "#10182A",
      },
      fontFamily: {
        sans: ["var(--font-sans)", "ui-sans-serif", "system-ui", "sans-serif"],
        display: ["var(--font-display)", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      boxShadow: {
        lift: "0 16px 40px rgba(12, 18, 34, 0.10)",
        frame: "0 24px 60px rgba(12, 18, 34, 0.14)",
      },
      backgroundImage: {
        grid: `linear-gradient(to right, rgba(12,18,34,0.045) 1px, transparent 1px),
               linear-gradient(to bottom, rgba(12,18,34,0.045) 1px, transparent 1px)`,
        aurora:
          "radial-gradient(ellipse 70% 55% at 90% -10%, rgba(10,122,114,0.18), transparent 55%), radial-gradient(ellipse 55% 45% at 0% 10%, rgba(255,77,46,0.10), transparent 50%), radial-gradient(ellipse 40% 30% at 50% 100%, rgba(16,24,42,0.06), transparent)",
      },
      backgroundSize: {
        grid: "28px 28px",
      },
      keyframes: {
        rise: {
          "0%": { opacity: "0", transform: "translateY(12px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        floaty: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-6px)" },
        },
      },
      animation: {
        rise: "rise 0.7s ease-out both",
        "rise-delay": "rise 0.7s ease-out 0.12s both",
        "rise-late": "rise 0.7s ease-out 0.24s both",
        floaty: "floaty 5s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
