import type { Config } from "tailwindcss";

export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        asturias: "#005EB8",
        bandera: "#FFD100",
        monte: "#2E7D32",
        cantabrico: "#0F4C5C",
        crema: "#F7F5EF",
        pizarra: "#2B2B2B",
      },
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      boxShadow: {
        soft: "0 20px 45px rgba(15, 76, 92, 0.12)",
      },
    },
  },
  plugins: [],
} satisfies Config;
