"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { signIn, signOut } from "@/lib/auth";
import {
  ArrowRight,
  Eye,
  EyeOff,
  HeartPulse,
  LockKeyhole,
  Mail,
  ShieldCheck,
} from "lucide-react";

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");
    setSubmitting(true);

    try {
      const user = await signIn(email, password);
      if (user.role !== "ADMIN") {
        await signOut();
        setError("This sign-in is restricted to administrator accounts.");
        return;
      }

      router.replace("/admin-portal");
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "Unable to sign in.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#0B1728]">
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(ellipse_at_15%_15%,rgba(17,107,112,0.38),transparent_42%),radial-gradient(ellipse_at_85%_85%,rgba(37,99,235,0.2),transparent_40%)]"
      />

      <div className="relative mx-auto flex min-h-screen max-w-7xl flex-col px-5 py-7 sm:px-8">
        <header className="flex items-center justify-between gap-4">
          <Link href="/admin-login" className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#116B70] text-white">
              <HeartPulse size={25} />
            </div>
            <div>
              <p className="font-bold text-white">CityCare</p>
              <p className="text-xs tracking-wide text-slate-400">
                ADMINISTRATION
              </p>
            </div>
          </Link>
          <Link
            href="/login"
            className="text-sm text-slate-300 transition hover:text-white"
          >
            General sign in
          </Link>
        </header>

        <div className="grid flex-1 items-center gap-12 py-10 lg:grid-cols-[1fr_460px]">
          <section className="hidden max-w-xl text-white lg:block">
            <div className="mb-8 inline-flex h-14 w-14 items-center justify-center rounded-2xl border border-white/10 bg-white/5 text-teal-300">
              <ShieldCheck size={30} />
            </div>
            <p className="text-sm font-semibold tracking-[0.2em] text-teal-300">
              ADMINISTRATOR ACCESS
            </p>
            <h1 className="mt-5 text-5xl font-bold leading-tight">
              Hospital operations,
              <span className="block text-slate-300">in one place.</span>
            </h1>
            <p className="mt-6 max-w-lg text-base leading-7 text-slate-400">
              Sign in to manage CityCare operations, staff, and hospital
              services from the administration portal.
            </p>
            <div className="mt-10 flex items-center gap-3 text-sm text-slate-300">
              <LockKeyhole size={18} className="text-teal-300" />
              Restricted to authorized administrators
            </div>
          </section>

          <section className="w-full max-w-md justify-self-center">
            <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-2xl shadow-black/20 sm:p-9">
              <div className="mb-8">
                <p className="mb-2 text-xs font-bold tracking-[0.18em] text-[#116B70]">
                  ADMIN PORTAL
                </p>
                <h2 className="text-3xl font-bold tracking-tight text-[#10243B]">
                  Sign in
                </h2>
                <p className="mt-3 text-sm leading-6 text-slate-500">
                  Use your administrator account to continue.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label
                    htmlFor="admin-email"
                    className="mb-2 block text-sm font-semibold text-slate-700"
                  >
                    Administrator email
                  </label>
                  <div className="relative">
                    <Mail
                      size={18}
                      className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                    />
                    <input
                      id="admin-email"
                      type="email"
                      autoComplete="username"
                      placeholder="admin@example.com"
                      value={email}
                      onChange={(event) => setEmail(event.target.value)}
                      required
                      className="h-12 w-full rounded-xl border border-slate-200 bg-white pl-11 pr-4 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-[#116B70] focus:ring-4 focus:ring-teal-700/10"
                    />
                  </div>
                </div>

                <div>
                  <div className="mb-2 flex items-center justify-between gap-3">
                    <label
                      htmlFor="admin-password"
                      className="text-sm font-semibold text-slate-700"
                    >
                      Password
                    </label>
                    <Link
                      href="/forgot-password"
                      className="text-xs font-semibold text-[#116B70] hover:underline"
                    >
                      Forgot password?
                    </Link>
                  </div>
                  <div className="relative">
                    <LockKeyhole
                      size={18}
                      className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                    />
                    <input
                      id="admin-password"
                      type={showPassword ? "text" : "password"}
                      autoComplete="current-password"
                      placeholder="Enter your password"
                      value={password}
                      onChange={(event) => setPassword(event.target.value)}
                      required
                      className="h-12 w-full rounded-xl border border-slate-200 bg-white pl-11 pr-12 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-[#116B70] focus:ring-4 focus:ring-teal-700/10"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((previous) => !previous)}
                      aria-label={showPassword ? "Hide password" : "Show password"}
                      className="absolute right-3 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-lg text-slate-400 hover:bg-slate-100 hover:text-slate-700"
                    >
                      {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                    </button>
                  </div>
                </div>

                {error && (
                  <p
                    role="alert"
                    className="rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-700"
                  >
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#10243B] px-4 text-sm font-semibold text-white shadow-sm transition hover:bg-[#183755] focus:outline-none focus:ring-4 focus:ring-[#10243B]/20 disabled:cursor-not-allowed disabled:opacity-70"
                >
                  {submitting ? "Signing in..." : "Sign in to admin portal"}
                  {!submitting && <ArrowRight size={18} />}
                </button>
              </form>

              <p className="mt-6 text-center text-xs leading-5 text-slate-500">
                This portal is for authorized administrator accounts only.
              </p>
            </div>
          </section>
        </div>

        <footer className="py-2 text-center text-xs text-slate-500">
          © 2026 CityCare Hospital
        </footer>
      </div>
    </main>
  );
}
