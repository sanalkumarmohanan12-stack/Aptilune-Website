import "server-only";
import nodemailer from "nodemailer";

// Email from the site, through any SMTP server (Microsoft 365, Google Workspace, SendGrid and others),
// with the settings in .env, as in the app's own email.ts.

/** Set up: a server, a sender and a recipient, and the password too when it signs in with a user. */
export const emailReady = () =>
  Boolean(
    process.env.SMTP_HOST &&
    process.env.EMAIL_FROM &&
    process.env.LEADS_EMAIL &&
    (!process.env.SMTP_USER || process.env.SMTP_PASSWORD),
  );

let transport: nodemailer.Transporter | null = null;
function transporter() {
  const port = Number(process.env.SMTP_PORT || 587);
  transport ??= nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port,
    // Port 465 talks TLS from the start; 587 and 25 switch to it.
    secure: port === 465,
    auth: process.env.SMTP_USER
      ? { user: process.env.SMTP_USER, pass: process.env.SMTP_PASSWORD ?? "" }
      : undefined,
  });
  return transport;
}

/** Sends one email to the sales inbox (LEADS_EMAIL). Returns false if it couldn't be sent. */
export async function emailSales(message: { subject: string; text: string; replyTo?: string }) {
  try {
    await transporter().sendMail({
      from: process.env.EMAIL_FROM,
      to: process.env.LEADS_EMAIL,
      ...message,
    });
    return true;
  } catch (error) {
    console.error("The email couldn't be sent:", error);
    return false;
  }
}
