/** @type {import('tailwindcss').Config} */
const config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./node_modules/calendarkit-pro/**/*.{js,mjs}",
  ],
  safelist: [
    {
      pattern: /.*/,
    },
  ],
};

export default config;