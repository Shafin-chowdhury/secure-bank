"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function ForgotPasswordPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [token, setToken] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loadingRequest, setLoadingRequest] = useState(false);
  const [loadingReset, setLoadingReset] = useState(false);

  async function handleRequestToken(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setMessage("");
    setLoadingRequest(true);

    try {
      const res = await fetch("/api/auth/forgot", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "Could not send 6-digit recovery code.");
      } else {
        setMessage(
          data.message ||
            "6-digit recovery code sent! Check your email inbox (and spam folder)."
        );
      }
    } catch {
      setError("Network error while requesting recovery code.");
    } finally {
      setLoadingRequest(false);
    }
  }

  async function handleResetPassword(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setMessage("");
    setLoadingReset(true);

    try {
      const res = await fetch("/api/auth/reset", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ token, newPassword }),
      });
      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "Password reset failed.");
      } else {
        setMessage(
          data.message || "Password updated! Redirecting you to sign in..."
        );
        setNewPassword("");
        setToken("");
        setTimeout(() => router.push("/login"), 1400);
      }
    } catch {
      setError("Network error while resetting password.");
    } finally {
      setLoadingReset(false);
    }
  }

  return (
    <main className="relative min-h-screen bg-[#090d0c] text-stone-100 flex items-center justify-center px-4 sm:px-8 py-10 overflow-hidden">
      {/* Full-page background image matching Login, Register & Dashboard */}
      <img
        src="/bank-img.jpg"
        alt=""
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 h-full w-full object-cover object-center opacity-30 scale-105"
      />
      <div className="pointer-events-none fixed inset-0 bg-gradient-to-br from-[#090d0c]/90 via-[#0d1311]/85 to-[#090d0c]/95" />

      {/* Horizontal Split Card */}
      <div className="relative w-full max-w-5xl bg-[#111715]/95 backdrop-blur-md border border-stone-800/90 rounded-3xl overflow-hidden shadow-2xl grid grid-cols-1 lg:grid-cols-12">
        {/* Left Side: Brand & Recovery Info */}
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
                  Digital Banking & Account Recovery
                </span>
              </div>
            </Link>

            <div className="space-y-2.5">
              <h2 className="text-2xl font-bold text-white leading-snug">
                Safe account recovery without compromising your vault.
              </h2>
              <p className="text-sm text-stone-300/90 leading-relaxed">
                Lost your password or locked out after repeated sign-in tries?
                Request a 6-digit recovery code sent straight to your
                registered email and set a fresh password.
              </p>
            </div>

            <div className="space-y-2.5 pt-1 text-xs sm:text-sm text-stone-300">
              <div className="bg-stone-950/70 border border-stone-800/80 rounded-xl p-3.5">
                <p className="font-semibold text-emerald-400">
                  15-Minute 6-Digit Code
                </p>
                <p className="text-stone-400 mt-0.5 leading-relaxed">
                  Recovery codes are hashed in storage, expire automatically,
                  and clear any active sign-in lockout once reset.
                </p>
              </div>
              <div className="bg-stone-950/70 border border-stone-800/80 rounded-xl p-3.5">
                <p className="font-semibold text-emerald-400">
                  Strong Password Policy
                </p>
                <p className="text-stone-400 mt-0.5 leading-relaxed">
                  New passwords must contain at least 8 characters, one
                  uppercase letter, and one number.
                </p>
              </div>
            </div>
          </div>

          <div className="pt-6 mt-6 border-t border-stone-800/80 flex items-center justify-between text-xs text-stone-400">
            <Link href="/" className="hover:text-emerald-400 transition">
              ← Back to Home
            </Link>
            <span>2FA • Encrypted Reset</span>
          </div>
        </section>

        {/* Right Side: Two-Step Recovery Forms */}
        <section className="lg:col-span-7 p-7 sm:p-10 flex flex-col justify-center space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-emerald-400">
                Account Recovery
              </p>
              <h1 className="text-2xl sm:text-3xl font-bold text-white tracking-tight mt-0.5">
                Reset Your Password
              </h1>
            </div>
            <span className="text-xs font-medium px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-300 border border-emerald-500/25">
              Email Verification
            </span>
          </div>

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

          {/* Step 1: Request 6-Digit Code */}
          <form onSubmit={handleRequestToken} className="space-y-3.5">
            <div className="space-y-1.5">
              <label className="block text-sm font-medium text-stone-200">
                Step 1 — Send 6-Digit Recovery Code to Email
              </label>
              <div className="flex flex-col sm:flex-row gap-3">
                <input
                  type="email"
                  placeholder="Enter your registered email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="flex-1 px-4 py-3 rounded-xl bg-stone-900/90 border border-stone-700 text-base text-white placeholder:text-stone-500 focus:outline-none focus:border-emerald-400 transition"
                  required
                />
                <button
                  type="submit"
                  disabled={loadingRequest}
                  className="px-6 py-3 rounded-xl bg-stone-800 hover:bg-stone-700 disabled:opacity-50 border border-stone-700 text-sm sm:text-base font-semibold text-stone-100 whitespace-nowrap transition"
                >
                  {loadingRequest ? "Sending..." : "Send Code"}
                </button>
              </div>
            </div>
          </form>

          {/* Step 2: Set New Password */}
          <form
            onSubmit={handleResetPassword}
            className="space-y-4 border-t border-stone-800/80 pt-5"
          >
            <p className="text-sm font-medium text-stone-200">
              Step 2 — Enter 6-Digit Code & Choose a New Password
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="block text-xs font-medium text-stone-400">
                  6-Digit Recovery Code
                </label>
                <input
                  type="text"
                  placeholder="000000"
                  value={token}
                  onChange={(e) => setToken(e.target.value)}
                  maxLength={6}
                  className="w-full px-4 py-3 rounded-xl bg-stone-900/90 border border-stone-700 text-lg font-mono tracking-[0.35em] text-center text-white placeholder:text-stone-600 focus:outline-none focus:border-emerald-400 transition"
                  required
                />
              </div>

              <div className="space-y-1.5">
                <label className="block text-xs font-medium text-stone-400">
                  New Password
                </label>
                <input
                  type="password"
                  placeholder="Min 8 chars, A-Z, 0-9"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-stone-900/90 border border-stone-700 text-base text-white placeholder:text-stone-500 focus:outline-none focus:border-emerald-400 transition"
                  required
                />
              </div>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
              <button
                type="submit"
                disabled={loadingReset}
                className="w-full sm:w-auto px-7 py-3.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 disabled:opacity-50 text-stone-950 font-semibold text-base shadow-lg shadow-emerald-500/15 transition"
              >
                {loadingReset ? "Updating Password..." : "Update Password →"}
              </button>

              <Link
                href="/login"
                className="text-sm text-emerald-400 hover:text-emerald-300 font-semibold underline underline-offset-4"
              >
                Back to Sign In
              </Link>
            </div>
          </form>
        </section>
      </div>
    </main>
  );
}