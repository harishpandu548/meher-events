import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Black-and-gold theme. "ivory" keeps its original light value — it now serves
        // only as light text/accents on the dark page, never as a background (that's
        // "ink"). "espresso" also keeps its original dark value, since it still works as
        // dark text on solid gold and as photo-darkening overlays.
        ink: "#0D0B08",
        ivory: "#FFF9F0",
        champagne: "#17130B",
        surface: "#141009",
        gold: {
          DEFAULT: "#D4AF37",
          secondary: "#B88A44",
          dark: "#9C702B",
          light: "#F5DFA0",
        },
        espresso: "#322B24",
        muted: "#A89C89",
        line: "#2E2819",
        wine: "#7A1C3A",
        sapphire: "#1F6FA8",
      },
      fontFamily: {
        display: ["var(--font-display)", "serif"],
        body: ["var(--font-body)", "sans-serif"],
      },
      letterSpacing: {
        widest2: "0.35em",
      },
      backgroundImage: {
        "gold-sheen":
          "linear-gradient(135deg, #9C702B 0%, #D4AF37 25%, #F5DFA0 50%, #D4AF37 75%, #9C702B 100%)",
        "stage-glow":
          "radial-gradient(60% 60% at 50% 30%, rgba(212,175,55,0.14) 0%, rgba(255,249,240,0) 70%)",
      },
      animation: {
        "fade-up": "fadeUp 0.8s cubic-bezier(0.16,1,0.3,1) both",
        "fade-down": "fadeDown 0.6s cubic-bezier(0.16,1,0.3,1) both",
        nudge: "nudge 1.8s ease-in-out infinite",
        shimmer: "shimmer 3.5s linear infinite",
        "pulse-slow": "pulseSlow 4s ease-in-out infinite",
      },
      keyframes: {
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(24px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        fadeDown: {
          "0%": { opacity: "0", transform: "translateY(-24px)" },
          "100%": { opacity: "1", transform: "none" },
        },
        nudge: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(8px)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "0% 50%" },
          "100%": { backgroundPosition: "200% 50%" },
        },
        pulseSlow: {
          "0%, 100%": { opacity: "0.6" },
          "50%": { opacity: "1" },
        },
      },
      transitionTimingFunction: {
        cinematic: "cubic-bezier(0.16,1,0.3,1)",
      },
    },
  },
  plugins: [],
};

export default config;
