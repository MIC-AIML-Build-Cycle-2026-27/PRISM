import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        ink: "#17221f",
        sand: "#f4f0e8",
        moss: "#0f766e",
        clay: "#b45309",
        fog: "#6b7280"
      }
    }
  },
  plugins: []
};

export default config;
