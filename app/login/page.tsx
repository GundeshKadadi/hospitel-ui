"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { signIn } from "@/lib/auth";
import {
  Activity,
  ArrowRight,
  Eye,
  EyeOff,
  HeartPulse,
  LockKeyhole,
  Mail,
  ShieldCheck,
} from "lucide-react";

export default function LoginPage() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");
    setSubmitting(true);
    try {
      const user = await signIn(email, password);
      const roleHome: Record<string, string> = {
        ADMIN: "/admin-portal",
        STAFF: "/dashboard",
        DOCTOR: "/doctor-portal",
        NURSE: "/nursing-portal",
        RECEPTIONIST: "/receptionist-portal",
        PHARMACIST: "/pharmacist-portal",
        LAB_TECHNICIAN: "/lab-technician-portal",
        PATIENT: "/patient-portal",
      };
      router.replace(roleHome[user.role] ?? "/dashboard");
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "Unable to sign in.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main className="grid min-h-screen bg-[#F5F8FC] lg:grid-cols-2">
      {/* Left branding panel */}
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
            <Activity size={34} className="text-teal-300" />
          </div>

          <h1 className="text-4xl font-bold leading-tight xl:text-5xl">
            Better healthcare,
            <span className="block text-teal-300">
              connected care.
            </span>
          </h1>

          <p className="mt-6 max-w-md text-base leading-7 text-slate-300">
            Access appointments, medical records, prescriptions, and
            healthcare services through one secure hospital platform.
          </p>

          <div className="mt-10 space-y-5">
            {[
              "Manage appointments with ease",
              "Access your healthcare information",
              "Stay connected with your care team",
            ].map((item) => (
              <div key={item} className="flex items-center gap-3">
                <ShieldCheck size={20} className="shrink-0 text-teal-300" />
                <span className="text-sm text-slate-200">{item}</span>
              </div>
            ))}
          </div>
        </div>
        <p className="relative text-xs text-slate-400">
        © 2026 CityCare Hospital. All rights reserved.
        </p>
      </section>

      {/* Login section */}
      <section className="flex min-h-screen items-center justify-center px-5 py-10 sm:px-10">
        <div className="w-full max-w-md">
          {/* Mobile branding */}
          <Link
            href="/login"
            className="mb-10 flex items-center justify-center gap-3 lg:hidden"
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#116B70] text-white">
              <HeartPulse size={28} />
            </div>
            <div>
              <p className="text-xl font-bold text-[#10243B]">CityCare</p>
              <p className="text-sm text-slate-500">Hospital Management</p>
            </div>
          </Link>

          <div className="mb-8">
            <div className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-[#E8F4F3] text-[#116B70]">
              <LockKeyhole size={24} />
            </div>

            <p className="mb-2 text-sm font-semibold text-[#116B70]">
              WELCOME BACK
            </p>

            <h2 className="text-3xl font-bold tracking-tight text-[#10243B]">
              Sign in to your account
            </h2>

            <p className="mt-3 text-sm leading-6 text-slate-500">
              Enter your credentials to access your CityCare portal.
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
              <div className="mb-2 flex items-center justify-between">
                <label
                  htmlFor="password"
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
                  size={19}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                />

                <input
                  id="password"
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
                  {showPassword ? (
                    <EyeOff size={19} />
                  ) : (
                    <Eye size={19} />
                  )}
                </button>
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
              className="flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#116B70] px-4 text-sm font-semibold text-white shadow-sm transition hover:bg-[#0D565A] focus:outline-none focus:ring-4 focus:ring-teal-700/20"
            >
              {submitting ? "Signing in..." : "Sign In"}
              {!submitting && <ArrowRight size={18} />}
            </button>
          </form>

          <div className="my-7 flex items-center gap-4">
            <div className="h-px flex-1 bg-slate-200" />
            <span className="text-xs text-slate-400">NEW PATIENT?</span>
            <div className="h-px flex-1 bg-slate-200" />
          </div>

          <Link
            href="/register"
            className="flex h-12 w-full items-center justify-center rounded-xl border border-slate-200 bg-white text-sm font-semibold text-[#10243B] transition hover:border-[#116B70] hover:bg-[#E8F4F3]"
          >
            Create a patient account
          </Link>

          <div className="mt-8 flex items-start justify-center gap-2 text-center">
            <ShieldCheck size={17} className="mt-0.5 shrink-0 text-[#116B70]" />
            <p className="max-w-xs text-xs leading-5 text-slate-500">
              Your healthcare information should only be accessed by
              authorized users.
            </p>
          </div>

          <p className="mt-8 text-center text-xs text-slate-400">
            For authorized hospital staff and registered patients
          </p>
          <p className="mt-3 text-center text-xs text-slate-500">
            Hospital administrator?{" "}
            <Link
              href="/admin-login"
              className="font-semibold text-[#116B70] hover:underline"
            >
              Use the admin portal sign in
            </Link>
          </p>
        </div>
      </section>
    </main>
  );
}