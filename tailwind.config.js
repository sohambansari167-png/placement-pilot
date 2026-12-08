/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#080d1b",
        panel: "#11182a",
        line: "#202a40",
        muted: "#8792aa",
        accent: "#8b7cff",
        mint: "#6ee7c2",
      },
      boxShadow: {
        glow: "0 0 70px rgba(111, 92, 255, 0.18)",
      },
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};
