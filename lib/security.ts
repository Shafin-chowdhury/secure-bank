import crypto from "crypto";
import { cookies } from "next/headers";
import { SignJWT, jwtVerify } from "jose";

const JWT_SECRET = new TextEncoder().encode("super-secret-bank-key-2026");
const CSRF_SECRET = "super-secret-csrf-key-2026";

export function validatePassword(password: string): string | null {
  if (password.length < 8) return "Password must be at least 8 characters.";
  if (!/[A-Z]/.test(password)) return "Include at least one uppercase letter.";
  if (!/[0-9]/.test(password)) return "Include at least one number.";
  return null;
}

export function generateOtp(): string {
  return crypto.randomInt(100000, 999999).toString();
}

export function sha256(val: string): string {
  return crypto.createHash("sha256").update(val).digest("hex");
}

// XSS protection: strips HTML angle brackets
export function sanitize(input: string): string {
  return input.replace(/[<>]/g, "").trim();
}

export async function setSession(payload: { userId: string; username: string; role: string }) {
  const token = await new SignJWT(payload)
    .setProtectedHeader({ alg: "HS256" })
    .setExpirationTime("2h")
    .sign(JWT_SECRET);

  const store = await cookies();
  store.set("sb_session", token, {
    httpOnly: true,
    sameSite: "strict",
    path: "/",
    maxAge: 7200,
  });
}

export async function getSession() {
  const store = await cookies();
  const token = store.get("sb_session")?.value;
  if (!token) return null;
  try {
    const { payload } = await jwtVerify(token, JWT_SECRET);
    return payload as { userId: string; username: string; role: string };
  } catch {
    return null;
  }
}

export function getCsrfToken(): string {
  return crypto.createHmac("sha256", CSRF_SECRET).update("csrf-token").digest("hex");
}

export function checkCsrf(req: Request): boolean {
  return req.headers.get("x-csrf-token") === getCsrfToken();
}