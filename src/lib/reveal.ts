/**
 * Apparition à l'entrée dans l'écran.
 *
 * Deux garde-fous, parce qu'une animation ratée coûte plus cher que pas
 * d'animation du tout :
 *
 *  1. Le CSS ne masque un élément que si `js-reveal` est posé sur <html>.
 *     Sans JavaScript, tout reste visible — jamais de page blanche.
 *  2. `prefers-reduced-motion` coupe tout, y compris la mise en place.
 */

const SELECTOR = '[data-reveal]';

export function initReveal(): void {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const elements = Array.from(document.querySelectorAll<HTMLElement>(SELECTOR));
  if (elements.length === 0) return;

  if (reduced || !('IntersectionObserver' in window)) {
    elements.forEach((element) => element.classList.add('is-revealed'));
    return;
  }

  document.documentElement.classList.add('js-reveal');

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const element = entry.target as HTMLElement;

        /* Décalage en cascade au sein d'un même groupe : les cartes d'une
           grille arrivent l'une après l'autre, pas toutes d'un bloc. */
        const index = Number(element.dataset.revealIndex || 0);
        element.style.transitionDelay = `${Math.min(index, 6) * 70}ms`;
        element.classList.add('is-revealed');

        observer.unobserve(element);
      });
    },
    { rootMargin: '0px 0px -10% 0px', threshold: 0.05 }
  );

  elements.forEach((element) => observer.observe(element));
}
