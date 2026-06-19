/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx}",
    "./components/**/*.{js,jsx}",
    "./lib/**/*.{js,jsx}"
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ["var(--font-playfair)", "serif"],
        sans: ["var(--font-nunito)", "system-ui", "sans-serif"]
      },
      colors: {
        ivory: "#fffaf0",
        cream: "#f8ecd9",
        blush: "#f8d9df",
        rose: "#b76e79",
        chocolate: "#382018",
        cocoa: "#5b3328",
        gold: "#d5a650"
      },
      boxShadow: {
        soft: "0 24px 70px rgba(56, 32, 24, 0.12)",
        glow: "0 18px 50px rgba(183, 110, 121, 0.22)"
      }
    }
  },
  plugins: []
};
