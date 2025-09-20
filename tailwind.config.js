/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: 'hsl(210 30% 98%)',
        text: 'hsl(210 40% 15%)',
        muted: 'hsl(210 40% 50%)',
        accent: 'hsl(170 80% 45%)',
        border: 'hsl(210 40% 90%)',
        primary: 'hsl(210 90% 50%)',
        surface: 'hsl(210 30% 100%)',
      },
      borderRadius: {
        'lg': '12px',
        'md': '8px',
        'sm': '4px',
      },
      boxShadow: {
        'card': '0 4px 12px hsla(210,40%,15%,0.08)',
      },
      spacing: {
        'lg': '24px',
        'md': '16px',
        'sm': '8px',
      },
    },
  },
  plugins: [],
}