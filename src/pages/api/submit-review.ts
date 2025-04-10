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
    const { productId, productName, name, rating, comment } = data;
    const mailOptions = {
      from: import.meta.env.EMAIL_SENDER,
      to: [import.meta.env.ADMIN_EMAIL, import.meta.env.ADMIN_2_EMAIL],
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
