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
        background: "var(--background)",
        foreground: "var(--foreground)",
        brand: {
          50: "#f0fdf4", // emerald-50
          100: "#dcfce7", // emerald-100
          200: "#bbf7d0", // emerald-200
          300: "#86efac", // emerald-300
          400: "#4ade80", // emerald-400
          500: "#10b981", // emerald-500 (Primary Green)
          600: "#059669", // emerald-600 (Darker Green)
          700: "#047857", // emerald-700
          800: "#065f46", // emerald-800
          900: "#064e3b", // emerald-900 (Deep Forest Green)
          darkGreen: "#0B6B2E",
        },
        accent: {
          light: "#fefcbf", // yellow-100 (gold accents)
          DEFAULT: "#eab308", // yellow-500
          dark: "#a16207", // yellow-700
        }
      },
      fontFamily: {
        sans: ["var(--font-inter)", "sans-serif"],
        heading: ["var(--font-outfit)", "sans-serif"],
      },
      animation: {
        "pulse-slow": "pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite",
      }
    },
  },
  plugins: [],
};
export default config;

