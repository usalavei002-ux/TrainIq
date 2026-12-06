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
    'bg-green-500',
    'bg-red-500',
    'bg-yellow-500',
  ],
};

export default config;