/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: 'hsl(240, 10%, 3.9%)',
        text: 'hsl(0, 0%, 98%)',
        error: 'hsl(0, 72%, 51%)',
        accent: 'hsl(142, 76%, 36%)',
        border: 'hsl(240, 4%, 16%)',
        primary: 'hsl(262, 83%, 58%)',
        success: 'hsl(142, 76%, 36%)',
        surface: 'hsl(240, 5%, 11%)',
        warning: 'hsl(38, 92%, 50%)',
        textMuted: 'hsl(240, 5%, 64%)',
        accentHover: 'hsl(142, 76%, 28%)',
        primaryHover: 'hsl(262, 83%, 48%)',
        surfaceHover: 'hsl(240, 5%, 15%)',
      },
      borderRadius: {
        'lg': '20px',
        'md': '12px',
        'sm': '6px',
        'full': '9999px',
      },
      boxShadow: {
        'card': '0 4px 16px hsla(240, 10%, 3%, 0.4)',
        'button': '0 2px 8px hsla(262, 83%, 58%, 0.3)',
        'cardHover': '0 8px 32px hsla(240, 10%, 3%, 0.6)',
      },
      spacing: {
        'xs': '4px',
        'sm': '8px',
        'md': '16px',
        'lg': '24px',
        'xl': '40px',
        '2xl': '64px',
      },
      animation: {
        'fade-in': 'fadeIn 0.25s cubic-bezier(0.22, 1, 0.36, 1)',
        'slide-up': 'slideUp 0.25s cubic-bezier(0.22, 1, 0.36, 1)',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
}