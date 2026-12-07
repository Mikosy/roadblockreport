import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        jrb: {
          50: '#ECFDF3',
          100: '#D1FAE5',
          200: '#A7F3D0',
          500: '#10B981',
          600: '#0A7B3E',
          700: '#065A2D',
          800: '#054623',
          900: '#033018',
        },
      },
    },
  },
  plugins: [],
};

export default config;