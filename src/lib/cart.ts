/**
 * Panier partagé — une seule implémentation pour toutes les pages.
 * L'état vit dans localStorage sous la clé `cart`.
 */

import Toastify from 'toastify-js';

export interface CartItem {
  id: string;
  name: string;
  price: number;
  image: string;
  category?: string;
  quantity: number;
}

declare global {
  interface Window {
    fbq?: (...args: any[]) => void;
  }
}

const KEY = 'cart';

/** Événement émis à chaque mutation, pour que l'UI de la page se resynchronise. */
export const CART_CHANGED = 'cart:changed';

/**
 * Émis uniquement lors d'un ajout volontaire — pas quand on change une
 * quantité. C'est ce qui déclenche l'ouverture du mini-panier : le rouvrir à
 * chaque « + » alors qu'il est déjà ouvert n'aurait aucun sens.
 */
export const CART_ADDED = 'cart:added';

export function getCart(): CartItem[] {
  try {
    const raw = JSON.parse(localStorage.getItem(KEY) || '[]');
    return Array.isArray(raw) ? raw : [];
  } catch {
    return [];
  }
}

export function saveCart(cart: CartItem[]): void {
  localStorage.setItem(KEY, JSON.stringify(cart));
  updateCartBadge();
  window.dispatchEvent(new CustomEvent(CART_CHANGED));
}

export function clearCart(): void {
  localStorage.removeItem(KEY);
  updateCartBadge();
  window.dispatchEvent(new CustomEvent(CART_CHANGED));
}

export function getCartCount(): number {
  return getCart().reduce((total, item) => total + item.quantity, 0);
}

export function getSubtotal(): number {
  return getCart().reduce((total, item) => total + item.price * item.quantity, 0);
}

/** Met à jour la pastille de compteur dans le header. */
export function updateCartBadge(): void {
  const badge = document.getElementById('cart-count');
  if (!badge) return;
  const count = getCartCount();
  badge.textContent = count.toString();
  badge.classList.toggle('hidden', count === 0);
}

export function addToCart(product: Omit<CartItem, 'quantity'>, quantity = 1): void {
  const cart = getCart();
  const existing = cart.find((item) => item.id === product.id);

  if (existing) {
    existing.quantity += quantity;
  } else {
    cart.push({ ...product, quantity });
  }

  saveCart(cart);

  window.fbq?.('track', 'AddToCart', {
    content_ids: [product.id],
    content_name: product.name,
    content_type: 'product',
    value: product.price * quantity,
    currency: 'XOF',
  });
}

export function changeQuantity(id: string, delta: number): void {
  const cart = getCart();
  const item = cart.find((i) => i.id === id);
  if (!item) return;

  item.quantity += delta;
  saveCart(item.quantity <= 0 ? cart.filter((i) => i.id !== id) : cart);
}

export function removeFromCart(id: string): void {
  saveCart(getCart().filter((item) => item.id !== id));
}

/* ------------------------------------------------------------------ */
/* Notifications                                                       */
/* ------------------------------------------------------------------ */

function toast(text: string, background?: string): void {
  Toastify({
    text,
    duration: 3000,
    gravity: 'top',
    position: 'right',
    close: true,
    className: 'toastify',
    ...(background ? { style: { background } } : {}),
  }).showToast();
}

export function toastSuccess(text: string): void {
  toast(text);
}

export function toastError(text: string): void {
  toast(text, '#C2151C');
}

/* ------------------------------------------------------------------ */
/* Câblage automatique                                                 */
/* ------------------------------------------------------------------ */

/**
 * Branche tous les boutons `.add-to-cart` de la page.
 * Le produit est lu depuis l'attribut `data-product`, la quantité depuis
 * `data-quantity-source` (id d'un input) si présent, sinon 1.
 */
export function initAddToCartButtons(): void {
  document.querySelectorAll<HTMLElement>('.add-to-cart').forEach((button) => {
    button.addEventListener('click', (event) => {
      event.preventDefault();
      event.stopPropagation();

      let product: Omit<CartItem, 'quantity'>;
      try {
        product = JSON.parse(button.getAttribute('data-product') || '{}');
      } catch {
        return;
      }
      if (!product?.id) return;

      const sourceId = button.getAttribute('data-quantity-source');
      const input = sourceId
        ? (document.getElementById(sourceId) as HTMLInputElement | null)
        : null;
      const quantity = Math.max(1, parseInt(input?.value || '1', 10) || 1);

      addToCart(product, quantity);

      /* Pas de toast ici : le mini-panier s'ouvre et montre le résultat, ce
         qui est un retour plus utile qu'une notification. La page qui n'a pas
         de mini-panier (le panier lui-même) n'a pas besoin d'être confirmée. */
      window.dispatchEvent(
        new CustomEvent(CART_ADDED, { detail: { product, quantity } })
      );
    });
  });
}

/** Initialisation commune à toutes les pages. */
export function initCart(): void {
  updateCartBadge();
  initAddToCartButtons();

  // Panier modifié dans un autre onglet
  window.addEventListener('storage', (event) => {
    if (event.key === KEY) {
      updateCartBadge();
      window.dispatchEvent(new CustomEvent(CART_CHANGED));
    }
  });
}
