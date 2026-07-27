/**
 * Comportement du mini-panier latéral.
 *
 * Les règles d'un dialogue modal, tenues à la main faute de <dialog> (dont le
 * support reste inégal sur les navigateurs Android encore répandus en Afrique
 * de l'Ouest) :
 *   — le focus entre dans le panneau à l'ouverture et n'en sort pas ;
 *   — Échap et le clic sur le fond ferment ;
 *   — le focus revient à l'élément qui a ouvert le tiroir ;
 *   — le fond ne défile pas pendant que le tiroir est ouvert.
 */
import {
  CART_ADDED,
  CART_CHANGED,
  changeQuantity,
  getCart,
  getSubtotal,
  removeFromCart,
  updateCartBadge,
} from './cart';

const FREE_DELIVERY_THRESHOLD = 15000;

const money = (amount: number) =>
  `${amount.toLocaleString('fr-FR').replace(/ | /g, ' ')} FCFA`;

/** Ce qui peut recevoir le focus à l'intérieur du panneau. */
const FOCUSABLE =
  'a[href], button:not([disabled]), input, select, textarea, [tabindex]:not([tabindex="-1"])';

let opener: HTMLElement | null = null;

export function initCartDrawer(): void {
  const root = document.getElementById('cart-drawer');
  if (!root) return;

  const panel = root.querySelector<HTMLElement>('[data-drawer-panel]')!;
  const backdrop = root.querySelector<HTMLElement>('[data-drawer-backdrop]')!;
  const itemsEl = document.getElementById('cart-drawer-items')!;
  const subtotalEl = document.getElementById('cart-drawer-subtotal')!;
  const hintEl = document.getElementById('cart-drawer-hint')!;

  /* Sur la page du panier, le tiroir ferait doublon avec la page elle-même. */
  const onCartPage = window.location.pathname.replace(/\/+$/, '') === '/cart';

  /* ------------------------------ Rendu ------------------------------ */

  function render() {
    const cart = getCart();

    itemsEl.innerHTML = cart.length
      ? cart
          .map(
            (item) => `
        <article class="flex gap-3 border-b border-line py-4 first:pt-0">
          <img src="${item.image}" alt="" width="64" height="64" loading="lazy"
               class="h-16 w-16 shrink-0 rounded-chip bg-secondary-pale object-cover" />
          <div class="min-w-0 flex-1">
            <p class="truncate font-semibold text-ink">${item.name}</p>
            <p class="text-caption tabular-nums text-taupe">${money(item.price)} l'unité</p>
            <div class="mt-2 flex items-center justify-between gap-3">
              <span class="flex items-center rounded-btn border border-line bg-white">
                <button type="button" data-action="decrease" data-id="${item.id}"
                        class="px-2.5 py-1.5 text-lg font-bold leading-none text-ink hover:text-primary">
                  <span class="sr-only">Retirer un ${item.name}</span><span aria-hidden="true">−</span>
                </button>
                <span class="w-8 text-center text-body font-bold tabular-nums">${item.quantity}</span>
                <button type="button" data-action="increase" data-id="${item.id}"
                        class="px-2.5 py-1.5 text-lg font-bold leading-none text-ink hover:text-primary">
                  <span class="sr-only">Ajouter un ${item.name}</span><span aria-hidden="true">+</span>
                </button>
              </span>
              <button type="button" data-action="remove" data-id="${item.id}"
                      class="text-caption font-semibold text-taupe underline hover:text-primary">
                Retirer
              </button>
            </div>
          </div>
        </article>`
          )
          .join('')
      : `<p class="py-10 text-center text-taupe">Votre panier est vide.</p>`;

    const subtotal = getSubtotal();
    subtotalEl.textContent = money(subtotal);

    const missing = FREE_DELIVERY_THRESHOLD - subtotal;
    const showHint = cart.length > 0 && missing > 0;
    hintEl.classList.toggle('hidden', !showHint && subtotal < FREE_DELIVERY_THRESHOLD);

    if (cart.length === 0) {
      hintEl.classList.add('hidden');
    } else if (missing > 0) {
      hintEl.textContent = `Plus que ${money(missing)} pour la livraison offerte.`;
    } else {
      hintEl.textContent = 'Livraison offerte : c’est acquis !';
    }

    updateCartBadge();
  }

  /* --------------------------- Ouverture ----------------------------- */

  function trapFocus(event: KeyboardEvent) {
    if (event.key !== 'Tab') return;

    const focusable = Array.from(panel.querySelectorAll<HTMLElement>(FOCUSABLE));
    if (focusable.length === 0) return;

    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    const active = document.activeElement;

    if (event.shiftKey && active === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && active === last) {
      event.preventDefault();
      first.focus();
    }
  }

  function onKeydown(event: KeyboardEvent) {
    if (event.key === 'Escape') close();
    else trapFocus(event);
  }

  function open(trigger?: HTMLElement) {
    if (root!.dataset.open === 'true') return;

    opener = trigger ?? (document.activeElement as HTMLElement | null);
    root!.dataset.open = 'true';
    root!.classList.remove('hidden');
    document.body.style.overflow = 'hidden';

    /* Un souffle avant de retirer la translation, sinon le navigateur peint
       l'état final directement et la transition ne se joue pas. */
    requestAnimationFrame(() => {
      panel.classList.remove('translate-x-full');
      backdrop.classList.remove('opacity-0');
    });

    panel.querySelector<HTMLElement>('[data-drawer-close]')?.focus();
    document.addEventListener('keydown', onKeydown);
  }

  function close() {
    if (root!.dataset.open !== 'true') return;

    root!.dataset.open = 'false';
    panel.classList.add('translate-x-full');
    backdrop.classList.add('opacity-0');
    document.body.style.overflow = '';
    document.removeEventListener('keydown', onKeydown);

    const done = () => {
      root!.classList.add('hidden');
      panel.removeEventListener('transitionend', done);
    };
    panel.addEventListener('transitionend', done);
    /* Filet : si la transition est coupée (mouvement réduit), on ferme quand même. */
    window.setTimeout(done, 300);

    opener?.focus();
    opener = null;
  }

  /* ---------------------------- Câblage ------------------------------ */

  root.querySelectorAll('[data-drawer-close]').forEach((button) =>
    button.addEventListener('click', () => close())
  );
  backdrop.addEventListener('click', () => close());

  /* Un seul écouteur délégué : il survit au re-rendu de la liste. */
  itemsEl.addEventListener('click', (event) => {
    const button = (event.target as HTMLElement).closest<HTMLElement>('[data-action]');
    if (!button) return;
    const id = button.dataset.id!;

    if (button.dataset.action === 'increase') changeQuantity(id, 1);
    else if (button.dataset.action === 'decrease') changeQuantity(id, -1);
    else if (button.dataset.action === 'remove') removeFromCart(id);
  });

  /*
   * L'icône du header reste un vrai lien vers /cart : sans JavaScript elle
   * fonctionne toujours. On n'intercepte le clic que lorsque le tiroir est
   * réellement disponible — et jamais sur la page du panier.
   */
  if (!onCartPage) {
    document.querySelectorAll<HTMLAnchorElement>('[data-cart-open]').forEach((link) =>
      link.addEventListener('click', (event) => {
        /* Clic milieu, Cmd/Ctrl+clic : on laisse le navigateur ouvrir l'onglet. */
        if (event.metaKey || event.ctrlKey || event.shiftKey) return;
        event.preventDefault();
        open(link);
      })
    );

    window.addEventListener(CART_ADDED, () => open());
  }

  window.addEventListener(CART_CHANGED, render);
  render();
}
