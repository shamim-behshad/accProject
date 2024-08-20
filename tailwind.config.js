/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      keyframes: {
        shake: {
          '0%': { transform: 'translateX(-10px)' },
          '25%': { transform: 'translateX(10px)' },
          '50%': { transform: 'translateX(-10px)' },
          '75%': { transform: 'translateX(10px)' },
          '100%': { transform: 'translateX(0)' },
        },
        zoomInOut: {
          '0%, 100%': { transform: 'scale(1)' },
          '50%': { transform: 'scale(1.2)' },
        },
      },
      animation: {
        shake: 'shake 0.6s ease-in-out',
        zoomInOut: 'zoomInOut 3s infinite',
      },
      colors: {
        primary: '#071952', // Add your custom color here
      },
    },
  },
  plugins: [],
}