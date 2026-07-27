/**
 * Compteur d'identifiants uniques pour le rendu.
 *
 * Le frontmatter d'un composant `.astro` est réexécuté à chaque rendu : on ne
 * peut donc pas y garder de compteur. Un module séparé, lui, n'est évalué
 * qu'une fois — son état survit d'un composant à l'autre.
 *
 * Sert aux `id` internes des SVG (`<pattern>`, `<clipPath>`…), qui doivent
 * être uniques dans un document sous peine de voir tous les `url(#…)` pointer
 * vers la première définition rencontrée.
 */
let counter = 0;

export function uid(prefix: string): string {
  counter += 1;
  return `${prefix}-${counter}`;
}
