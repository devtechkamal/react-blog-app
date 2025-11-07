/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: {
          50: "#e5f4ff",
          100: "#cfebff",
          200: "#a9d7ff",
          300: "#75b9ff",
          400: "#3f89ff",
          500: "#145aff",
          600: "#0043ff",
          700: "#0044ff",
          800: "#003de3",
          900: "#00249c",
          950: "#001466",
        },
        secondary: {
          50: "#fff0fa",
          100: "#ffe3f8",
          200: "#ffc6f1",
          300: "#ff98e3",
          400: "#ff58ce",
          500: "#ff27b6",
          600: "#ff0094",
          700: "#df0075",
          800: "#b80061",
          900: "#980353",
          950: "#5f002e",
        },
      },
    },
  },
  plugins: [],
};
