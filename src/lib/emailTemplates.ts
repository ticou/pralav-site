/**
 * Templates d'e-mails transactionnels — charte Sup Délices / PRALAV.
 *
 * HTML en tables + styles inline : c'est la seule chose que les clients mail
 * (Gmail, Outlook) rendent de façon fiable. Les couleurs reprennent
 * `tailwind.config.mjs` — le rouge reste réservé à la marque et aux actions.
 */

import { site } from '../data/site';

const primary = '#E8232B';
const primaryDark = '#C2151C';
const accent = '#F7A81B';
const ink = '#2E1F18';
const cream = '#FCFAF6';
const taupe = '#7C6656';
const line = '#E9DECE';

const fontStack = "'Inter', 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif";

/** Échappe le HTML : tout ce qui vient d'un formulaire passe par là. */
function esc(value: unknown): string {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function money(amount: number): string {
  return `${Number(amount || 0).toLocaleString('fr-FR')} FCFA`;
}

function layout(title: string, content: string): string {
  return `<!DOCTYPE html>
<html lang="fr">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${esc(title)}</title>
</head>
<body style="margin:0;padding:0;background-color:${cream};font-family:${fontStack};color:${ink};">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background-color:${cream};">
    <tr>
      <td align="center" style="padding:32px 16px;">
        <table role="presentation" width="600" cellpadding="0" cellspacing="0" style="max-width:600px;width:100%;background-color:#ffffff;border:1px solid ${line};border-radius:24px;overflow:hidden;">
          <!-- Bandeau -->
          <tr>
            <td style="background-color:${primary};background-image:linear-gradient(135deg,${primary},${primaryDark});padding:32px 40px;text-align:center;">
              <p style="color:#ffffff;font-size:24px;font-weight:700;margin:0;letter-spacing:-0.015em;">${esc(site.name)}</p>
              <p style="color:rgba(255,255,255,0.78);font-size:12px;margin:6px 0 0;">${esc(site.company)} &mdash; ${esc(site.baseline)}</p>
              <p style="display:inline-block;margin:16px 0 0;padding:6px 14px;background-color:rgba(255,255,255,0.16);border-radius:8px;color:#ffffff;font-size:11px;letter-spacing:0.11em;text-transform:uppercase;">${esc(title)}</p>
            </td>
          </tr>
          <!-- Contenu -->
          <tr>
            <td style="padding:32px 40px;">
              ${content}
            </td>
          </tr>
          <!-- Pied -->
          <tr>
            <td style="background-color:${ink};padding:24px 40px;text-align:center;">
              <p style="color:rgba(255,255,255,0.55);font-size:12px;margin:0 0 8px;">
                &copy; ${new Date().getFullYear()} ${esc(site.company)} &mdash; ${esc(site.name)}. Tous droits r&eacute;serv&eacute;s.
              </p>
              <p style="margin:0;">
                <a href="${site.url}" style="color:${accent};font-size:12px;text-decoration:none;">${esc(site.url.replace('https://', ''))}</a>
                &nbsp;&middot;&nbsp;
                <a href="tel:${esc(site.phone)}" style="color:${accent};font-size:12px;text-decoration:none;">${esc(site.phoneDisplay)}</a>
              </p>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;
}

/** Ligne libellé / valeur. `value` est du HTML déjà échappé par l'appelant. */
function infoRow(label: string, value: string): string {
  return `<tr>
    <td style="padding:8px 14px;font-size:13px;color:${taupe};white-space:nowrap;vertical-align:top;">${esc(label)}</td>
    <td style="padding:8px 14px;font-size:15px;font-weight:500;color:${ink};">${value}</td>
  </tr>`;
}

function sectionTitle(text: string): string {
  return `<p style="font-size:11px;font-weight:600;color:${taupe};letter-spacing:0.11em;text-transform:uppercase;margin:28px 0 12px;padding-bottom:8px;border-bottom:1px solid ${line};">${esc(text)}</p>`;
}

const notFilled = (feminine = false) =>
  `<span style="color:${taupe};font-weight:400;">Non renseign&eacute;${feminine ? 'e' : ''}</span>`;

// ─── Commande ─────────────────────────────────────────────

export interface OrderItem {
  name: string;
  quantity: number;
  price: number;
}

export interface OrderCustomer {
  name: string;
  phone: string;
  email?: string;
  address?: string;
  commune?: string;
  note?: string;
}

export function orderEmail(
  customer: OrderCustomer,
  items: OrderItem[],
  total: number,
  deliveryFee?: number
): string {
  const itemRows = (items || [])
    .map(
      (item) => `
    <tr>
      <td style="padding:12px 14px;font-size:15px;color:${ink};border-top:1px solid ${line};">${esc(item.name)}</td>
      <td style="padding:12px 14px;font-size:15px;color:${taupe};text-align:center;border-top:1px solid ${line};">&times;${esc(item.quantity)}</td>
      <td style="padding:12px 14px;font-size:15px;font-weight:600;color:${ink};text-align:right;border-top:1px solid ${line};white-space:nowrap;">${money(item.price * item.quantity)}</td>
    </tr>`
    )
    .join('');

  const content = `
    <p style="font-size:20px;font-weight:600;color:${ink};margin:0 0 6px;">Nouvelle commande re&ccedil;ue</p>
    <p style="font-size:15px;line-height:1.6;color:${taupe};margin:0;">Contactez le client pour confirmer la livraison.</p>

    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin-top:24px;background-color:${primary};background-image:linear-gradient(135deg,${primary},${primaryDark});border-radius:16px;">
      <tr>
        <td style="padding:20px 24px;">
          <p style="color:rgba(255,255,255,0.78);font-size:11px;letter-spacing:0.11em;text-transform:uppercase;margin:0 0 6px;">Total commande</p>
          <p style="color:#ffffff;font-size:32px;font-weight:700;margin:0;">${money(total)}</p>
        </td>
      </tr>
    </table>

    ${sectionTitle('Client')}
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background-color:${cream};border:1px solid ${line};border-radius:16px;">
      ${infoRow('Nom', esc(customer?.name))}
      ${infoRow('T&eacute;l&eacute;phone', `<a href="tel:${esc(customer?.phone)}" style="color:${primary};text-decoration:none;font-weight:600;">${esc(customer?.phone)}</a>`)}
      ${infoRow('Email', customer?.email ? `<a href="mailto:${esc(customer.email)}" style="color:${primary};text-decoration:none;">${esc(customer.email)}</a>` : notFilled())}
      ${infoRow('Adresse', customer?.address ? esc(customer.address) : notFilled(true))}
      ${infoRow('Commune', customer?.commune ? esc(customer.commune) : notFilled(true))}
      ${customer?.note ? infoRow('Note', esc(customer.note)) : ''}
    </table>

    ${sectionTitle('Articles command&eacute;s')}
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background-color:${cream};border:1px solid ${line};border-radius:16px;">
      <tr>
        <td style="padding:10px 14px;font-size:11px;letter-spacing:0.11em;text-transform:uppercase;color:${taupe};">Produit</td>
        <td style="padding:10px 14px;font-size:11px;letter-spacing:0.11em;text-transform:uppercase;color:${taupe};text-align:center;">Qt&eacute;</td>
        <td style="padding:10px 14px;font-size:11px;letter-spacing:0.11em;text-transform:uppercase;color:${taupe};text-align:right;">Prix</td>
      </tr>
      ${itemRows}
      ${
        deliveryFee === undefined
          ? ''
          : `<tr>
        <td colspan="2" style="padding:12px 14px;font-size:15px;color:${taupe};text-align:right;border-top:1px solid ${line};">Livraison</td>
        <td style="padding:12px 14px;font-size:15px;font-weight:600;text-align:right;white-space:nowrap;border-top:1px solid ${line};color:${deliveryFee > 0 ? ink : '#1E8A54'};">${deliveryFee > 0 ? money(deliveryFee) : 'Offerte'}</td>
      </tr>`
      }
      <tr>
        <td colspan="2" style="padding:14px;font-size:15px;font-weight:600;color:${ink};text-align:right;border-top:2px solid ${line};">Total</td>
        <td style="padding:14px;font-size:17px;font-weight:700;color:${primary};text-align:right;border-top:2px solid ${line};white-space:nowrap;">${money(total)}</td>
      </tr>
    </table>

    <p style="text-align:center;margin:28px 0 0;">
      <a href="tel:${esc(customer?.phone)}" style="display:inline-block;background-color:${primary};color:#ffffff;font-size:15px;font-weight:600;text-decoration:none;padding:13px 32px;border-radius:10px;">Appeler le client</a>
    </p>
  `;

  return layout('Nouvelle commande', content);
}

// ─── Contact ──────────────────────────────────────────────

export function contactEmail(
  name: string,
  phone: string,
  email: string,
  subject: string,
  message: string
): string {
  const content = `
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background-color:${cream};border:1px solid ${line};border-left:4px solid ${primary};border-radius:16px;">
      <tr>
        <td style="padding:20px 24px;">
          <p style="font-size:18px;font-weight:600;color:${ink};margin:0 0 4px;">${subject ? esc(subject) : 'Sans sujet'}</p>
          <p style="font-size:13px;color:${taupe};margin:0;">de ${esc(name)}</p>
        </td>
      </tr>
    </table>

    ${sectionTitle('Coordonn&eacute;es')}
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background-color:${cream};border:1px solid ${line};border-radius:16px;">
      ${infoRow('Nom', esc(name))}
      ${infoRow('T&eacute;l&eacute;phone', phone ? `<a href="tel:${esc(phone)}" style="color:${primary};text-decoration:none;font-weight:600;">${esc(phone)}</a>` : notFilled())}
      ${infoRow('Email', email ? `<a href="mailto:${esc(email)}" style="color:${primary};text-decoration:none;">${esc(email)}</a>` : notFilled())}
    </table>

    ${sectionTitle('Message')}
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background-color:${cream};border:1px solid ${line};border-radius:16px;">
      <tr>
        <td style="padding:18px 22px;">
          <p style="font-size:15px;line-height:1.6;color:${ink};margin:0;white-space:pre-wrap;">${esc(message)}</p>
        </td>
      </tr>
    </table>

    ${
      email
        ? `<p style="text-align:center;margin:28px 0 0;">
      <a href="mailto:${esc(email)}?subject=${encodeURIComponent(`Re: ${subject || 'Votre message'}`)}" style="display:inline-block;background-color:${primary};color:#ffffff;font-size:15px;font-weight:600;text-decoration:none;padding:13px 32px;border-radius:10px;">R&eacute;pondre par email</a>
    </p>`
        : ''
    }
  `;

  return layout('Nouveau message', content);
}

// ─── Avis ─────────────────────────────────────────────────

export function reviewEmail(
  productId: string,
  productName: string,
  name: string,
  rating: number,
  comment: string
): string {
  const score = Math.max(0, Math.min(5, Math.round(Number(rating) || 0)));
  const stars =
    `<span style="color:${accent};">${'&#9733;'.repeat(score)}</span>` +
    `<span style="color:${line};">${'&#9733;'.repeat(5 - score)}</span>`;

  const content = `
    <p style="font-size:32px;margin:0;letter-spacing:6px;text-align:center;">${stars}</p>
    <p style="font-size:28px;font-weight:700;color:${ink};margin:8px 0 0;text-align:center;">${score}/5</p>

    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin-top:24px;background-color:${cream};border:1px solid ${line};border-radius:16px;">
      ${infoRow('Produit', `<strong>${esc(productName)}</strong> <span style="color:${taupe};font-size:12px;">(${esc(productId)})</span>`)}
      ${infoRow('Client', esc(name))}
    </table>

    ${sectionTitle('Commentaire')}
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background-color:${cream};border:1px solid ${line};border-left:4px solid ${accent};border-radius:16px;">
      <tr>
        <td style="padding:20px 24px;">
          <p style="font-size:15px;line-height:1.6;color:${ink};margin:0;font-style:italic;">&laquo;&nbsp;${esc(comment)}&nbsp;&raquo;</p>
          <p style="font-size:13px;color:${taupe};margin:12px 0 0;text-align:right;">&mdash; ${esc(name)}</p>
        </td>
      </tr>
    </table>

    <p style="text-align:center;margin:28px 0 0;">
      <a href="${site.url}/products/${encodeURIComponent(productId)}" style="display:inline-block;background-color:${primary};color:#ffffff;font-size:15px;font-weight:600;text-decoration:none;padding:13px 32px;border-radius:10px;">Voir le produit</a>
    </p>
  `;

  return layout('Nouvel avis client', content);
}
