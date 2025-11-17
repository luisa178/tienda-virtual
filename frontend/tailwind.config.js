/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        sarga: {
          dark: "#1E1E1E",
          gold: "#D4A017",
          beige: "#FBF8F5",     
          card: "#FFFFFF",      
          border: "#DEDEDE",    
          switch: "#E3D9C3",    
          active: "#A0522D",    
          accent: "#A0522D", 
        },
      },
    },
  },
  plugins: [],
}

