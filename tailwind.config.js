/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary:   "#111111",
        accent:    "#FF6800",
        bgLight:   "#FFFFFF",
        textDark:  "#333333",
        textGray:  "#666666",
        border:    "#E5E5E5",
        bgSection: "#F8F8F8",
      },
      fontFamily: {
        heading: ["Poppins", "sans-serif"],
        body:    ["Inter",   "sans-serif"],
      },
      boxShadow: {
        card:  "0 2px 12px rgba(0,0,0,0.08)",
        cardHover: "0 8px 28px rgba(0,0,0,0.14)",
      },
    },
  },
  plugins: [],
}
