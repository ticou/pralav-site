// import { createTransport } from "nodemailer";
import nodemailer from "nodemailer";

import type { APIRoute } from "astro";
export const prerender = false;
const transporter = nodemailer.createTransport({
  host: import.meta.env.SMTP_HOST,
  port: parseInt(import.meta.env.SMTP_PORT || "587"),
  secure: false, // true si port 465
  auth: {
    user: import.meta.env.EMAIL_USER,
    pass: import.meta.env.EMAIL_PASS,
  },
});

// export async function POST({ request }) {
export const POST: APIRoute = async ({ request }) => {
  try {
    const data = await request.json();
    const { customer, items, total } = data;

    const itemsList = items
      .map(
        (item) =>
          `${item.name} - Quantité: ${item.quantity} - Prix: ${
            item.price * item.quantity
          } FCFA`
      )
      .join("\n");

    const mailOptions = {
      from: import.meta.env.EMAIL_SENDER,
      to: [import.meta.env.ADMIN_EMAIL, import.meta.env.ADMIN_2_EMAIL],
      subject: "Nouvelle commande PRALAV",
      text: `
Nouvelle commande reçue !

Informations client :
Nom : ${customer.name}
Téléphone : ${customer.phone}
Email : ${customer.email || "Non renseigné"}
Adresse : ${customer.address}

Articles commandés :
${itemsList}

Total (avec livraison) : ${total} FCFA
      `,
    };

    await transporter.sendMail(mailOptions);

    return new Response(JSON.stringify({ success: true }), {
      status: 200,
      headers: {
        "Content-Type": "application/json",
      },
    });
  } catch (error) {
    console.error("Error:", error);
    return new Response(JSON.stringify({ error: "Internal server error" }), {
      status: 500,
      headers: {
        "Content-Type": "application/json",
      },
    });
  }
};
