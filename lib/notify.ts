import nodemailer from "nodemailer";

export async function notifyUser(email: string, subject: string, message: string) {
  console.log(
    `\n=== [EMAIL / SMS ALERT] ===\nTo: ${email}\nSubject: ${subject}\n${message}\n===========================\n`
  );

  if (!process.env.SMTP_USER || !process.env.SMTP_PASS) {
    console.log("[MAIL] SMTP_USER or SMTP_PASS missing in .env — skipped real email.");
    return;
  }

  try {
    const transporter = nodemailer.createTransport({
      host: "smtp.gmail.com",
      port: 587,
      secure: false,
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });

    await transporter.sendMail({
      from: `"SecureBank" <${process.env.SMTP_USER}>`,
      to: email,
      subject,
      text: message,
    });

    console.log(`[MAIL] Sent to ${email}`);
  } catch (err) {
    console.error("[MAIL ERROR]", err);
  }
}