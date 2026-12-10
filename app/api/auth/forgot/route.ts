import { NextResponse } from "next/server";
import { readDB, writeDB } from "@/lib/db";
import { generateOtp, sanitize, sha256 } from "@/lib/security";
import { notifyUser } from "@/lib/notify";

export async function POST(req: Request) {
  const { email } = await req.json();
  const cleanEmail = sanitize(String(email || "")).trim().toLowerCase();

  const db = readDB();
  const user = db.users.find((u) => u.email.toLowerCase() === cleanEmail);

  if (!user) {
    return NextResponse.json({
      message: "If an account exists with that email, a 6-digit reset code has been sent.",
    });
  }

  const code = generateOtp(); // 6-digit string like "482910"
  user.resetToken = sha256(code);
  user.resetTokenExp = Date.now() + 15 * 60 * 1000; // 15 minutes
  writeDB(db);

  await notifyUser(
    user.email,
    "SecureBank Password Reset Code",
    `Your 6-digit password reset code is:\n\n${code}\n\nThis code expires in 15 minutes. If you did not request this, ignore this message.`
  );

  return NextResponse.json({
    message: "6-digit recovery code sent! Check your email inbox (and spam folder).",
  });
}