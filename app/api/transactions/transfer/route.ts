import crypto from "crypto";
import { NextResponse } from "next/server";
import { readDB, writeDB } from "@/lib/db";
import { checkCsrf, getSession, sanitize } from "@/lib/security";

export async function POST(req: Request) {
  if (!checkCsrf(req)) {
    return NextResponse.json({ error: "CSRF validation failed." }, { status: 403 });
  }

  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { receiverUsername, amount, note } = await req.json();
  const toUser = sanitize(String(receiverUsername || "")).toLowerCase();
  const amt = Number(amount);

  if (!toUser || !Number.isFinite(amt) || amt <= 0) {
    return NextResponse.json({ error: "Invalid recipient or amount." }, { status: 400 });
  }
  if (toUser === session.username) {
    return NextResponse.json({ error: "Cannot send money to yourself." }, { status: 400 });
  }

  const db = readDB();
  const sender = db.users.find((u) => u.id === session.userId);
  const receiver = db.users.find((u) => u.username === toUser);

  if (!sender || !receiver) {
    return NextResponse.json({ error: "Recipient username not found." }, { status: 404 });
  }
  if (sender.balance < amt) {
    return NextResponse.json({ error: "Insufficient balance." }, { status: 400 });
  }

  sender.balance -= amt;
  receiver.balance += amt;

  const tx = {
    id: crypto.randomUUID(),
    reference: "TX-" + crypto.randomBytes(3).toString("hex").toUpperCase(),
    sender: sender.username,
    receiver: receiver.username,
    amount: amt,
    note: sanitize(String(note || "")) || "Transfer",
    createdAt: new Date().toISOString(),
  };

  db.transactions.push(tx);
  writeDB(db);

  return NextResponse.json({ transaction: tx });
}