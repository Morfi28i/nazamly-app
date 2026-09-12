/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        silver: '#BFACAA',
        black: '#02020A',
        prussian: '#05204A',
        wisteria: '#B497D6',
        lavender: '#E1E2EF',
        bg: 'var(--bg)',
        surface: 'var(--surface)',
        ink: 'var(--ink)',
        accent: 'var(--accent)',
      },
      fontFamily: {
        sans: ['var(--font-tajawal)', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
