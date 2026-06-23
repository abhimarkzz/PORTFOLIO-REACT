/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          start: '#7c3aed',
          end: '#3b82f6',
        },
      },
      backgroundImage: {
        'brand-gradient': 'linear-gradient(135deg, #7c3aed 0%, #3b82f6 100%)',
        'page-gradient': 'radial-gradient(circle at 20% 20%, #1e1b4b 0%, #020617 60%)',
      },
    },
  },
  plugins: [],
}
