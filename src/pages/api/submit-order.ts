// import { createTransport } from "nodemailer";
import nodemailer from "nodemailer";

import type { APIRoute } from "astro";
import { orderEmail } from "../../lib/emailTemplates";
export const prerender = false;

const getEnv = (key: string) => {
  return import.meta.env[key] || process.env[key];
};

const transporter = nodemailer.createTransport({
  service: getEnv("SMTP_HOST"),
  auth: {
    user: getEnv("SMTP_USER"),
    pass: getEnv("SMTP_PASS"),
  },
});

// export async function POST({ request }) {
export const POST: APIRoute = async ({ request }) => {
  try {
    // Debug

    // Debug
    console.log("SMTP_HOST:", getEnv("SMTP_HOST"));
    console.log("SMTP_PORT:", getEnv("SMTP_PORT"));
    console.log("SMTP_USER:", getEnv("SMTP_USER"));

    const data = await request.json();
    const { customer, items, total, deliveryFee } = data;

    const itemsList = items
      .map(
        (item) =>
          `${item.name} - Quantité: ${item.quantity} - Prix: ${
            item.price * item.quantity
          } FCFA`
      )
      .join("\n");

    // Convertir la chaîne d'emails en tableau
    const toEmails = getEnv("SMTP_TO_EMAILS")?.split(",") || [];

    const mailOptions = {
      from: `Sup Délices <${getEnv("SMTP_USER")}>`,
      to: toEmails,
      subject: "Nouvelle commande PRALAV",
      html: orderEmail(customer, items, total, deliveryFee),
      text: `
Nouvelle commande reçue !

Informations client :
Nom : ${customer.name}
Téléphone : ${customer.phone}
Email : ${customer.email || "Non renseigné"}
Commune : ${customer.commune || "Non renseignée"}
Adresse : ${customer.address || "Non renseignée"}

Articles commandés :
${itemsList}

Livraison : ${deliveryFee ? `${deliveryFee} FCFA` : "Offerte"}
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
