/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    colors: {
      green: {
        50: '#E8F5E9',
        100: '#D8EEE0',
        200: '#B9DEC8',
        300: '#8FC8A8',
        400: '#5EAA81',
        500: '#2E8B57',
        600: '#267349',
        700: '#1F5E3D',
        800: '#17452D',
        900: '#0F2E1E',
      },
      white: '#ffffff',
      gray: {
        50: '#f9fafb',
        100: '#f3f4f6',
        200: '#e5e7eb',
        300: '#d1d5db',
        400: '#9ca3af',
        500: '#6B7280',
        600: '#4b5563',
        700: '#374151',
        800: '#1F2937',
        900: '#111827',
      },
      black: '#000000',
    },
    fontFamily: {
      sans: ['DM Sans', 'system-ui', 'sans-serif'],
      serif: ['Lora', 'serif'],
    },
    extend: {
      borderRadius: {
        sm: '8px',
        md: '8px',
        lg: '8px',
        xl: '8px',
        '2xl': '8px',
        '3xl': '8px',
      },
      boxShadow: {
        sm: '0 1px 3px rgba(31, 41, 55, .06)',
        md: '0 8px 24px rgba(31, 41, 55, .08)',
        lg: '0 16px 40px rgba(31, 41, 55, .10)',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-8px)' },
        },
        pulse: {
          '0%, 100%': { boxShadow: '0 0 0 0 rgba(46, 139, 87, 0.5)' },
          '50%': { boxShadow: '0 0 0 6px rgba(46, 139, 87, 0)' },
        },
      },
      animation: {
        float: 'float 3s ease-in-out infinite',
        pulse: 'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
    },
  },
  plugins: [],
};
