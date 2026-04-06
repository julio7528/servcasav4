import type { Config } from 'tailwindcss'

export default {
  darkMode: 'class',
  content: [
    './app/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: '#0072CE',
        'primary-yellow': '#FFD100',
        'background-light': '#FFFFFF',
        'background-dark': '#121212',
        'surface-light': '#F8F9FA',
        'surface-dark': '#1E1E1E',
        'text-light': '#212529',
        'text-dark': '#E0E0E0',
        'text-muted-light': '#6C757D',
        'text-muted-dark': '#9E9E9E',
        'border-light': '#DEE2E6',
        'border-dark': '#424242',
      },
      fontFamily: {
        display: ['Roboto', 'sans-serif'],
      },
      borderRadius: {
        DEFAULT: '0.25rem',
        md: '0.375rem',
        lg: '0.5rem',
        xl: '0.75rem',
      }
    },
  },
  plugins: [require('@tailwindcss/forms'), require('@tailwindcss/typography')],
} satisfies Config
