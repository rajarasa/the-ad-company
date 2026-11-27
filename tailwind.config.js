/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"DM Sans"', 'sans-serif'],
        display: ['"Plus Jakarta Sans"', '"DM Sans"', 'sans-serif'],
      },
      colors: {
        brand: {
          orange: '#F37021',
          amber: '#F58020',
          charcoal: '#555555',
          muted: '#606060',
          dark: '#1E1E1E',
        },
      },
    },
  },
  plugins: [],
};
