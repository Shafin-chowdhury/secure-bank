"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function RegisterPage() {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleRegister(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setMessage("");
    setLoading(true);

    try {
      const res = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, email, password }),
      });
      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "Could not create account.");
      } else {
        setMessage(
          data.message || "Your account is ready! Redirecting to sign in..."
        );
        setTimeout(() => router.push("/login"), 1100);
      }
    } catch {
      setError("Network error while creating your account.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="relative min-h-screen bg-[#090d0c] text-stone-100 flex items-center justify-center px-4 sm:px-8 py-10 overflow-hidden">
      {/* Full-page background image from public/ */}
      <img
        src="/bank-img.jpg"
        alt=""
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 h-full w-full object-cover object-center opacity-30 scale-105"
      />
      <div className="pointer-events-none fixed inset-0 bg-gradient-to-br from-[#090d0c]/90 via-[#0d1311]/85 to-[#090d0c]/95" />

      {/* Horizontal Split Card */}
      <div className="relative w-full max-w-5xl bg-[#111715]/95 backdrop-blur-md border border-stone-800/90 rounded-3xl overflow-hidden shadow-2xl grid grid-cols-1 lg:grid-cols-12">
        {/* Left Side: Brand & Account Security Info */}
        <section className="lg:col-span-5 p-7 sm:p-9 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-stone-800/90 bg-gradient-to-br from-[#151e1b] via-[#111715] to-[#0d1210]">
          <div className="space-y-6">
            <Link href="/" className="inline-flex items-center gap-3 group">
              <div className="h-11 w-11 rounded-xl bg-emerald-500/15 border border-emerald-400/30 flex items-center justify-center text-emerald-400 font-extrabold text-lg">
                SB
              </div>
              <div>
                <span className="text-xl font-bold tracking-tight text-white block leading-none group-hover:text-emerald-300 transition">
                  SecureBank
                </span>
                <span className="text-xs text-stone-400">
                  Digital Banking & Admin Access
                </span>
              </div>
            </Link>

            <div className="space-y-2.5">
              <h2 className="text-2xl font-bold text-white leading-snug">
                Start with a safer banking profile from day one.
              </h2>
              <p className="text-sm text-stone-300/90 leading-relaxed">
                Open an account in just a moment to check balances, transfer
                funds, and search transaction history under layered security
                controls.
              </p>
            </div>

            <div className="space-y-2.5 pt-1 text-xs sm:text-sm text-stone-300">
              <div className="bg-stone-950/70 border border-stone-800/80 rounded-xl p-3.5">
                <p className="font-semibold text-emerald-400">
                  Hashed Passwords & Strength Rules
                </p>
                <p className="text-stone-400 mt-0.5 leading-relaxed">
                  Requires at least 8 characters, one uppercase letter, and one
                  number—stored securely with bcrypt hashing.
                </p>
              </div>
              <div className="bg-stone-950/70 border border-stone-800/80 rounded-xl p-3.5">
                <p className="font-semibold text-emerald-400">
                  2FA & New-Device Monitoring
                </p>
                <p className="text-stone-400 mt-0.5 leading-relaxed">
                  Uses one-time verification codes, 3-attempt lockouts, and
                  alerts when a new device signs in.
                </p>
              </div>
            </div>
          </div>

          <div className="pt-6 mt-6 border-t border-stone-800/80 flex items-center justify-between text-xs text-stone-400">
            <Link href="/" className="hover:text-emerald-400 transition">
              ← Back to Home
            </Link>
            <span>SQLi • XSS • CSRF Protected</span>
          </div>
        </section>

        {/* Right Side: Horizontal-Friendly Registration Form */}
        <section className="lg:col-span-7 p-7 sm:p-10 flex flex-col justify-center space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-emerald-400">
                New Member Enrollment
              </p>
              <h1 className="text-2xl sm:text-3xl font-bold text-white tracking-tight mt-0.5">
                Create Your Account
              </h1>
            </div>
            <span className="text-xs font-medium px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-300 border border-emerald-500/25">
              Encrypted Vault
            </span>
          </div>

          <p className="text-sm text-stone-400 leading-relaxed">
            Pick a unique username, enter your email for security codes and
            device alerts, and choose a strong password.
          </p>

          {error && (
            <div className="text-sm text-rose-200 bg-rose-950/70 border border-rose-800/70 p-4 rounded-2xl leading-relaxed">
              {error}
            </div>
          )}

          {message && (
            <div className="text-sm text-emerald-200 bg-emerald-950/70 border border-emerald-800/70 p-4 rounded-2xl leading-relaxed">
              {message}
            </div>
          )}

          <form onSubmit={handleRegister} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="block text-sm font-medium text-stone-200">
                  Username
                </label>
                <input
                  type="text"
                  placeholder="Choose a username"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-stone-900/90 border border-stone-700 text-base text-white placeholder:text-stone-500 focus:outline-none focus:border-emerald-400 transition"
                  required
                />
              </div>

              <div className="space-y-1.5">
                <label className="block text-sm font-medium text-stone-200">
                  Email Address
                </label>
                <input
                  type="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-stone-900/90 border border-stone-700 text-base text-white placeholder:text-stone-500 focus:outline-none focus:border-emerald-400 transition"
                  required
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="block text-sm font-medium text-stone-200">
                Password
              </label>
              <input
                type="password"
                placeholder="Min 8 chars, 1 uppercase letter, and 1 number"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-3 rounded-xl bg-stone-900/90 border border-stone-700 text-base text-white placeholder:text-stone-400 focus:outline-none focus:border-emerald-400 transition"
                required
              />
              <p className="text-xs sm:text-sm text-stone-400 pt-0.5">
                Must be at least 8 characters long with at least one uppercase
                letter (A–Z) and one number (0–9).
              </p>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2">
              <button
                type="submit"
                disabled={loading}
                className="w-full sm:w-auto px-7 py-3.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 disabled:opacity-50 text-stone-950 font-semibold text-base shadow-lg shadow-emerald-500/15 transition"
              >
                {loading ? "Creating Account..." : "Create Account →"}
              </button>

              <p className="text-sm text-stone-400">
                Already have an account?{" "}
                <Link
                  href="/login"
                  className="text-emerald-400 hover:text-emerald-300 font-semibold underline underline-offset-4"
                >
                  Sign in instead
                </Link>
              </p>
            </div>
          </form>
        </section>
      </div>
    </main>
  );
}