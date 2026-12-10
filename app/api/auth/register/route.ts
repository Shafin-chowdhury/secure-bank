import crypto from "crypto";
import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { readDB, writeDB } from "@/lib/db";
import { sanitize, validatePassword } from "@/lib/security";

export async function POST(req: Request) {
  const { username, email, password } = await req.json();
  const cleanUser = sanitize(String(username || "")).toLowerCase();
  const cleanEmail = sanitize(String(email || "")).toLowerCase();
  const rawPass = String(password || "");

  if (!cleanUser || !cleanEmail || !rawPass) {
    return NextResponse.json({ error: "All fields are required." }, { status: 400 });
  }

  const pwError = validatePassword(rawPass);
  if (pwError) return NextResponse.json({ error: pwError }, { status: 400 });

  const db = readDB();
  if (db.users.some((u) => u.username === cleanUser || u.email === cleanEmail)) {
    return NextResponse.json({ error: "Username or email already exists." }, { status: 409 });
  }

  db.users.push({
    id: crypto.randomUUID(),
    username: cleanUser,
    email: cleanEmail,
    passwordHash: await bcrypt.hash(rawPass, 12),
    role: db.users.length === 0 ? "ADMIN" : "USER",
    balance: 5000,
    failedAttempts: 0,
    lockUntil: null,
    twoFactorCode: null,
    twoFactorExp: null,
    resetToken: null,
    resetTokenExp: null,
    devices: [],
  });

  writeDB(db);
  return NextResponse.json({ message: "Account created! Redirecting to login..." }, { status: 201 });
}