import {
  ArrowLeft,
  CheckCircle2,
  ClipboardPlus,
  HeartPulse,
  ShieldCheck,
  UserRoundPlus,
} from "lucide-react";
import Link from "next/link";

import AppShell from "@/components/layout/app-shell";
import PatientForm from "@/components/patients/patient-form";

export default function RegisterPatientPage() {
  return (
    <AppShell>
      <div className="mx-auto space-y-6">
        {/* Breadcrumb */}
        <Link
          href="/patients"
          className="inline-flex items-center gap-2 text-sm font-medium text-slate-500 transition hover:text-teal-700"
        >
          <ArrowLeft size={16} />
          Back to Patients
        </Link>

        {/* Page Header */}
        <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#10243B] via-[#173B55] to-[#116B70] p-6 text-white shadow-lg sm:p-8">
          <div className="absolute -right-16 -top-20 h-64 w-64 rounded-full border border-white/10" />
          <div className="absolute -right-4 -top-8 h-40 w-40 rounded-full border border-white/10" />

          <div className="relative z-10 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-xs font-medium text-teal-100">
                <ClipboardPlus size={14} />
                Patient Management
              </div>

              <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
                Register a New Patient
              </h1>

              <p className="mt-2 max-w-xl text-sm leading-6 text-slate-200 sm:text-base">
                Create a patient profile to coordinate registration,
                appointments, clinical records, and hospital care.
              </p>
            </div>

            <div className="hidden h-20 w-20 shrink-0 items-center justify-center rounded-2xl border border-white/15 bg-white/10 sm:flex">
              <UserRoundPlus size={38} strokeWidth={1.5} />
            </div>
          </div>

          <div className="relative z-10 mt-7 grid gap-3 border-t border-white/15 pt-5 sm:grid-cols-3">
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/10">
                <CheckCircle2 size={18} className="text-teal-200" />
              </div>
              <div>
                <p className="text-sm font-semibold">Patient details</p>
                <p className="text-xs text-slate-300">Basic information</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/10">
                <HeartPulse size={18} className="text-teal-200" />
              </div>
              <div>
                <p className="text-sm font-semibold">Care coordination</p>
                <p className="text-xs text-slate-300">Hospital registration</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/10">
                <ShieldCheck size={18} className="text-teal-200" />
              </div>
              <div>
                <p className="text-sm font-semibold">Unique identity</p>
                <p className="text-xs text-slate-300">UHID assignment</p>
              </div>
            </div>
          </div>
        </section>

        {/* UHID Information */}
        <section className="relative overflow-hidden rounded-2xl border border-teal-100 bg-white p-5 shadow-sm sm:p-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-teal-50 text-teal-700">
                <ShieldCheck size={25} />
              </div>

              <div>
                <p className="text-xs font-bold uppercase tracking-[0.15em] text-teal-700">
                  Unique Hospital Identification
                </p>

                <h2 className="mt-1 text-lg font-bold text-slate-900">
                  UHID will be assigned after registration
                </h2>

                <p className="mt-1 max-w-2xl text-sm leading-6 text-slate-500">
                  Each patient should have a unique hospital identifier
                  to help link their records across hospital departments.
                </p>
              </div>
            </div>

            <div className="inline-flex w-fit shrink-0 items-center gap-2 rounded-full bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-600 ring-1 ring-slate-200">
              <span className="h-2 w-2 rounded-full bg-amber-400" />
              Pending creation
            </div>
          </div>
        </section>

        {/* Registration Form */}
        <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="border-b border-slate-100 px-5 py-5 sm:px-7">
            <h2 className="text-lg font-bold text-slate-900">
              Patient Information
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              Enter the patient details in the form below. Complete all
              required fields before submitting.
            </p>
          </div>

          <div className="p-5 sm:p-7">
            <PatientForm />
          </div>
        </section>

        {/* Privacy Note */}
        <div className="flex items-start gap-3 rounded-xl border border-slate-200 bg-slate-50 p-4">
          <ShieldCheck
            size={19}
            className="mt-0.5 shrink-0 text-teal-700"
          />

          <div>
            <p className="text-sm font-semibold text-slate-800">
              Patient information and privacy
            </p>
            <p className="mt-1 text-xs leading-5 text-slate-500">
              Enter accurate information and handle patient data according
              to your hospital&apos;s privacy and access-control policies.
            </p>
          </div>
        </div>
      </div>
    </AppShell>
  );
}