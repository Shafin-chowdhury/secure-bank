"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [otp, setOtp] = useState("");
  const [demoOtp, setDemoOtp] = useState("");
  const [step2FA, setStep2FA] = useState(false);
  const [info, setInfo] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setInfo("");
    setDemoOtp("");
    setLoading(true);

    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });
      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "Sign in failed.");
      } else {
        setStep2FA(true);
        setInfo(data.message || "We sent a 6-digit verification code.");
        if (data.demoOtp) setDemoOtp(data.demoOtp);
      }
    } catch {
      setError("Network error while signing in.");
    } finally {
      setLoading(false);
    }
  }

  async function handleVerifyOtp(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const res = await fetch("/api/auth/verify-2fa", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, code: otp }),
      });
      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "Invalid verification code.");
      } else {
        router.push("/dashboard");
      }
    } catch {
      setError("Network error during two-factor verification.");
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
        {/* Left Side: Brand & Security Context */}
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
                Layered sign-in protection for every session.
              </h2>
              <p className="text-sm text-stone-300/90 leading-relaxed">
                Access your account balance, transfer funds, and search
                transaction records with built-in safeguards against unauthorized
                logins and common web attacks.
              </p>
            </div>

            <div className="space-y-2.5 pt-1 text-xs sm:text-sm text-stone-300">
              <div className="bg-stone-950/70 border border-stone-800/80 rounded-xl p-3.5">
                <p className="font-semibold text-emerald-400">
                  Two-Step Verification & Cooldown
                </p>
                <p className="text-stone-400 mt-0.5 leading-relaxed">
                  6-digit OTP verification plus a temporary timeout after 3
                  failed password tries.
                </p>
              </div>
              <div className="bg-stone-950/70 border border-stone-800/80 rounded-xl p-3.5">
                <p className="font-semibold text-emerald-400">
                  New-Device Alerts
                </p>
                <p className="text-stone-400 mt-0.5 leading-relaxed">
                  Notifies when a sign-in comes from a browser or device not
                  previously recorded.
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

        {/* Right Side: Horizontal-Friendly Login / 2FA Form */}
        <section className="lg:col-span-7 p-7 sm:p-10 flex flex-col justify-center space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-emerald-400">
                {step2FA ? "Two-Factor Verification" : "Member Sign-In"}
              </p>
              <h1 className="text-2xl sm:text-3xl font-bold text-white tracking-tight mt-0.5">
                {step2FA ? "Enter Security Code" : "Sign In to Your Account"}
              </h1>
            </div>
            <span className="text-xs font-medium px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-300 border border-emerald-500/25">
              {step2FA ? "Step 2 of 2" : "Step 1 of 2"}
            </span>
          </div>

          <p className="text-sm text-stone-400 leading-relaxed">
            {step2FA
              ? "Enter the 6-digit one-time code sent for this sign-in to open your dashboard."
              : "Enter your username and password below. Need help? You can reset your password anytime."}
          </p>

          {error && (
            <div className="text-sm text-rose-200 bg-rose-950/70 border border-rose-800/70 p-4 rounded-2xl leading-relaxed">
              {error}
            </div>
          )}

          {info && (
  <div className="text-sm text-emerald-200 bg-emerald-950/70 border border-emerald-800/70 p-4 rounded-2xl leading-relaxed">
    <p>{info}</p>
  </div>
)}

          {!step2FA ? (
            <form onSubmit={handleLogin} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="block text-sm font-medium text-stone-200">
                    Username
                  </label>
                  <input
                    type="text"
                    placeholder="Your username"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl bg-stone-900/90 border border-stone-700 text-base text-white placeholder:text-stone-500 focus:outline-none focus:border-emerald-400 transition"
                    required
                  />
                </div>

                <div className="space-y-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <label className="block text-sm font-medium text-stone-200">
                      Password
                    </label>
                    <Link
                      href="/forgot-password"
                      className="text-xs text-emerald-400 hover:text-emerald-300 underline underline-offset-4"
                    >
                      Forgot?
                    </Link>
                  </div>
                  <input
                    type="password"
                    placeholder="Your password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl bg-stone-900/90 border border-stone-700 text-base text-white placeholder:text-stone-500 focus:outline-none focus:border-emerald-400 transition"
                    required
                  />
                </div>
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2">
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full sm:w-auto px-7 py-3.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 disabled:opacity-50 text-stone-950 font-semibold text-base shadow-lg shadow-emerald-500/15 transition"
                >
                  {loading ? "Checking Credentials..." : "Continue to 2FA →"}
                </button>

                <p className="text-sm text-stone-400">
                  Don&apos;t have an account?{" "}
                  <Link
                    href="/register"
                    className="text-emerald-400 hover:text-emerald-300 font-semibold underline underline-offset-4"
                  >
                    Create account
                  </Link>
                </p>
              </div>
            </form>
          ) : (
            <form onSubmit={handleVerifyOtp} className="space-y-4">
              <div className="space-y-1.5">
                <label className="block text-sm font-medium text-stone-200">
                  6-Digit One-Time Code
                </label>
                <input
                  type="text"
                  placeholder="000000"
                  value={otp}
                  onChange={(e) => setOtp(e.target.value)}
                  maxLength={6}
                  className="w-full sm:max-w-xs px-4 py-3.5 rounded-xl bg-stone-900/90 border border-stone-700 text-lg text-white font-mono tracking-[0.35em] text-center placeholder:text-stone-600 focus:outline-none focus:border-emerald-400 transition"
                  required
                />
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <button
                  type="submit"
                  disabled={loading}
                  className="px-7 py-3.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 disabled:opacity-50 text-stone-950 font-semibold text-base shadow-lg shadow-emerald-500/15 transition"
                >
                  {loading ? "Verifying..." : "Verify & Open Dashboard"}
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setStep2FA(false);
                    setOtp("");
                    setInfo("");
                    setDemoOtp("");
                  }}
                  className="px-5 py-3.5 rounded-xl bg-stone-800/90 hover:bg-stone-800 text-sm text-stone-300 border border-stone-700 transition"
                >
                  Back to Password
                </button>
              </div>
            </form>
          )}
        </section>
      </div>
    </main>
  );
}