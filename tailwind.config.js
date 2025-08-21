/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: '#4CAF50', // Fresh green, like durian leaves
        secondary: '#FFC107', // Golden yellow, like durian flesh
        accent: '#795548', // Earthy brown, like durian trunk/seed
        neutral: '#333333', // Dark text
        'neutral-light': '#666666', // Lighter text
        background: '#F9F9F9', // Light background
        'background-dark': '#2C3E50', // Darker background for contrast sections
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'], // A modern, clean sans-serif font
        serif: ['Merriweather', 'serif'], // For headings or emphasis
      },
      backgroundImage: {
        'hero-gradient': 'linear-gradient(to right top, #4CAF50, #8BC34A)',
        'section-gradient': 'linear-gradient(to bottom, #F9F9F9, #E0E0E0)',
      },
    },
  },
  plugins: [],
};