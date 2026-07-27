/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        // Action et marque — le rouge ne sert qu'à ça, jamais en décor.
        'primary': '#E8232B',
        'primary-dark': '#C2151C',
        // Repris du sachet Sup Bachi.
        'secondary': '#57bfed',
        'secondary-pale': '#EDF7FC',
        // Promotions.
        'accent': '#F7A81B',
        'accent-ink': '#4A2E00',
        'accent-pale': '#FDF0D2',
        // Confiance : succès, livraison offerte, WhatsApp.
        'success': '#1E8A54',
        'success-pale': '#E6F3EC',
        // Neutres chauds.
        'cream': '#FCFAF6',
        'ink': '#2E1F18',
        'taupe': '#7C6656',
        'line': '#E9DECE',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['"Baloo 2"', 'Inter', 'system-ui', 'sans-serif'],
      }
    },
  },
  plugins: [
  ],
}