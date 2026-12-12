import {
  ArrowLeft,
  BedDouble,
  CheckCircle2,
  ClipboardList,
  HeartPulse,
  ShieldCheck,
} from "lucide-react";
import Link from "next/link";

import AppShell from "@/components/layout/app-shell";
import AdmissionForm from "@/components/admissions/admission-form";

export default function NewAdmissionPage() {
  return (
    <AppShell>
      <div className="mx-auto space-y-6">
        {/* Breadcrumb */}
        <Link
          href="/admissions"
          className="inline-flex items-center gap-2 text-sm font-medium text-slate-500 transition hover:text-teal-700"
        >
          <ArrowLeft size={16} />
          Back to Admissions
        </Link>

        {/* Hero Header */}
        <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#10243B] via-[#173B55] to-[#116B70] p-6 text-white shadow-lg sm:p-8">
          <div className="absolute -right-16 -top-20 h-64 w-64 rounded-full border border-white/10" />
          <div className="absolute -right-4 -top-8 h-40 w-40 rounded-full border border-white/10" />

          <div className="relative z-10 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-xs font-medium text-teal-100">
                <ClipboardList size={14} />
                Inpatient Management
              </div>

              <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
                New Patient Admission
              </h1>

              <p className="mt-2 max-w-xl text-sm leading-6 text-slate-200 sm:text-base">
                Register an inpatient admission, coordinate the care team,
                and arrange the appropriate ward and bed.
              </p>
            </div>

            <div className="hidden h-20 w-20 shrink-0 items-center justify-center rounded-2xl border border-white/15 bg-white/10 sm:flex">
              <BedDouble size={38} strokeWidth={1.5} />
            </div>
          </div>

          <div className="relative z-10 mt-7 grid gap-3 border-t border-white/15 pt-5 sm:grid-cols-3">
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/10">
                <CheckCircle2 size={18} className="text-teal-200" />
              </div>
              <div>
                <p className="text-sm font-semibold">Patient verification</p>
                <p className="text-xs text-slate-300">Confirm identity</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/10">
                <HeartPulse size={18} className="text-teal-200" />
              </div>
              <div>
                <p className="text-sm font-semibold">Care assignment</p>
                <p className="text-xs text-slate-300">Doctor and ward</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/10">
                <BedDouble size={18} className="text-teal-200" />
              </div>
              <div>
                <p className="text-sm font-semibold">Bed allocation</p>
                <p className="text-xs text-slate-300">Room and bed</p>
              </div>
            </div>
          </div>
        </section>

        {/* Admission Guidance */}
        <section className="rounded-2xl border border-teal-100 bg-white p-5 shadow-sm sm:p-6">
          <div className="flex items-start gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-teal-50 text-teal-700">
              <ShieldCheck size={24} />
            </div>

            <div>
              <h2 className="text-base font-bold text-slate-900">
                Before confirming admission
              </h2>

              <p className="mt-1 text-sm leading-6 text-slate-500">
                Verify the patient&apos;s identity, admission details,
                attending doctor, and required level of care. Ensure the
                selected bed is available and suitable for the patient.
              </p>
            </div>
          </div>
        </section>

        {/* Admission Form */}
        <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="border-b border-slate-100 px-5 py-5 sm:px-7">
            <h2 className="text-lg font-bold text-slate-900">
              Admission Details
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              Complete the patient, clinical, and bed-allocation
              information below.
            </p>
          </div>

          <div className="p-5 sm:p-7">
            <AdmissionForm />
          </div>
        </section>

        {/* Footer Note */}
        <div className="flex items-start gap-3 rounded-xl border border-slate-200 bg-slate-50 p-4">
          <BedDouble
            size={19}
            className="mt-0.5 shrink-0 text-teal-700"
          />

          <p className="text-xs leading-5 text-slate-500">
            Bed availability and admission confirmation should be validated
            by the hospital workflow before the admission is finalized.
          </p>
        </div>
      </div>
    </AppShell>
  );
}