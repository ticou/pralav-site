/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        'primary': '#E8232B',
        'primary-dark': '#C2151C',
        'secondary': '#57bfed',
        'accent': '#F7A81B',
        'accent-ink': '#4A2E00',
        'success': '#1E8A54',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      }
    },
  },
  plugins: [
  ],
}