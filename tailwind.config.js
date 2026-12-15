/** @type {import('tailwindcss').Config} */
// Tailwind supplies the CSS reset and the odd utility. The design itself,
// including colours for both themes, lives in src/index.css.
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: { extend: {} },
  plugins: [],
};
