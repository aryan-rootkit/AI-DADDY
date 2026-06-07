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
        background: "#050505",
        gold: {
          DEFAULT: "#FFD700",
          light: "#F5C542",
          dark: "#C9A227",
        },
        base: {
          DEFAULT: "#0052FF",
          light: "#3B7FFF",
          dark: "#0039B3",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
      },
      backgroundImage: {
        "gold-gradient": "linear-gradient(135deg, #FFD700 0%, #F5C542 50%, #FFD700 100%)",
        "gold-radial": "radial-gradient(ellipse at center, rgba(255,215,0,0.15) 0%, transparent 70%)",
        "base-radial": "radial-gradient(ellipse at center, rgba(0,82,255,0.1) 0%, transparent 70%)",
      },
      animation: {
        "pulse-glow": "pulse-glow 3s ease-in-out infinite",
        "float": "float 6s ease-in-out infinite",
        "shimmer": "shimmer 3s linear infinite",
      },
      keyframes: {
        "pulse-glow": {
          "0%, 100%": { opacity: "0.4" },
          "50%": { opacity: "1" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-20px)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
      },
      boxShadow: {
        gold: "0 0 30px rgba(255, 215, 0, 0.3)",
        "gold-lg": "0 0 60px rgba(255, 215, 0, 0.4)",
        glass: "0 8px 32px rgba(0, 0, 0, 0.4)",
      },
    },
  },
  plugins: [],
};

export default config;
