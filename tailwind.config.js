/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        brand: { DEFAULT: "#0E6B53", deep: "#0A4D3C", soft: "#DDEFE6" },
        gold: { DEFAULT: "#F4A93C", soft: "#FDF0D9" },
        ink: "#14231F",
        paper: "#F5F7F4",
      },
      fontFamily: {
        display: ['"Bricolage Grotesque"', "sans-serif"],
        body: ["Figtree", "sans-serif"],
      },
      boxShadow: {
        glow: "0 18px 40px -16px rgba(14,107,83,0.55)",
        gold: "0 18px 40px -16px rgba(244,169,60,0.7)",
      },
    },
  },
  plugins: [],
};
