import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: "#B7E269",
          50: "#F5FBEA",
          100: "#EAF7D5",
          200: "#DBF2B4",
          300: "#CCEC93",
          400: "#C1E77E",
          500: "#B7E269",
          600: "#9DCB47",
          700: "#7DA637",
          800: "#5F7E2A",
          900: "#465D1F",
        },
        secondary: {
          DEFAULT: "#FFD8B5",
          100: "#FFF3E8",
          300: "#FFE5CC",
          500: "#FFD8B5",
          700: "#F0B37E",
        },
        accent: "#EAF7D5",
        ink: "#222222",
        success: "#6FCF97",
        borderc: "#EEEEEE",
      },
      fontFamily: {
        sans: ["var(--font-jakarta)", "system-ui", "sans-serif"],
      },
      spacing: {
        "18": "4.5rem",
        "22": "5.5rem",
      },
      borderRadius: {
        xl2: "20px",
        xl3: "24px",
      },
      boxShadow: {
        soft: "0 4px 24px -4px rgba(34,34,34,0.08)",
        card: "0 8px 30px -8px rgba(34,34,34,0.12)",
        lift: "0 20px 40px -12px rgba(34,34,34,0.18)",
        glow: "0 0 0 1px rgba(183,226,105,0.35), 0 8px 30px -6px rgba(183,226,105,0.45)",
      },
      backgroundImage: {
        "hero-gradient":
          "radial-gradient(120% 120% at 50% 0%, #F5FBEA 0%, #FFFFFF 55%, #FFF3E8 100%)",
        "cta-gradient": "linear-gradient(135deg, #B7E269 0%, #9DCB47 100%)",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-14px)" },
        },
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
      },
      animation: {
        float: "float 5s ease-in-out infinite",
        marquee: "marquee 28s linear infinite",
      },
    },
  },
  plugins: [],
};

export default config;
