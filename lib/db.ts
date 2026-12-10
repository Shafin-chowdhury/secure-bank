import fs from "fs";
import path from "path";

export type User = {
  id: string;
  username: string;
  email: string;
  passwordHash: string;
  role: "USER" | "ADMIN";
  balance: number;
  failedAttempts: number;
  lockUntil: number | null;
  twoFactorCode: string | null;
  twoFactorExp: number | null;
  resetToken: string | null;
  resetTokenExp: number | null;
  devices: string[];
};

export type Transaction = {
  id: string;
  reference: string;
  sender: string;
  receiver: string;
  amount: number;
  note: string;
  createdAt: string;
};

type DBData = {
  users: User[];
  transactions: Transaction[];
};

const dbPath = path.join(process.cwd(), "data", "db.json");

export function readDB(): DBData {
  if (!fs.existsSync(dbPath)) {
    fs.mkdirSync(path.dirname(dbPath), { recursive: true });
    const initial: DBData = { users: [], transactions: [] };
    fs.writeFileSync(dbPath, JSON.stringify(initial, null, 2));
    return initial;
  }
  return JSON.parse(fs.readFileSync(dbPath, "utf-8"));
}

export function writeDB(data: DBData) {
  fs.mkdirSync(path.dirname(dbPath), { recursive: true });
  fs.writeFileSync(dbPath, JSON.stringify(data, null, 2));
}