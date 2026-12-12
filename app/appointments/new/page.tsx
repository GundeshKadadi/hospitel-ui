import {
  ArrowLeft,
  CalendarDays,
  CheckCircle2,
  Clock3,
  Stethoscope,
} from "lucide-react";
import Link from "next/link";

import AppShell from "@/components/layout/app-shell";
import AppointmentForm from "@/components/appointments/appointment-form";

export default function NewAppointmentPage() {
  return (
    <AppShell>
      <div className="mx-auto space-y-6">
        {/* Breadcrumb */}
        <Link
          href="/appointments"
          className="inline-flex items-center gap-2 text-sm font-medium text-slate-500 transition hover:text-teal-700"
        >
          <ArrowLeft size={16} />
          Back to Appointments
        </Link>

        {/* Hero Header */}
        <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#10243B] via-[#173B55] to-[#116B70] p-6 text-white shadow-lg sm:p-8">
          <div className="absolute -right-12 -top-16 h-56 w-56 rounded-full border border-white/10" />
          <div className="absolute -right-2 -top-6 h-36 w-36 rounded-full border border-white/10" />

          <div className="relative z-10 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-xs font-medium text-teal-100">
                <CalendarDays size={14} />
                Appointment Management
              </div>

              <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
                Schedule an Appointment
              </h1>

              <p className="mt-2 max-w-xl text-sm leading-6 text-slate-200 sm:text-base">
                Coordinate patient visits, doctor availability, and
                consultation schedules from one place.
              </p>
            </div>

            <div className="hidden h-20 w-20 shrink-0 items-center justify-center rounded-2xl border border-white/15 bg-white/10 sm:flex">
              <CalendarDays size={38} strokeWidth={1.5} />
            </div>
          </div>

          <div className="relative z-10 mt-7 grid gap-3 border-t border-white/15 pt-5 sm:grid-cols-3">
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/10">
                <CheckCircle2 size={18} className="text-teal-200" />
              </div>
              <div>
                <p className="text-sm font-semibold">Patient selection</p>
                <p className="text-xs text-slate-300">Patient details</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/10">
                <Stethoscope size={18} className="text-teal-200" />
              </div>
              <div>
                <p className="text-sm font-semibold">Doctor assignment</p>
                <p className="text-xs text-slate-300">Consultation planning</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/10">
                <Clock3 size={18} className="text-teal-200" />
              </div>
              <div>
                <p className="text-sm font-semibold">Visit scheduling</p>
                <p className="text-xs text-slate-300">Date and time</p>
              </div>
            </div>
          </div>
        </section>

        {/* Scheduling Reminder */}
        <section className="flex items-start gap-4 rounded-2xl border border-teal-100 bg-white p-5 shadow-sm">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-teal-50 text-teal-700">
            <Clock3 size={22} />
          </div>

          <div>
            <h2 className="font-semibold text-slate-900">
              Before scheduling
            </h2>
            <p className="mt-1 text-sm leading-6 text-slate-500">
              Confirm the patient&apos;s details, select the appropriate
              doctor, and verify the requested appointment time against
              actual doctor availability.
            </p>
          </div>
        </section>

        {/* Appointment Form */}
        <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="border-b border-slate-100 px-5 py-5 sm:px-7">
            <h2 className="text-lg font-bold text-slate-900">
              Appointment Details
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Complete the required fields to schedule the patient visit.
            </p>
          </div>

          <div className="p-5 sm:p-7">
            <AppointmentForm />
          </div>
        </section>

        {/* Footer Note */}
        <div className="flex items-start gap-3 rounded-xl border border-slate-200 bg-slate-50 p-4">
          <CheckCircle2
            size={19}
            className="mt-0.5 shrink-0 text-teal-700"
          />
          <p className="text-xs leading-5 text-slate-500">
            Appointment confirmation, conflict detection, and doctor
            availability should be validated by the scheduling workflow
            before a booking is finalized.
          </p>
        </div>
      </div>
    </AppShell>
  );
}