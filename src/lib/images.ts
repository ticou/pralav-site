/**
 * Attributs d'image responsive, construits depuis le manifeste produit par
 * `scripts/build-image-sizes.sh`.
 *
 * On ne devine jamais l'existence d'une variante : une image de 720 px n'a pas
 * de version 800, et un `srcset` qui pointerait dessus donnerait une image
 * cassée sur les écrans qui la choisissent.
 */
import manifest from '../data/image-sizes.json';

type Entry = { width: number; height: number; variants: number[] };

const sizes = manifest as Record<string, Entry>;

export interface ResponsiveImage {
  src: string;
  srcset?: string;
  sizes?: string;
  width: number;
  height: number;
}

/**
 * @param src   Chemin public d'une image `.webp`, ex. `/images/bachi1.webp`.
 * @param sizesAttr Description de la largeur d'affichage, côté CSS.
 *                  Sans elle, le navigateur suppose 100vw et télécharge trop grand.
 */
export function responsive(src: string, sizesAttr: string): ResponsiveImage {
  const entry = sizes[src];

  /* Image absente du manifeste (ajoutée sans relancer le script) : on la sert
     telle quelle plutôt que de casser la page. */
  if (!entry) {
    return { src, width: 1080, height: 1080 };
  }

  if (entry.variants.length === 0) {
    return { src, width: entry.width, height: entry.height };
  }

  const base = src.replace(/\.webp$/, '');
  const srcset = [
    ...entry.variants.map((width) => `${base}-${width}.webp ${width}w`),
    `${src} ${entry.width}w`,
  ].join(', ');

  return {
    src,
    srcset,
    sizes: sizesAttr,
    width: entry.width,
    height: entry.height,
  };
}

/**
 * La plus petite variante disponible, pour les usages minuscules (vignettes de
 * galerie). Retombe sur l'original si aucune variante n'a été produite.
 */
export function smallest(src: string): string {
  const entry = sizes[src];
  if (!entry || entry.variants.length === 0) return src;

  const width = Math.min(...entry.variants);
  return `${src.replace(/\.webp$/, '')}-${width}.webp`;
}
