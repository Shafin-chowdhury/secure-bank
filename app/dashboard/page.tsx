"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

type UserInfo = {
  username: string;
  role: "USER" | "ADMIN";
  balance: number;
};

type TransactionItem = {
  id: string;
  reference: string;
  sender: string;
  receiver: string;
  amount: number;
  note: string;
  createdAt: string;
};

export default function DashboardPage() {
  const router = useRouter();
  const [user, setUser] = useState<UserInfo | null>(null);
  const [csrfToken, setCsrfToken] = useState("");
  const [transactions, setTransactions] = useState<TransactionItem[]>([]);
  const [search, setSearch] = useState("");

  const [receiverUsername, setReceiverUsername] = useState("");
  const [amount, setAmount] = useState("");
  const [note, setNote] = useState("");
  const [status, setStatus] = useState<{ type: "ok" | "err"; text: string } | null>(
    null
  );
  const [loading, setLoading] = useState(true);
  const [sending, setSending] = useState(false);

  async function fetchTransactions(query = "") {
    const txRes = await fetch(`/api/transactions?q=${encodeURIComponent(query)}`);
    if (txRes.ok) {
      const txData = await txRes.json();
      setTransactions(txData.transactions || []);
    }
  }

  async function initDashboard() {
    setLoading(true);
    try {
      const meRes = await fetch("/api/me");
      if (!meRes.ok) {
        router.push("/login");
        return;
      }
      const meData = await meRes.json();
      setUser(meData.user);
      setCsrfToken(meData.csrfToken || "");
      await fetchTransactions("");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    initDashboard();
  }, []);

  async function handleSearchChange(value: string) {
    setSearch(value);
    await fetchTransactions(value);
  }

  async function handleTransfer(e: React.FormEvent) {
    e.preventDefault();
    setStatus(null);
    setSending(true);

    try {
      const res = await fetch("/api/transactions/transfer", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-csrf-token": csrfToken,
        },
        body: JSON.stringify({
          receiverUsername,
          amount: Number(amount),
          note,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        setStatus({ type: "err", text: data.error || "Transfer failed." });
        return;
      }

      setStatus({
        type: "ok",
        text: `Sent $${Number(amount).toFixed(2)} to ${receiverUsername} (${data.transaction.reference})`,
      });
      setReceiverUsername("");
      setAmount("");
      setNote("");
      await initDashboard();
    } catch {
      setStatus({ type: "err", text: "Network error while sending funds." });
    } finally {
      setSending(false);
    }
  }

  async function handleLogout() {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/login");
  }

  if (loading) {
    return (
      <main className="relative min-h-screen bg-[#090d0c] text-stone-300 flex items-center justify-center text-base">
        Loading your SecureBank dashboard...
      </main>
    );
  }

  return (
    <main className="relative min-h-screen bg-[#090d0c] text-stone-100 px-4 sm:px-8 py-8 sm:py-10 overflow-hidden">
      {/* Full-page background image matching Login & Register */}
      <img
        src="/bank-img.jpg"
        alt=""
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 h-full w-full object-cover object-center opacity-30 scale-105"
      />
      <div className="pointer-events-none fixed inset-0 bg-gradient-to-br from-[#090d0c]/90 via-[#0d1311]/85 to-[#090d0c]/95" />

      <div className="relative max-w-6xl mx-auto space-y-6">
        {/* Top Navigation Bar */}
        <header className="bg-[#111715]/95 backdrop-blur-md border border-stone-800/90 rounded-3xl px-6 sm:px-8 py-5 flex flex-wrap items-center justify-between gap-4 shadow-2xl">
          <div className="flex items-center gap-4">
            <Link href="/" className="flex items-center gap-3.5 group">
              <div className="h-11 w-11 rounded-xl bg-emerald-500/15 border border-emerald-400/30 flex items-center justify-center text-emerald-400 font-extrabold text-lg">
                SB
              </div>
              <div>
                <div className="flex items-center gap-2.5">
                  <span className="text-xl font-bold tracking-tight text-white group-hover:text-emerald-300 transition">
                    SecureBank
                  </span>
                  <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">
                    {user?.role}
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-stone-400 mt-0.5">
                  Signed in as{" "}
                  <span className="text-stone-100 font-semibold">
                    {user?.username}
                  </span>
                </p>
              </div>
            </Link>
          </div>

          <div className="flex items-center gap-3">
            <span className="hidden md:inline-flex items-center gap-2 text-xs text-emerald-300 bg-emerald-500/10 border border-emerald-500/25 px-3.5 py-2 rounded-full">
              <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
              2FA • CSRF • XSS • SQLi Protected
            </span>
            <button
              onClick={handleLogout}
              className="px-5 py-2.5 rounded-xl bg-stone-800/90 hover:bg-stone-800 text-sm font-semibold text-stone-100 border border-stone-700 transition"
            >
              Sign Out
            </button>
          </div>
        </header>

        {/* Middle Row: Account Balance + Quick Transfer */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Available Balance Card */}
          <section className="lg:col-span-5 bg-gradient-to-br from-[#151e1b]/95 via-[#111715]/95 to-[#0d1210]/95 backdrop-blur-md border border-stone-800/90 rounded-3xl p-7 sm:p-8 flex flex-col justify-between space-y-6 shadow-2xl">
            <div className="space-y-2">
              <p className="text-xs font-semibold uppercase tracking-wider text-emerald-400">
                Account Overview
              </p>
              <h2 className="text-base sm:text-lg font-medium text-stone-300">
                Available Balance
              </h2>
              <p className="text-4xl sm:text-5xl font-extrabold tracking-tight text-white pt-1">
                ${user ? user.balance.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 }) : "0.00"}
              </p>
            </div>

            <div className="space-y-2.5 pt-5 border-t border-stone-800/80 text-xs sm:text-sm text-stone-300">
              <div className="bg-stone-950/70 border border-stone-800/80 rounded-xl p-3.5">
                <p className="font-semibold text-emerald-400">
                  Active Session & Transfer Guard
                </p>
                <p className="text-stone-400 mt-0.5 leading-relaxed">
                  Every transfer is validated with a CSRF token, input
                  sanitization, and server-side balance checks.
                </p>
              </div>
            </div>
          </section>

          {/* Transfer Funds Card */}
          <form
            onSubmit={handleTransfer}
            className="lg:col-span-7 bg-[#111715]/95 backdrop-blur-md border border-stone-800/90 rounded-3xl p-7 sm:p-8 space-y-5 shadow-2xl"
          >
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-emerald-400">
                Instant Payment
              </p>
              <h2 className="text-2xl font-bold text-white tracking-tight mt-0.5">
                Transfer Funds
              </h2>
              <p className="text-sm text-stone-400 mt-1">
                Send money securely to another registered SecureBank member.
              </p>
            </div>

            {status && (
              <div
                className={`text-sm p-4 rounded-2xl border leading-relaxed ${
                  status.type === "err"
                    ? "text-rose-200 bg-rose-950/70 border-rose-800/70"
                    : "text-emerald-200 bg-emerald-950/70 border-emerald-800/70"
                }`}
              >
                {status.text}
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="block text-sm font-medium text-stone-200">
                  Recipient Username
                </label>
                <input
                  type="text"
                  placeholder="Enter username"
                  value={receiverUsername}
                  onChange={(e) => setReceiverUsername(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-stone-900/90 border border-stone-700 text-base text-white placeholder:text-stone-500 focus:outline-none focus:border-emerald-400 transition"
                  required
                />
              </div>

              <div className="space-y-1.5">
                <label className="block text-sm font-medium text-stone-200">
                  Amount ($)
                </label>
                <input
                  type="number"
                  step="0.01"
                  min="0.01"
                  placeholder="0.00"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-stone-900/90 border border-stone-700 text-base text-white placeholder:text-stone-500 focus:outline-none focus:border-emerald-400 transition"
                  required
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="block text-sm font-medium text-stone-200">
                Reference Note (Optional)
              </label>
              <input
                type="text"
                placeholder="What is this transfer for?"
                value={note}
                onChange={(e) => setNote(e.target.value)}
                className="w-full px-4 py-3 rounded-xl bg-stone-900/90 border border-stone-700 text-base text-white placeholder:text-stone-500 focus:outline-none focus:border-emerald-400 transition"
              />
            </div>

            <button
              type="submit"
              disabled={sending}
              className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 disabled:opacity-50 text-stone-950 font-semibold text-base shadow-lg shadow-emerald-500/15 transition"
            >
              {sending ? "Sending Funds..." : "Send Money →"}
            </button>
          </form>
        </div>

        {/* Bottom Section: Searchable Transaction Ledger / Admin View */}
        <section className="bg-[#111715]/95 backdrop-blur-md border border-stone-800/90 rounded-3xl p-7 sm:p-8 space-y-5 shadow-2xl">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-emerald-400">
                {user?.role === "ADMIN" ? "Admin Oversight" : "Activity Ledger"}
              </p>
              <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight mt-0.5">
                {user?.role === "ADMIN"
                  ? "All Bank Transactions"
                  : "Recent Transactions"}
              </h2>
              <p className="text-sm text-stone-400 mt-0.5">
                Search instantly by reference ID, sender, recipient, or note.
              </p>
            </div>

            <input
              type="text"
              placeholder="Search reference, user, or note..."
              value={search}
              onChange={(e) => handleSearchChange(e.target.value)}
              className="w-full sm:w-80 px-4 py-3 rounded-xl bg-stone-900/90 border border-stone-700 text-base text-white placeholder:text-stone-500 focus:outline-none focus:border-emerald-400 transition"
            />
          </div>

          <div className="overflow-x-auto rounded-2xl border border-stone-800/80">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-stone-950/80 border-b border-stone-800 text-xs sm:text-sm uppercase tracking-wider text-stone-400">
                  <th className="py-3.5 px-4">Reference</th>
                  <th className="py-3.5 px-4">From</th>
                  <th className="py-3.5 px-4">To</th>
                  <th className="py-3.5 px-4">Amount</th>
                  <th className="py-3.5 px-4">Note</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-800/70 text-sm sm:text-base">
                {transactions.length === 0 ? (
                  <tr>
                    <td
                      colSpan={5}
                      className="py-8 text-center text-sm sm:text-base text-stone-500"
                    >
                      No matching transactions found.
                    </td>
                  </tr>
                ) : (
                  transactions.map((tx) => (
                    <tr
                      key={tx.id}
                      className="hover:bg-stone-900/60 transition"
                    >
                      <td className="py-3.5 px-4 font-mono text-sm text-emerald-400 font-semibold">
                        {tx.reference}
                      </td>
                      <td className="py-3.5 px-4 text-stone-200">
                        {tx.sender}
                      </td>
                      <td className="py-3.5 px-4 text-stone-200">
                        {tx.receiver}
                      </td>
                      <td className="py-3.5 px-4 font-bold text-white">
                        ${Number(tx.amount).toFixed(2)}
                      </td>
                      <td className="py-3.5 px-4 text-stone-400">{tx.note}</td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </main>
  );
}