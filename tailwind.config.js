/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx}",
    "./components/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        paper: "#EEF1F3",
        "paper-alt": "#E4E9EC",
        card: "#F7F9FA",
        ink: "#10151F",
        "ink-soft": "#535D6E",
        "ink-faint": "#8B94A3",
        signal: "#E85C2B",
        "signal-dark": "#B8451D",
        trace: "#1B9A87",
      },
      fontFamily: {
        display: ['"Space Grotesk"', "sans-serif"],
        mono: ['"JetBrains Mono"', "monospace"],
        sans: ['"IBM Plex Sans"', "sans-serif"],
      },
    },
  },
  plugins: [],
};