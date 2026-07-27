/**
 * Passage de témoin entre le panier et la page de confirmation.
 *
 * `sessionStorage` plutôt que l'URL : le détail d'une commande n'a pas à
 * transiter dans une adresse partageable ni à finir dans l'historique. Plutôt
 * que `localStorage` : la donnée disparaît à la fermeture de l'onglet, ce qui
 * est la bonne durée de vie pour un récapitulatif.
 */
import type { CartItem } from './cart';

export const LAST_ORDER_KEY = 'sup:last-order';

export interface StoredOrder {
  reference: string;
  commune: string;
  items: CartItem[];
  subtotal: number;
  deliveryFee: number;
  total: number;
  /** Passe à true une fois l'événement Purchase envoyé, pour ne pas le doubler. */
  tracked?: boolean;
}

/**
 * Référence courte et lisible au téléphone : « SD-8F3K2 ».
 * Elle n'a pas à être unique au monde — juste à distinguer deux commandes du
 * jour quand un client rappelle. La numérotation qui fait foi reste celle du
 * back-office.
 */
export function makeOrderReference(): string {
  const stamp = Date.now().toString(36).toUpperCase().slice(-5);
  return `SD-${stamp}`;
}

export function saveOrder(order: StoredOrder): void {
  try {
    sessionStorage.setItem(LAST_ORDER_KEY, JSON.stringify(order));
  } catch {
    /* Navigation privée, quota plein : la commande est déjà partie au serveur,
       on ne bloque pas le client pour un récapitulatif. */
  }
}
