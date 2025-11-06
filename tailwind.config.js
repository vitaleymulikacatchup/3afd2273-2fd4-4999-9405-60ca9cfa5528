/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
    "./public/index.html"
  ],
  theme: {
    extend: {
      colors: {
        'dark-blue': '#0B1426',
        'navy': '#1A2332',
        'blue-gradient-start': '#1E40AF',
        'blue-gradient-end': '#3B82F6',
        'accent-blue': '#60A5FA',
        'text-gray': '#9CA3AF',
        'border-gray': '#374151'
      },
      backgroundImage: {
        'hero-gradient': 'radial-gradient(ellipse at center, rgba(30, 64, 175, 0.3) 0%, rgba(11, 20, 38, 1) 70%)',
        'card-gradient': 'linear-gradient(135deg, rgba(30, 64, 175, 0.1) 0%, rgba(11, 20, 38, 0.8) 100%)'
      },
      fontFamily: {
        'sans': ['Inter', 'system-ui', 'sans-serif']
      }
    }
  },
  plugins: []
}