/** @type {import('tailwindcss').Config} */
export default {
    content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
    theme: {
      extend: {
        colors: {
          zimbabwe: {
            green: '#008751',
            yellow: '#FFCD00',
            red: '#DC143C',
            black: '#000000',
          }
        },
        animation: {
          'bounce-slow': 'bounce 2s infinite',
          'pulse-slow': 'pulse 3s infinite',
        },
        boxShadow: {
          '3xl': '0 35px 60px -12px rgba(0, 0, 0, 0.25)',
        }
      },
    },
    plugins: [],
  };
  