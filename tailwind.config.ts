import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        ink: "#050505",
        night: "#080B10",
        graphite: "#111318",
        steel: "#AEB4BE",
        soft: "#F4F4F2",
        gold: "#C9A967",
        wine: "#9E174C"
      },
      fontFamily: {
        sans: ["var(--font-inter)", "Inter", "sans-serif"],
        display: ["var(--font-cormorant)", "Cormorant Garamond", "serif"]
      },
      boxShadow: {
        premium: "0 30px 90px rgba(0, 0, 0, 0.45)",
        glow: "0 0 44px rgba(201, 169, 103, 0.14)"
      },
      backgroundImage: {
        "film-grain":
          "radial-gradient(circle at 20% 20%, rgba(255,255,255,.07) 0 1px, transparent 1px), radial-gradient(circle at 80% 10%, rgba(255,255,255,.04) 0 1px, transparent 1px)",
        "projector":
          "linear-gradient(110deg, rgba(244,244,242,.14), transparent 34%), radial-gradient(circle at 12% 18%, rgba(201,169,103,.18), transparent 30%)"
      }
    }
  },
  plugins: []
};

export default config;
