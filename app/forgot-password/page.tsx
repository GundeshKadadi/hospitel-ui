"use client";

import { useState } from "react";
import Link from "next/link";
import { requestPasswordReset } from "@/lib/auth";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  HeartPulse,
  LockKeyhole,
  Mail,
  ShieldCheck,
} from "lucide-react";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");
    setSubmitting(true);
    try {
      await requestPasswordReset(email);
      setSubmitted(true);
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "Unable to request a password reset.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main className="grid min-h-screen bg-[#F5F8FC] lg:grid-cols-2">
      {/* Branding panel */}
      <section className="relative hidden overflow-hidden bg-[#10243B] p-12 text-white lg:flex lg:flex-col lg:justify-between xl:p-16">
        <div className="absolute -right-24 -top-24 h-80 w-80 rounded-full bg-teal-500/10 blur-3xl" />
        <div className="absolute -bottom-24 -left-24 h-80 w-80 rounded-full bg-blue-400/10 blur-3xl" />

        <Link href="/login" className="relative flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#116B70]">
            <HeartPulse size={28} />
          </div>
          <div>
            <p className="text-xl font-bold">CityCare</p>
            <p className="text-sm text-slate-300">Hospital Management</p>
          </div>
        </Link>

        <div className="relative max-w-xl">
          <div className="mb-8 flex h-16 w-16 items-center justify-center rounded-2xl border border-white/10 bg-white/5">
            <LockKeyhole size={34} className="text-teal-300" />
          </div>

          <h1 className="text-4xl font-bold leading-tight xl:text-5xl">
            Your security,
            <span className="block text-teal-300">
              our priority.
            </span>
          </h1>

          <p className="mt-6 max-w-md text-base leading-7 text-slate-300">
            Recover access to your account through a secure password
            reset process. Your healthcare information deserves protection.
          </p>

          <div className="mt-10 flex items-start gap-3">
            <ShieldCheck size={21} className="mt-0.5 shrink-0 text-teal-300" />
            <p className="text-sm leading-6 text-slate-300">
              Never share your password or account verification codes
              with anyone.
            </p>
          </div>
        </div>

        <p className="relative text-xs text-slate-400">
          © 2026 CityCare Hospital. All rights reserved.
        </p>
      </section>

      {/* Password recovery */}
      <section className="flex min-h-screen items-center justify-center px-5 py-10 sm:px-10">
        <div className="w-full max-w-md">
          {/* Mobile branding */}
          <Link
            href="/login"
            className="mb-12 flex items-center justify-center gap-3 lg:hidden"
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#116B70] text-white">
              <HeartPulse size={28} />
            </div>
            <div>
              <p className="text-xl font-bold text-[#10243B]">CityCare</p>
              <p className="text-sm text-slate-500">Hospital Management</p>
            </div>
          </Link>

          <Link
            href="/login"
            className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-slate-500 transition hover:text-[#116B70]"
          >
            <ArrowLeft size={17} />
            Back to sign in
          </Link>

          {!submitted ? (
            <>
              <div className="mb-8">
                <div className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-[#E8F4F3] text-[#116B70]">
                  <LockKeyhole size={24} />
                </div>

                <p className="mb-2 text-sm font-semibold text-[#116B70]">
                  ACCOUNT RECOVERY
                </p>

                <h2 className="text-3xl font-bold tracking-tight text-[#10243B]">
                  Forgot your password?
                </h2>

                <p className="mt-3 text-sm leading-6 text-slate-500">
                  Enter the email associated with your account. We&apos;ll
                  guide you through the password reset process.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label
                    htmlFor="email"
                    className="mb-2 block text-sm font-semibold text-slate-700"
                  >
                    Email address
                  </label>

                  <div className="relative">
                    <Mail
                      size={19}
                      className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                    />
                    <input
                      id="email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      placeholder="you@example.com"
                      value={email}
                      onChange={(event) => setEmail(event.target.value)}
                      required
                      className="h-12 w-full rounded-xl border border-slate-200 bg-white pl-11 pr-4 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-[#116B70] focus:ring-4 focus:ring-teal-700/10"
                    />
                  </div>
                </div>

                {error && (
                  <p role="alert" className="rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-700">
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#116B70] px-4 text-sm font-semibold text-white shadow-sm transition hover:bg-[#0D565A] focus:outline-none focus:ring-4 focus:ring-teal-700/20 disabled:opacity-60"
                >
                  {submitting ? "Sending..." : "Continue"}
                  {!submitting && <ArrowRight size={18} />}
                </button>
              </form>
            </>
          ) : (
            <div className="py-4">
              <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#E8F4F3] text-[#116B70]">
                <CheckCircle2 size={30} />
              </div>

              <h2 className="text-3xl font-bold tracking-tight text-[#10243B]">
                Request received
              </h2>

              <p className="mt-4 text-sm leading-7 text-slate-500">
                If an account exists for that email, a reset link has been sent.
                The link expires in 30 minutes.
              </p>

              <button
                type="button"
                onClick={() => setSubmitted(false)}
                className="mt-6 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-[#10243B] transition hover:bg-slate-50"
              >
                Try another email
              </button>
            </div>
          )}

          <div className="mt-9 flex items-start justify-center gap-2">
            <ShieldCheck
              size={17}
              className="mt-0.5 shrink-0 text-[#116B70]"
            />
            <p className="max-w-xs text-center text-xs leading-5 text-slate-500">
              Reset links are single-use and expire after 30 minutes.
            </p>
          </div>

          <p className="mt-8 text-center text-xs text-slate-400">
            For registered patients and authorized hospital staff
          </p>
        </div>
      </section>
    </main>
  );
}