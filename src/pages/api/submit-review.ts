// import { createTransport } from "nodemailer";
import nodemailer from "nodemailer";

import type { APIRoute } from "astro";
import { reviewEmail } from "../../lib/emailTemplates";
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
    const { productId, productName, name, rating, comment } = data;
    // Convertir la chaîne d'emails en tableau
    const toEmails = getEnv("SMTP_TO_EMAILS")?.split(",") || [];

    const mailOptions = {
      from: `Sup Délices <${getEnv("SMTP_USER")}>`,
      to: toEmails,
      subject: `Nouvel avis sur ${productName}`,
      html: reviewEmail(productId, productName, name, rating, comment),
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
