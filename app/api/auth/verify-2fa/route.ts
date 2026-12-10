import { NextResponse } from "next/server";
import { readDB, writeDB } from "@/lib/db";
import { sanitize, setSession, sha256 } from "@/lib/security";
import { notifyUser } from "@/lib/notify";

export async function POST(req: Request) {
  const { username, code } = await req.json();
  const cleanUser = sanitize(String(username || "")).toLowerCase();
  const cleanCode = sanitize(String(code || ""));

  const db = readDB();
  const user = db.users.find((u) => u.username === cleanUser);

  if (!user || !user.twoFactorCode || !user.twoFactorExp || user.twoFactorExp < Date.now()) {
    return NextResponse.json({ error: "OTP expired or invalid. Please log in again." }, { status: 400 });
  }

  if (sha256(cleanCode) !== user.twoFactorCode) {
    return NextResponse.json({ error: "Incorrect 2FA code." }, { status: 401 });
  }

  // New device detection
  const device = req.headers.get("user-agent") || "Unknown Browser";
  if (!user.devices.includes(device)) {
    user.devices.push(device);
    await notifyUser(
      user.email,
      "New Device Login Alert",
      `New login detected for ${user.username} from device:\n${device}`
    );
  }

  user.twoFactorCode = null;
  user.twoFactorExp = null;
  writeDB(db);

  await setSession({ userId: user.id, username: user.username, role: user.role });
  return NextResponse.json({ ok: true });
}