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
} from "lucide-react";

type LoginRole =
  | "STAFF"
  | "DOCTOR"
  | "NURSE"
  | "RECEPTIONIST"
  | "PHARMACIST"
  | "LAB_TECHNICIAN"
  | "PATIENT";

const roleDetails: Record<LoginRole, { label: string; home: string }> = {
  STAFF: { label: "Staff", home: "/dashboard" },
  DOCTOR: { label: "Doctor", home: "/doctor-portal" },
  NURSE: { label: "Nursing", home: "/nursing-portal" },
  RECEPTIONIST: { label: "Receptionist", home: "/receptionist-portal" },
  PHARMACIST: { label: "Pharmacy", home: "/pharmacist-portal" },
  LAB_TECHNICIAN: { label: "Laboratory", home: "/lab-technician-portal" },
  PATIENT: { label: "Patient", home: "/patient-portal" },
};

export default function RoleLoginPage({ role }: { role: LoginRole }) {
  const router = useRouter();
  const details = roleDetails[role];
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
      if (user.role !== role) {
        await signOut();
        setError(`This sign-in is for ${details.label.toLowerCase()} accounts.`);
        return;
      }

      router.replace(details.home);
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "Unable to sign in.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#F2F7F8] px-4 py-10">
      <section className="w-full max-w-md rounded-3xl border border-slate-200 bg-white p-7 shadow-xl shadow-slate-900/5 sm:p-9">
        <Link href="/login" className="inline-flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#116B70] text-white">
            <HeartPulse size={25} />
          </div>
          <div>
            <p className="font-bold text-[#10243B]">CityCare</p>
            <p className="text-xs text-slate-500">Hospital Management</p>
          </div>
        </Link>

        <div className="mb-7 mt-9">
          <p className="mb-2 text-xs font-bold tracking-[0.16em] text-[#116B70]">
            {details.label.toUpperCase()} PORTAL
          </p>
          <h1 className="text-3xl font-bold tracking-tight text-[#10243B]">
            {details.label} sign in
          </h1>
          <p className="mt-3 text-sm leading-6 text-slate-500">
            Sign in with your {details.label.toLowerCase()} account to continue.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label
              htmlFor="role-email"
              className="mb-2 block text-sm font-semibold text-slate-700"
            >
              Email address
            </label>
            <div className="relative">
              <Mail
                size={18}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
              />
              <input
                id="role-email"
                type="email"
                autoComplete="username"
                placeholder="you@example.com"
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
                htmlFor="role-password"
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
                id="role-password"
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
            className="flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#116B70] px-4 text-sm font-semibold text-white shadow-sm transition hover:bg-[#0D565A] focus:outline-none focus:ring-4 focus:ring-teal-700/20 disabled:cursor-not-allowed disabled:opacity-70"
          >
            {submitting ? "Signing in..." : `Sign in to ${details.label} portal`}
            {!submitting && <ArrowRight size={18} />}
          </button>
        </form>

        {role === "PATIENT" && (
          <p className="mt-6 text-center text-sm text-slate-500">
            New to CityCare?{" "}
            <Link
              href="/register"
              className="font-semibold text-[#116B70] hover:underline"
            >
              Create a patient account
            </Link>
          </p>
        )}

        <p className="mt-6 text-center text-xs text-slate-500">
          Wrong portal?{" "}
          <Link
            href="/login"
            className="font-semibold text-[#116B70] hover:underline"
          >
            Use general sign in
          </Link>
        </p>
      </section>
    </main>
  );
}
