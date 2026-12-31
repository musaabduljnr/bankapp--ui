import type { Config } from "tailwindcss"

const config: Config = {
  darkMode: "class",
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        bank: {
          navy: "#012169",
          crimson: "#E31837",
          canvas: "#F4F6F9",
          border: "#E2E8F0",
          slate: "#475569",
          green: "#10B981",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      boxShadow: {
        card: "0 1px 3px 0 rgb(0 0 0 / 0.08), 0 1px 2px -1px rgb(0 0 0 / 0.04)",
        cardHover: "0 4px 12px -1px rgb(0 0 0 / 0.08)",
        device: "0 20px 40px -8px rgb(0 0 0 / 0.16)",
      },
      borderRadius: {
        card: "1rem",
        button: "0.75rem",
        pill: "99px",
        device: "2rem",
      },
    },
    plugins: [],
  },
}

export default config
