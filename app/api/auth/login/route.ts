import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { readDB, writeDB } from "@/lib/db";
import { generateOtp, sanitize, sha256 } from "@/lib/security";
import { notifyUser } from "@/lib/notify";

export async function POST(req: Request) {
  const { username, password } = await req.json();
  const cleanUser = sanitize(String(username || "")).toLowerCase();
  const rawPass = String(password || "");

  const db = readDB();
  const user = db.users.find((u) => u.username === cleanUser);
  if (!user) return NextResponse.json({ error: "Invalid username or password." }, { status: 401 });

  if (user.lockUntil && user.lockUntil > Date.now()) {
    const secs = Math.ceil((user.lockUntil - Date.now()) / 1000);
    return NextResponse.json({ error: `Account locked. Try again in ${secs}s.` }, { status: 429 });
  }

  const ok = await bcrypt.compare(rawPass, user.passwordHash);
  if (!ok) {
    user.failedAttempts += 1;
    if (user.failedAttempts >= 3) {
      user.failedAttempts = 0;
      user.lockUntil = Date.now() + 2 * 60 * 1000; 
      writeDB(db);
      return NextResponse.json({ error: "3 failed attempts! Locked for 2 minutes." }, { status: 429 });
    }
    writeDB(db);
    return NextResponse.json({ error: `Wrong password (Attempt ${user.failedAttempts}/3).` }, { status: 401 });
  }


  const otp = generateOtp();
  user.failedAttempts = 0;
  user.lockUntil = null;
  user.twoFactorCode = sha256(otp);
  user.twoFactorExp = Date.now() + 5 * 60 * 1000;
  writeDB(db);

  await notifyUser(user.email, "SecureBank 2FA Code", `Your login OTP is: ${otp}`);

 return NextResponse.json({
  message: "2FA code sent to your email address. Check your inbox (and spam folder).",
});
}