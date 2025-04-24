// import { createTransport } from "nodemailer";
import nodemailer from "nodemailer";

import type { APIRoute } from "astro";
export const prerender = false;
const transporter = nodemailer.createTransport({
  host: "mail.close-apps.com",
  port: 25,
  secure: false, // true si port 465
  auth: {
    user: "contact@close-apps.com",
    pass: "Close-@pps10",
  },
});
// const transporter = nodemailer.createTransport({
//   host: "mail.supdelices.com",
//   port: 25,
//   secure: false, // true si port 465
//   auth: {
//     user: "contact@supdelices.com",
//     pass: "Cont@ct1234",
//   },
// });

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
      from: "SITE PRALAV <contact@close-apps.com>",
      //from: "SITE PRALAV <contact@supdelices.com>",
      to: [
        "coulctm@gmail.com",
        "coulibalycast@gmail.com",
        "supbachi@gmail.com",
      ],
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
