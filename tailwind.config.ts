import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        ink: "#05070f",
        cloud: "#f8fbff",
        electric: "#57f5ff",
        signal: "#a8ff5f",
        ember: "#ff7a59"
      },
      boxShadow: {
        glow: "0 0 80px rgba(87, 245, 255, 0.18)"
      },
      backgroundImage: {
        grid: "linear-gradient(rgba(255,255,255,.06) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.06) 1px, transparent 1px)"
      }
    }
  },
  plugins: []
};

export default config;
