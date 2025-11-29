/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#FAA533', // Naranja principal
        secondary: '#EF7722', // Naranja secundario
        accent: '#0BA6DF', // Azul
        neutral: '#EBEBEB', // Gris
      },
      fontFamily: {
        'sans': ['Poppins', 'system-ui', 'sans-serif'], // Font principal para texto
        'display': ['Righteous', 'Poppins', 'sans-serif'], // Font para títulos
      },
    },
  },
  plugins: [],
}

