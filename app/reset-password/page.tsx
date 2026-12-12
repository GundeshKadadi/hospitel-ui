"use client";

import { Suspense, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { confirmPasswordReset } from "@/lib/auth";

function ResetPasswordForm() {
  const searchParams = useSearchParams();
  const token = searchParams.get("token") ?? "";
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    if (!token) {
      setError("This reset link is invalid or expired.");
      return;
    }
    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    setSubmitting(true);
    try {
      await confirmPasswordReset(token, password);
      setSuccess(true);
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "Unable to reset your password.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#F5F8FC] px-5 py-10">
      <section className="w-full max-w-md rounded-xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
        <p className="text-sm font-semibold text-[#116B70]">CITYCARE ACCOUNT</p>
        <h1 className="mt-2 text-2xl font-bold text-[#10243B]">Set a new password</h1>
        {success ? (
          <div className="mt-5 space-y-4">
            <p role="status" className="text-sm text-emerald-800">Your password has been reset. Sign in with the new password.</p>
            <Link href="/login" className="inline-flex h-11 items-center rounded-lg bg-[#116B70] px-4 text-sm font-semibold text-white">Go to sign in</Link>
          </div>
        ) : token ? (
          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <div>
              <label htmlFor="new-password" className="mb-2 block text-sm font-semibold text-slate-700">New password</label>
              <input id="new-password" type="password" autoComplete="new-password" minLength={8} maxLength={128} required value={password} onChange={(event) => setPassword(event.target.value)} className="h-12 w-full rounded-lg border border-slate-300 px-3 text-sm outline-none focus:border-[#116B70] focus:ring-4 focus:ring-teal-700/10" />
            </div>
            <div>
              <label htmlFor="confirm-password" className="mb-2 block text-sm font-semibold text-slate-700">Confirm new password</label>
              <input id="confirm-password" type="password" autoComplete="new-password" minLength={8} maxLength={128} required value={confirmPassword} onChange={(event) => setConfirmPassword(event.target.value)} className="h-12 w-full rounded-lg border border-slate-300 px-3 text-sm outline-none focus:border-[#116B70] focus:ring-4 focus:ring-teal-700/10" />
            </div>
            {error && <p role="alert" className="rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700">{error}</p>}
            <button type="submit" disabled={submitting} className="h-12 w-full rounded-lg bg-[#116B70] px-4 text-sm font-semibold text-white hover:bg-[#0D565A] disabled:opacity-60">{submitting ? "Updating password..." : "Reset password"}</button>
          </form>
        ) : (
          <div className="mt-5 space-y-4">
            <p className="text-sm text-slate-600">This reset link is missing or invalid. Request a new one to continue.</p>
            <Link href="/forgot-password" className="text-sm font-semibold text-[#116B70] hover:underline">Request another reset link</Link>
          </div>
        )}
      </section>
    </main>
  );
}

export default function ResetPasswordPage() {
  return (
    <Suspense fallback={<main className="flex min-h-screen items-center justify-center bg-[#F5F8FC] text-sm text-slate-600">Loading reset form...</main>}>
      <ResetPasswordForm />
    </Suspense>
  );
}