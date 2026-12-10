import { NextResponse } from "next/server";
import { readDB } from "@/lib/db";
import { getCsrfToken, getSession } from "@/lib/security";

export async function GET() {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const db = readDB();
  const user = db.users.find((u) => u.id === session.userId);
  if (!user) return NextResponse.json({ error: "Not found" }, { status: 404 });

  return NextResponse.json({
    user: { username: user.username, role: user.role, balance: user.balance },
    csrfToken: getCsrfToken(),
  });
}