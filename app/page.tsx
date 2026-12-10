import Link from "next/link";

export default function HomePage() {
  return (
    <main className="relative min-h-screen bg-[#090d0c] text-stone-100 flex items-center justify-center px-4 sm:px-8 py-10 overflow-hidden">
      <img
        src="/bank-img.jpg"
        alt=""
        aria-hidden="true"
        className="pointer-events-none fixed inset-10 w-full object-cover object-center opacity-30 scale-105"
      />
      <div className="pointer-events-none fixed inset-0 bg-gradient-to-br from-[#090d0c]/90 via-[#0d1311]/80 to-[#090d0c]/95" />

      <div className="relative w-full max-w-6xl bg-[#111715]/95 backdrop-blur-md border border-stone-800/90 rounded-3xl overflow-hidden shadow-2xl grid grid-cols-1 lg:grid-cols-12">
        <section className="lg:col-span-7 p-7 sm:p-10 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-stone-800/90 bg-gradient-to-br from-[#141c19]/95 via-[#111715]/95 to-[#0e1311]/95">
          <div className="space-y-6">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-3.5">
                <div className="h-11 w-11 rounded-xl bg-emerald-500/15 border border-emerald-400/30 flex items-center justify-center text-emerald-400 font-extrabold text-lg tracking-tight">
                  SB
                </div>
                <div>
                  <span className="text-xl font-bold tracking-tight text-white block leading-none">
                    SecureBank
                  </span>
                  <span className="text-xs text-stone-400">
                    Digital Banking & Account Access
                  </span>
                </div>
              </div>

              <span className="text-xs font-medium px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-300 border border-emerald-500/25">
                Protected Session
              </span>
            </div>

            <div className="relative h-56 sm:h-64 w-full rounded-2xl overflow-hidden border border-stone-800 bg-stone-900">
              <img
                src="/bank-cover.jpg"
                alt="SecureBank architectural branch and vault"
                className="h-full w-full object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#111715]/85 via-transparent to-transparent" />
              <p className="absolute bottom-3.5 left-4 right-4 text-xs text-stone-200 bg-black/55 backdrop-blur-xs px-3.5 py-1.5 rounded-lg border border-white/10 w-fit">
                Built for safe transfers, account oversight, and everyday peace of mind.
              </p>
            </div>

            <div className="space-y-3">
              <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-white leading-snug">
                Banking that feels effortless, with security working quietly in the background.
              </h1>
              <p className="text-sm sm:text-[15px] text-stone-300/90 leading-relaxed">
                Manage your balance, send money between accounts, and search
                through past activity in one clean workspace. Every account is
                backed by strong password standards, encrypted credentials,
                two-step sign-in codes, temporary lockouts after repeated failed
                attempts, and alerts whenever a new device logs in.
              </p>
            </div>
          </div>

          <div className="pt-6 mt-8 border-t border-stone-800/80 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs sm:text-sm text-stone-400">
            <span>• 2FA & Password Recovery</span>
            <span>• New-Device Alerts</span>
            <span>• SQLi, XSS & CSRF Defenses</span>
          </div>
        </section>

        {/* Right Column: Login & Register Hub */}
        <section className="lg:col-span-5 p-7 sm:p-10 flex flex-col justify-center bg-[#121816]/95">
          <div className="space-y-7">
            <div className="space-y-2">
              <p className="text-xs font-semibold uppercase tracking-wider text-emerald-400">
                Account Portal
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold text-white">
                Get Started
              </h2>
              <p className="text-sm text-stone-400 leading-relaxed">
                Sign in to access your dashboard and transfer funds, or open a
                new account in just a moment.
              </p>
            </div>

            <div className="space-y-3.5">
              <Link
                href="/login"
                className="w-full flex items-center justify-between px-5 py-4 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-stone-950 font-semibold text-sm shadow-lg shadow-emerald-500/15 transition"
              >
                <span>Sign In to Your Account</span>
                <span aria-hidden="true">→</span>
              </Link>

              <Link
                href="/register"
                className="w-full flex items-center justify-between px-5 py-4 rounded-xl bg-stone-800/90 hover:bg-stone-800 text-stone-100 font-semibold text-sm border border-stone-700 transition"
              >
                <span>Create a New Account</span>
                <span aria-hidden="true">+</span>
              </Link>
            </div>

            <div className="bg-stone-950/75 border border-stone-800/90 rounded-2xl p-5 space-y-2 text-xs sm:text-sm text-stone-400">
              <p className="font-semibold text-stone-200">
                Need help getting back in?
              </p>
              <p className="leading-relaxed">
                If you forgot your password or your account is in a cooldown
                after failed sign-in tries, you can request a reset token.
              </p>
              <Link
                href="/forgot-password"
                className="inline-block pt-1 text-emerald-400 hover:text-emerald-300 font-medium underline underline-offset-4 transition"
              >
                Reset your password
              </Link>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}