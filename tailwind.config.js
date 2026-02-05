/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: {
          main: "#020010", // Deepest Indigo/Black
          card: "#0f0c29", // Dark Purple/Black Gradient base
        },
        primary: {
          DEFAULT: "#7c3aed", // Electric Purple
          accent: "#a855f7", // Bright Violet
        },
        text: {
          primary: "#FFFFFF",
          secondary: "#94a3b8", // Blue-ish Gray
        },
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'Inter', 'sans-serif'],
      },
      boxShadow: {
        'glow': '0 0 40px -10px rgba(124, 58, 237, 0.5)',
        'glow-lg': '0 20px 50px rgba(8, 112, 184, 0.7)',
        'glow-sm': '0 0 15px -5px rgba(124, 58, 237, 0.3)',
      },
      backgroundImage: {
        'spotlight-radial': 'radial-gradient(circle at top left, rgba(46, 16, 101, 0.5), transparent 40%)',
      }
    },
  },
  plugins: [],
}
