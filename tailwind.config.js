/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#0056d2',
        secondary: '#ffffff',
      },
      animation: {
        'spin-slow': 'spin 8s linear infinite',
      },
      screens: {
        'xs': '475px',
        // Small phones: 320px-474px (default)
        // Large phones: 475px-639px (xs)
        // Tablets: 640px+ (sm)
      },
    },
  },
  plugins: [],
}
