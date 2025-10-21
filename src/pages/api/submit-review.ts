// import { createTransport } from "nodemailer";
import nodemailer from "nodemailer";

import type { APIRoute } from "astro";
export const prerender = false;

const transporter = nodemailer.createTransport({
  service: import.meta.env.SMTP_HOST,
  auth: {
    user: import.meta.env.SMTP_USER,
    pass: import.meta.env.SMTP_PASS,
  },
});

// export async function POST({ request }) {
export const POST: APIRoute = async ({ request }) => {
  try {
    // Debug
    console.log("SMTP_HOST:", import.meta.env.SMTP_HOST);
    console.log("SMTP_PORT:", import.meta.env.SMTP_PORT);
    console.log("SMTP_USER:", import.meta.env.SMTP_USER);
    const data = await request.json();
    const { productId, productName, name, rating, comment } = data;
    // Convertir la chaîne d'emails en tableau
    const toEmails = import.meta.env.SMTP_TO_EMAILS?.split(",") || [];

    const mailOptions = {
      from: `Sup Délices <${import.meta.env.SMTP_USER}>`,
      to: toEmails,
      subject: `Nouvel avis sur ${productName}`,
      text: `
Nouvel avis client reçu !

Produit : ${productName} (${productId})
Client : ${name}
Note : ${rating}/5
Commentaire : ${comment}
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
