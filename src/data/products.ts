/**
 * Source unique des produits Sup Délices.
 * Les pages (accueil, catalogue, fiche produit) lisent toutes ce fichier :
 * un prix ou un conditionnement ne se corrige qu'à un seul endroit.
 *
 * Les chemins d'images sont en .jpeg — ce sont eux qui partent dans les
 * balises Open Graph et le JSON-LD. `displayImages()` renvoie les .webp
 * correspondants pour l'affichage.
 */

export interface Review {
  name: string;
  rating: number;
  comment: string;
}

export interface Product {
  id: string;
  name: string;
  category: string;
  /** Conditionnement, ex. « Lot de 10 sachets ». Factuel, affiché partout. */
  packaging: string;
  /**
   * Nombre de sachets contenus. Sert au prix unitaire — c'est lui qui rend
   * deux formats comparables : 900 F les 10 sachets contre 10 000 F les 120,
   * personne ne fait la division de tête.
   */
  units: number;
  /**
   * Regroupe les formats d'un même produit (chapelet / paquet), pour proposer
   * le passage au format supérieur. Un produit sans jumeau n'en a pas besoin.
   */
  family?: string;
  /** Une ligne de caractère produit, pour les cartes. */
  tagline: string;
  /** Texte long, fiche produit uniquement. */
  description: string;
  price: number;
  originalPrice: number;
  images: string[];
  details: string[];
  reviews: Review[];
  /** Mis en avant sur la page d'accueil. */
  featured?: boolean;
}

export const products: Product[] = [
  {
    id: 'sup-bachi-chapelet',
    name: 'Sup Bachi Chapelet',
    category: 'Couscous',
    packaging: 'Lot de 10 sachets',
    units: 10,
    family: 'bachi',
    tagline: 'Couscous de mil & sucre, le vrai goût du mil.',
    description:
      "Le vrai goût du couscous au mil. Couscous de mil & sucre, 100% naturel. Notre Sup Bachi est préparé avec les meilleurs grains de mil sélectionnés avec soin pour vous offrir un petit-déjeuner sain et énergétique.",
    price: 900,
    originalPrice: 1000,
    images: [
      '/images/bachi1.jpeg',
      '/images/bachi2.jpeg',
      '/images/bachi3.jpeg',
      '/images/bachi4.jpeg',
      '/images/bachi5.jpeg',
    ],
    details: [
      'Lot de 10 sachets de Sup Bachi',
      '100% naturel',
      'Riche en nutriments',
      'Sans conservateurs',
      'Préparation facile',
    ],
    reviews: [
      { name: 'Coulibaly A.', rating: 5, comment: "Sup Bachi c'est trop doux" },
    ],
    featured: true,
  },
  {
    id: 'sup-bachi-paquet',
    name: 'Sup Bachi Paquet',
    category: 'Couscous',
    packaging: 'Paquet de 12 chapelets (120 sachets)',
    units: 120,
    family: 'bachi',
    tagline: 'Le format famille, pour ne jamais en manquer.',
    description:
      "Le vrai goût du couscous au mil. Couscous de mil & sucre, 100% naturel. Notre Sup Bachi est préparé avec les meilleurs grains de mil sélectionnés avec soin pour vous offrir un petit-déjeuner sain et énergétique.",
    price: 10000,
    originalPrice: 12000,
    images: [
      '/images/bachi1.jpeg',
      '/images/bachi2.jpeg',
      '/images/bachi3.jpeg',
      '/images/bachi4.jpeg',
      '/images/bachi5.jpeg',
    ],
    details: [
      'Paquet de 12 chapelets (120 sachets)',
      '100% naturel',
      'Riche en nutriments',
      'Sans conservateurs',
      'Préparation facile',
    ],
    reviews: [
      { name: 'Coulibaly A.', rating: 5, comment: "Sup Bachi c'est trop doux" },
    ],
  },
  {
    id: 'sup-cereale-chapelet',
    name: 'Sup Céréale Chapelet',
    category: 'Céréales',
    packaging: 'Lot de 10 sachets',
    units: 10,
    family: 'cereale',
    tagline: 'Céréale de maïs, pour un petit-déjeuner équilibré.',
    description:
      "Céréale à base de maïs, 100% naturel. Nos céréales sont préparées selon des méthodes traditionnelles pour préserver tous les nutriments et vous offrir un petit-déjeuner équilibré.",
    price: 900,
    originalPrice: 1000,
    images: ['/images/cereale1.jpeg', '/images/all1.jpeg', '/images/all2.jpeg'],
    details: [
      'Lot de 10 sachets de Sup Céréale',
      '100% naturel',
      'Riche en vitamines',
      'Sans sucres ajoutés',
      'Idéal pour le petit-déjeuner',
    ],
    reviews: [{ name: 'Paul R.', rating: 5, comment: 'Mes enfants adorent !' }],
    featured: true,
  },
  {
    id: 'sup-cereale-paquet',
    name: 'Sup Céréale Paquet',
    category: 'Céréales',
    packaging: 'Paquet de 12 chapelets (120 sachets)',
    units: 120,
    family: 'cereale',
    tagline: 'Le format famille, à partager au petit-déjeuner.',
    description:
      "Céréale à base de maïs, 100% naturel. Nos céréales sont préparées selon des méthodes traditionnelles pour préserver tous les nutriments et vous offrir un petit-déjeuner équilibré.",
    price: 10000,
    originalPrice: 12000,
    images: ['/images/cereale1.jpeg', '/images/all1.jpeg', '/images/all2.jpeg'],
    details: [
      'Paquet de 12 chapelets (120 sachets)',
      '100% naturel',
      'Riche en vitamines',
      'Sans sucres ajoutés',
      'Idéal pour le petit-déjeuner',
    ],
    reviews: [{ name: 'Paul R.', rating: 5, comment: 'Mes enfants adorent !' }],
  },
  {
    id: 'sup-the-carton',
    name: 'Sup Thé Carton',
    category: 'Boissons',
    packaging: 'Carton de 25 sachets',
    units: 25,
    tagline: 'Thé Sougban, pure saveur pour une vie saine.',
    description:
      "Thé Sougban - Pure saveur et une vie saine ! Notre thé traditionnel est composé d'ingrédients naturels sélectionnés pour leurs bienfaits et leur goût unique.",
    price: 500,
    originalPrice: 625,
    images: ['/images/the1.jpeg'],
    details: [
      'Carton de 25 sachets',
      '100% naturel',
      '25 sachets par boîte',
      'Riche en antioxydants',
      'Saveur authentique',
    ],
    reviews: [],
  },
  {
    id: 'sup-couscous-paquet',
    name: 'Sup Couscous Paquet',
    category: 'Couscous',
    packaging: 'Paquet de 50 sachets',
    units: 50,
    tagline: 'Couscous de maïs, très doux.',
    description:
      "Couscous au maïs, très doux. Notre Sup Couscous est fabriqué à partir de maïs soigneusement sélectionné pour vous offrir un goût authentique et une texture parfaite.",
    price: 2000,
    originalPrice: 2500,
    images: [
      '/images/couscous1.jpeg',
      '/images/couscous2.jpeg',
      '/images/couscous3.jpeg',
      '/images/couscous4.jpeg',
      '/images/couscous5.jpeg',
    ],
    details: [
      'Paquet de 50 sachets',
      '100% naturel',
      'Très doux',
      'Riche en fibres',
      'Préparation rapide',
    ],
    reviews: [
      { name: 'Sophie M.', rating: 5, comment: 'Parfait pour le petit-déjeuner !' },
    ],
    featured: true,
  },
];

/** Frais de livraison Abidjan, et seuil de gratuité. */
export const DELIVERY_FEE = 1000;
export const FREE_DELIVERY_THRESHOLD = 15000;

export const categories = [...new Set(products.map((p) => p.category))];

export const featuredProducts = products.filter((p) => p.featured);

export function getProduct(id: string): Product | undefined {
  return products.find((p) => p.id === id);
}

/** Version .webp d'un chemin d'image, pour l'affichage. */
export function webp(path: string): string {
  return path.replace(/\.(jpeg|jpg)$/i, '.webp');
}

/** Toutes les images d'un produit en .webp. */
export function displayImages(product: Product): string[] {
  return product.images.map(webp);
}

/** Vignette de carte : la première image, en .webp. */
export function cardImage(product: Product): string {
  return webp(product.images[0]);
}

export function discountPercent(product: Product): number {
  return Math.round(
    ((product.originalPrice - product.price) / product.originalPrice) * 100
  );
}

export function savings(product: Product): number {
  return product.originalPrice - product.price;
}

/** Prix d'un sachet, arrondi au franc. Le XOF n'a pas de décimales. */
export function unitPrice(product: Product): number {
  return Math.round(product.price / product.units);
}

/**
 * Le format supérieur du même produit, s'il existe : le paquet quand on
 * regarde le chapelet. Sert à proposer le passage au grand format.
 */
export function biggerPack(product: Product): Product | undefined {
  if (!product.family) return undefined;
  return products.find(
    (other) => other.family === product.family && other.units > product.units
  );
}

/**
 * Ce que fait gagner le passage au grand format : combien coûterait la même
 * quantité achetée en petits formats, et l'écart avec le prix du paquet.
 */
export function packSavings(small: Product, big: Product) {
  const packsNeeded = big.units / small.units;
  const priceIfSmall = packsNeeded * small.price;
  const saved = priceIfSmall - big.price;
  return {
    packsNeeded,
    priceIfSmall,
    saved,
    percent: Math.round((saved / priceIfSmall) * 100),
  };
}

/** Format monétaire XOF — pas de décimales, espace insécable fine. */
export function formatXOF(amount: number): string {
  return `${amount.toLocaleString('fr-FR').replace(/ | /g, ' ')} FCFA`;
}

/** Charge utile stockée dans le panier (localStorage). */
export function cartPayload(product: Product) {
  return {
    id: product.id,
    name: product.name,
    price: product.price,
    image: cardImage(product),
    category: product.category,
  };
}
