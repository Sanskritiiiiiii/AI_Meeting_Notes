import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./app/**/*.{js,ts,jsx,tsx}', './components/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      boxShadow: {
        glow: '0 0 40px rgba(56, 189, 248, 0.12)'
      },
      backgroundImage: {
        'radial-hero': 'radial-gradient(circle at top, rgba(14, 165, 233, 0.18), transparent 45%)'
      }
    }
  },
  plugins: []
};

export default config;
