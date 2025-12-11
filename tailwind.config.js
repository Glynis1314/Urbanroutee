/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#7C3AED",    // Deep Purple
        secondary: "#0D0D0D",  // Rich Black
        accent: "#A78BFA",     // Light Purple
        dark: "#1A1A1A",       // Soft Black/Grey
      },
      backgroundImage: {
        'hero-gradient': "linear-gradient(135deg, #0D0D0D 0%, #4C1D95 50%, #0D0D0D 100%)",
      },
    },
  },
  plugins: [],
};
