/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    colors: {
      'primary': 'rgb(0 0 0)',
      'secondary': 'rgb(10 10 10)',
      'tertiary': 'rgb(18 18 18)',
      'text-primary': 'rgb(255 255 255)',
      'text-secondary': 'rgb(176 176 176)',
      'text-muted': 'rgb(102 102 102)',
      'accent-primary': 'rgb(0 245 255)',
      'accent-secondary': 'rgb(138 43 226)',
      'accent-success': 'rgb(0 255 65)',
      'border': 'rgb(26 26 26)',
      'border-accent': 'rgb(0 245 255 / 0.3)',
      'muted': 'rgb(102 102 102)',
    },
    spacing: {
      '0': '0',
      '0.5': '0.125rem',
      '1': '0.25rem',
      '2': '0.5rem',
      '3': '0.75rem',
      '4': '1rem',
      '5': '1.25rem',
      '6': '1.5rem',
      '8': '2rem',
      '10': '2.5rem',
      '12': '3rem',
      '16': '4rem',
      '20': '5rem',
      '24': '6rem',
      '32': '8rem',
      '40': '10rem',
      '48': '12rem',
      '52': '13rem',
      '60': '15rem',
      '72': '18rem',
      '80': '20rem',
      '96': '24rem',
    },
    extend: {
      boxShadow: {
        'accent-glow': '0 0 20px rgb(0 245 255 / 0.2)',
        'accent-sm': '0 0 10px rgb(0 245 255 / 0.1)',
      },
      keyframes: {
        fadeInUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        fadeInUp: 'fadeInUp 0.6s ease-out forwards',
      },
    },
  },
};


