import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        void: "#0E0E0E",
        surface: "#121212",
        prism: {
          yellow: "#F3E68F",
          pink: "#EFA9B6",
          cyan: "#4AF2EA",
        },
        zinc: {
          400: "#A1A1AA",
        },
      },
      boxShadow: {
        neon: "0 0 40px rgba(74, 242, 234, 0.35)",
        glow: "0 0 40px rgba(243, 230, 143, 0.4)",
      },
      borderColor: {
        glass: "rgba(255, 255, 255, 0.08)",
      },
      backgroundImage: {
        "noise-texture":
          "radial-gradient(circle at 20% 20%, rgba(74, 242, 234, 0.08), transparent 55%), radial-gradient(circle at 80% 10%, rgba(239, 169, 182, 0.08), transparent 45%), radial-gradient(circle at 50% 80%, rgba(243, 230, 143, 0.07), transparent 50%)",
      },
      fontFamily: {
        sans: ["var(--font-geist-sans)"],
      },
      backdropBlur: {
        hint: "2px",
      },
    },
  },
  plugins: [],
};

export default config;
