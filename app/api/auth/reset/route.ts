import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { readDB, writeDB } from "@/lib/db";
import { sha256, validatePassword } from "@/lib/security";

export async function POST(req: Request) {
  const { token, newPassword } = await req.json();
  const cleanToken = String(token || "").trim();
  const rawPassword = String(newPassword || "");

  const pwError = validatePassword(rawPassword);
  if (pwError) {
    return NextResponse.json({ error: pwError }, { status: 400 });
  }

  const db = readDB();
  const user = db.users.find(
    (u) =>
      u.resetToken === sha256(cleanToken) &&
      u.resetTokenExp &&
      u.resetTokenExp > Date.now()
  );

  if (!user) {
    return NextResponse.json(
      { error: "Invalid or expired recovery token." },
      { status: 400 }
    );
  }

  user.passwordHash = await bcrypt.hash(rawPassword, 12);
  user.resetToken = null;
  user.resetTokenExp = null;
  user.failedAttempts = 0;
  user.lockUntil = null;
  writeDB(db);

  return NextResponse.json({
    message: "Password reset successful! You can now sign in with your new password.",
  });
}