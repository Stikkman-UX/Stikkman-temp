import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        "league-spartan": ["League Spartan", "serif"],
        aleo: ["Aleo", "serif"],
        "cabinet-normal": ["CabinetGrotesk-Regular", "sans-serif"],
        "cabinet-medium": ["CabinetGrotesk-Medium", "sans-serif"],
        "cabinet-bold": ["CabinetGrotesk-Bold", "sans-serif"],
        "cabinet-extrabold": ["CabinetGrotesk-Extrabold", "sans-serif"],
        caveat: ['"Caveat", cursive']
      },
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
      },
      animation: {
        "loop-scroll": "loop-scroll 20s linear infinite",
      },
      keyframes: {
        "loop-scroll": {
          from: { transform: "translateX(0)" },
          to: { transform: "translateX(-100%)" },
        },
      },
      animationPlayState: {
        paused: "paused",
        running: "running",
      },
    },
  },
  plugins: [
    function ({ addUtilities }: any) {
      addUtilities({
        ".paused-animation": {
          "animation-play-state": "paused",
        },
        ".running-animation": {
          "animation-play-state": "running",
        },
      });
    },
  ],
};
export default config;
