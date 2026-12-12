"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { registerPatientAccount } from "@/lib/auth";
import {
  ArrowRight,
  Eye,
  EyeOff,
  HeartPulse,
  LockKeyhole,
  Mail,
  Phone,
  ShieldCheck,
  UserRound,
} from "lucide-react";

export default function RegisterPage() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const [form, setForm] = useState({
    fullName: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
    acceptedTerms: false,
  });

  const updateField = (
    field: keyof typeof form,
    value: string | boolean
  ) => {
    setForm((previous) => ({ ...previous, [field]: value }));
    setError("");
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (form.fullName.trim().length < 2) {
      setError("Please enter your full name.");
      return;
    }

    if (!/^[6-9]\d{9}$/.test(form.phone)) {
      setError("Enter a valid 10-digit Indian mobile number.");
      return;
    }

    if (form.password.length < 8) {
      setError("Password must contain at least 8 characters.");
      return;
    }

    if (form.password !== form.confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    if (!form.acceptedTerms) {
      setError("Please accept the terms and privacy policy.");
      return;
    }

    setSubmitting(true);
    setError("");
    try {
      await registerPatientAccount({
        fullName: form.fullName,
        email: form.email,
        phone: form.phone,
        password: form.password,
      });
      router.replace("/patient-portal");
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "Unable to create your account.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main className="min-h-screen bg-[#F2F7F8] px-4 py-6 sm:px-8 sm:py-10">
      <div className="mx-auto max-w-6xl">
        <header className="flex items-center justify-between gap-4">
          <Link href="/login" className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#116B70] text-white">
              <HeartPulse size={25} />
            </div>
            <div>
              <p className="text-lg font-bold text-[#10243B]">CityCare</p>
              <p className="text-xs text-slate-500">Patient portal</p>
            </div>
          </Link>
          <p className="text-right text-sm text-slate-600">
            Already a patient?{" "}
            <Link
              href="/login"
              className="font-semibold text-[#116B70] hover:underline"
            >
              Sign in
            </Link>
          </p>
        </header>

        <div className="mt-8 grid overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-[0_24px_80px_-32px_rgba(16,36,59,0.28)] lg:grid-cols-[0.8fr_1.2fr]">
          <aside className="relative hidden flex-col justify-between overflow-hidden bg-[#E8F4F3] p-10 lg:flex xl:p-14">
            <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-teal-300/30 blur-3xl" />
            <div className="absolute -bottom-24 -left-20 h-72 w-72 rounded-full bg-blue-200/50 blur-3xl" />

            <div className="relative">
              <span className="inline-flex rounded-full border border-white/80 bg-white/70 px-3 py-1.5 text-xs font-semibold tracking-wide text-[#116B70]">
                CITYCARE PATIENT PORTAL
              </span>
              <h1 className="mt-8 text-4xl font-bold leading-tight text-[#10243B]">
                Your care,
                <span className="block text-[#116B70]">
                  connected in one place.
                </span>
              </h1>
              <p className="mt-5 max-w-sm text-base leading-7 text-slate-600">
                Create an account to stay on top of appointments, prescriptions,
                and updates from your care team.
              </p>
            </div>

            <div className="relative rounded-3xl border border-white/80 bg-white/80 p-6 shadow-sm backdrop-blur">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#E8F4F3] text-[#116B70]">
                <ShieldCheck size={24} />
              </div>
              <p className="mt-5 font-semibold text-[#10243B]">
                Your health information stays protected
              </p>
              <p className="mt-2 text-sm leading-6 text-slate-600">
                Your account gives you a secure place to manage your healthcare
                journey.
              </p>
            </div>
          </aside>

          <section className="px-5 py-8 sm:px-10 sm:py-11 lg:px-12">
            <div className="mx-auto max-w-2xl">
              <div className="mb-7">
                <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-[#E8F4F3] text-[#116B70]">
                  <UserRound size={24} />
                </div>

                <p className="mb-2 text-sm font-semibold text-[#116B70]">
                  PATIENT REGISTRATION
                </p>

                <h2 className="text-3xl font-bold tracking-tight text-[#10243B]">
                  Create your account
                </h2>

                <p className="mt-3 text-sm leading-6 text-slate-500">
                  Enter your details to get started with CityCare Hospital.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid gap-x-4 gap-y-4 sm:grid-cols-2">
                  {/* Full name */}
                  <div>
                    <label
                      htmlFor="fullName"
                      className="mb-2 block text-sm font-semibold text-slate-700"
                    >
                      Full name
                    </label>

                    <div className="relative">
                      <UserRound
                        size={18}
                        className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                      />
                      <input
                        id="fullName"
                        name="name"
                        type="text"
                        autoComplete="name"
                        placeholder="Enter your full name"
                        value={form.fullName}
                        onChange={(event) =>
                          updateField("fullName", event.target.value)
                        }
                        required
                        className="h-12 w-full rounded-xl border border-slate-200 bg-white pl-11 pr-4 text-sm outline-none transition focus:border-[#116B70] focus:ring-4 focus:ring-teal-700/10"
                      />
                    </div>
                  </div>

                  {/* Email */}
                  <div>
                    <label
                      htmlFor="email"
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
                        id="email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        placeholder="you@example.com"
                        value={form.email}
                        onChange={(event) => updateField("email", event.target.value)}
                        required
                        className="h-12 w-full rounded-xl border border-slate-200 bg-white pl-11 pr-4 text-sm outline-none transition focus:border-[#116B70] focus:ring-4 focus:ring-teal-700/10"
                      />
                    </div>
                  </div>

                  {/* Phone */}
                  <div>
                    <label
                      htmlFor="phone"
                      className="mb-2 block text-sm font-semibold text-slate-700"
                    >
                      Mobile number
                    </label>

                    <div className="relative">
                      <Phone
                        size={18}
                        className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                      />
                      <span className="absolute left-11 top-1/2 -translate-y-1/2 text-sm text-slate-500">
                        +91
                      </span>
                      <input
                        id="phone"
                        name="tel-national"
                        type="tel"
                        inputMode="numeric"
                        autoComplete="tel-national"
                        maxLength={10}
                        placeholder="10-digit mobile number"
                        value={form.phone}
                        onChange={(event) =>
                          updateField(
                            "phone",
                            event.target.value.replace(/\D/g, "").slice(0, 10)
                          )
                        }
                        required
                        className="h-12 w-full rounded-xl border border-slate-200 bg-white pl-[4.5rem] pr-4 text-sm outline-none transition focus:border-[#116B70] focus:ring-4 focus:ring-teal-700/10"
                      />
                    </div>
                  </div>

                  {/* Password */}
                  <div>
                    <label
                      htmlFor="password"
                      className="mb-2 block text-sm font-semibold text-slate-700"
                    >
                      Password
                    </label>

                    <div className="relative">
                      <LockKeyhole
                        size={18}
                        className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                      />
                      <input
                        id="password"
                        name="new-password"
                        type={showPassword ? "text" : "password"}
                        autoComplete="new-password"
                        placeholder="Minimum 8 characters"
                        minLength={8}
                        value={form.password}
                        onChange={(event) =>
                          updateField("password", event.target.value)
                        }
                        required
                        className="h-12 w-full rounded-xl border border-slate-200 bg-white pl-11 pr-12 text-sm outline-none transition focus:border-[#116B70] focus:ring-4 focus:ring-teal-700/10"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword((previous) => !previous)}
                        aria-label={showPassword ? "Hide password" : "Show password"}
                        className="absolute right-3 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-lg text-slate-400 hover:bg-slate-100"
                      >
                        {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                      </button>
                    </div>
                  </div>

                  {/* Confirm password */}
                  <div>
                    <label
                      htmlFor="confirmPassword"
                      className="mb-2 block text-sm font-semibold text-slate-700"
                    >
                      Confirm password
                    </label>

                    <div className="relative">
                      <LockKeyhole
                        size={18}
                        className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                      />
                      <input
                        id="confirmPassword"
                        name="confirm-password"
                        type={showConfirmPassword ? "text" : "password"}
                        autoComplete="new-password"
                        placeholder="Re-enter your password"
                        value={form.confirmPassword}
                        onChange={(event) =>
                          updateField("confirmPassword", event.target.value)
                        }
                        required
                        className="h-12 w-full rounded-xl border border-slate-200 bg-white pl-11 pr-12 text-sm outline-none transition focus:border-[#116B70] focus:ring-4 focus:ring-teal-700/10"
                      />
                      <button
                        type="button"
                        onClick={() =>
                          setShowConfirmPassword((previous) => !previous)
                        }
                        aria-label={
                          showConfirmPassword ? "Hide password" : "Show password"
                        }
                        className="absolute right-3 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-lg text-slate-400 hover:bg-slate-100"
                      >
                        {showConfirmPassword ? (
                          <EyeOff size={18} />
                        ) : (
                          <Eye size={18} />
                        )}
                      </button>
                    </div>
                  </div>
                </div>

                {/* Terms */}
                <label className="flex cursor-pointer items-start gap-3 pt-1 text-sm leading-5 text-slate-600">
                  <input
                    type="checkbox"
                    checked={form.acceptedTerms}
                    onChange={(event) =>
                      updateField("acceptedTerms", event.target.checked)
                    }
                    className="mt-1 h-4 w-4 shrink-0 accent-[#116B70]"
                  />
                  <span>
                    I agree to the terms of service and privacy policy.
                  </span>
                </label>

                {/* Validation message */}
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
                  className="flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#116B70] px-4 text-sm font-semibold text-white shadow-sm transition hover:bg-[#0D565A] focus:outline-none focus:ring-4 focus:ring-teal-700/20"
                >
                  {submitting ? "Creating account..." : "Create Account"}
                  {!submitting && <ArrowRight size={18} />}
                </button>
              </form>

              <div className="mt-7 flex items-start justify-center gap-2">
                <ShieldCheck
                  size={17}
                  className="mt-0.5 shrink-0 text-[#116B70]"
                />
                <p className="max-w-xs text-center text-xs leading-5 text-slate-500">
                  Your account and medical information must be protected
                  through secure authentication.
                </p>
              </div>
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}
