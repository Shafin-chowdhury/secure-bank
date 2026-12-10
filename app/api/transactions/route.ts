import { NextResponse } from "next/server";
import { readDB } from "@/lib/db";
import { getSession, sanitize } from "@/lib/security";

export async function GET(req: Request) {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { searchParams } = new URL(req.url);
  const q = sanitize(searchParams.get("q") || "").toLowerCase();

  const db = readDB();
  const visible =
    session.role === "ADMIN"
      ? db.transactions
      : db.transactions.filter((t) => t.sender === session.username || t.receiver === session.username);

  const filtered = q
    ? visible.filter(
        (t) =>
          t.reference.toLowerCase().includes(q) ||
          t.sender.toLowerCase().includes(q) ||
          t.receiver.toLowerCase().includes(q) ||
          t.note.toLowerCase().includes(q)
      )
    : visible;

  return NextResponse.json({ transactions: filtered.slice().reverse() });
}