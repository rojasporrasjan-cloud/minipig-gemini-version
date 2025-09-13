/** @type {import('tailwindcss').Config} */
const { fontFamily } = require('tailwindcss/defaultTheme');

module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: '#F4F1EA',
        'text-primary': '#2B2A28',
        'text-muted': '#6B625B',
        accent: '#8B5E34',
        'accent-hover': '#6F4421',
        surface: '#FFFFFF',
        'surface-border': '#E7E1DA',
        'brand-pink': {
          DEFAULT: '#d63384',
          light: '#f7d9e8',
          dark: '#b3256b'
        }
      },
      fontFamily: {
        sans: ['var(--font-poppins)', ...fontFamily.sans],
        heading: ['var(--font-nunito)', ...fontFamily.sans],
      },
    },
  },
  plugins: [],
};