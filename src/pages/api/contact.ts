---
import { createTransport } from 'nodemailer';

export const config = {
  runtime: 'edge'
};

const transporter = createTransport({
  host: "smtp.gmail.com",
  port: 587,
  secure: false,
  auth: {
    user: import.meta.env.EMAIL_USER,
    pass: import.meta.env.EMAIL_PASS
  }
});

export async function POST({ request }) {
  try {
    const data = await request.json();
    const { name, email, subject, message } = data;

    const mailOptions = {
      from: import.meta.env.EMAIL_USER,
      to: import.meta.env.ADMIN_EMAIL,
      subject: `Contact PRALAV: ${subject}`,
      text: `
Nouveau message de contact :

Nom : ${name}
Email : ${email}
Sujet : ${subject}

Message :
${message}
      `
    };

    await transporter.sendMail(mailOptions);

    return new Response(JSON.stringify({ success: true }), {
      status: 200,
      headers: {
        'Content-Type': 'application/json'
      }
    });
  } catch (error) {
    console.error('Error:', error);
    return new Response(JSON.stringify({ error: 'Internal server error' }), {
      status: 500,
      headers: {
        'Content-Type': 'application/json'
      }
    });
  }
}