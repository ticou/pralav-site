/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        // Action et marque — le rouge ne sert qu'à ça, jamais en décor.
        // Les prix et les chiffres sont en `ink` : seul ce qui est cliquable
        // est rouge, sinon le bouton perd son pouvoir d'attraction.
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
        'line-strong': '#D8C8B2',
      },
      fontFamily: {
        sans: ['"Inter Variable"', 'Inter', 'system-ui', 'sans-serif'],
        display: ['"Baloo 2"', 'Inter', 'system-ui', 'sans-serif'],
      },

      /* ---------------------------------------------------------------- */
      /* Échelle typographique — 3 crans de texte, 4 crans d'affichage.     */
      /* Une valeur arbitraire `text-[13px]` est désormais un bug de design.*/
      /* Les titres sont fluides (clamp) : plus de variantes responsive.    */
      /* ---------------------------------------------------------------- */
      fontSize: {
        'label': ['0.6875rem', { lineHeight: '1.45', letterSpacing: '0.11em' }], // 11px — surtitres
        'caption': ['0.8125rem', { lineHeight: '1.5' }],                          // 13px — mentions
        'body': ['0.9375rem', { lineHeight: '1.6' }],                             // 15px — texte courant
        'display-1': ['clamp(2.125rem, 1.15rem + 4.2vw, 3.5rem)', { lineHeight: '1.06', letterSpacing: '-0.02em' }], //  34 → 56
        'display-2': ['clamp(1.75rem, 1.25rem + 2.2vw, 2.75rem)', { lineHeight: '1.1', letterSpacing: '-0.015em' }], //  28 → 44
        'display-3': ['clamp(1.625rem, 1.4rem + 1vw, 2.25rem)', { lineHeight: '1.15', letterSpacing: '-0.01em' }],   //  26 → 36
        'display-4': ['1.25rem', { lineHeight: '1.3' }],                                                             //  20
      },

      /* Quatre rayons, nommés par usage. Plus de rounded-lg/xl/2xl mélangés. */
      borderRadius: {
        'chip': '8px',   // pastilles, badges, vignettes
        'btn': '10px',   // boutons, champs de formulaire
        'card': '16px',  // cartes
        'panel': '24px', // grands blocs, galerie
      },

      boxShadow: {
        'card': '0 1px 2px rgba(46, 31, 24, 0.04)',
        'lift': '0 12px 28px -12px rgba(46, 31, 24, 0.22)',
        'float': '0 10px 30px -6px rgba(30, 138, 84, 0.35)',
      },
    },
  },
  plugins: [],
}
