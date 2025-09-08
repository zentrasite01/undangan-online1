/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
    theme: {
      extend: {
        
        fontFamily: {
            poppins: ['Poppins', 'sans-serif'],
            vibes: ['Great Vibes', 'cursive'],
        },
        colors: {
            'brown1': '#8B5E3C',
            'brown2': '#6E4528',
            'brown3': '#4A2C18',
            'brown4': '#2C1B0C',
        },
      },
    },
  plugins: [],
};
