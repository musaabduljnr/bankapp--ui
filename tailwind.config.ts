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
          navy: "#0A0D14",
          crimson: "#E53935",
          canvas: "#F5F7FA",
          border: "#EEF0F3",
          slate: "#64748B",
          green: "#00A86B",
          mint: "#E6F9F1",
        },
      },
      fontFamily: {
        sans: ["Manrope", "Avenir Next", "Segoe UI", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      boxShadow: {
        card: "0 8px 24px -14px rgb(15 23 42 / 0.12)",
        cardHover: "0 16px 32px -18px rgb(15 23 42 / 0.18)",
        device: "0 24px 64px -24px rgb(15 23 42 / 0.22)",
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
