import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        bg: "#0A0A0F",
        panel: "#11121A",
        accent: "#8B5CF6",
        accent2: "#3B82F6",
        muted: "#9CA3AF"
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
        mono: ["JetBrains Mono", "ui-monospace", "monospace"]
      },
      animation: {
        "blink": "blink 1s step-end infinite",
        "float": "float 6s ease-in-out infinite",
        "gradient": "gradient 8s ease infinite"
      },
      keyframes: {
        blink: { "50%": { opacity: "0" } },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-10px)" }
        },
        gradient: {
          "0%, 100%": { "background-position": "0% 50%" },
          "50%": { "background-position": "100% 50%" }
        }
      }
    }
  },
  plugins: []
};

export default config;
