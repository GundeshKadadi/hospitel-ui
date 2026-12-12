"use client";

import Link from "next/link";
import { Suspense } from "react";
import { useParams, useRouter } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  CalendarDays,
  CheckCircle2,
  Clock3,
  Languages,
  MapPin,
  Star,
  Stethoscope,
  Video,
} from "lucide-react";

import { getDoctorById } from "@/lib/patient-portal/doctors";
import { Button } from "@/components/ui/button";

function DoctorProfileContent() {
  const params = useParams<{ id: string }>();
  const router = useRouter();

  const doctor = getDoctorById(params.id);

  if (!doctor) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center px-5 text-center">
        <Stethoscope className="h-12 w-12 text-slate-300" />

        <h1 className="mt-4 text-2xl font-bold text-[#10243B]">
          Doctor not found
        </h1>

        <p className="mt-2 text-sm text-slate-500">
          This doctor profile may no longer be available.
        </p>

        <Button
          onClick={() => router.push("/patient-portal/doctors")}
          className="mt-5 bg-[#116B70] hover:bg-[#0D575B]"
        >
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to doctors
        </Button>
      </div>
    );
  }

  return (
    <div className="mx-auto space-y-7">
      <Link
        href="/patient-portal/doctors"
        className="inline-flex items-center gap-2 text-sm font-medium text-slate-500 transition hover:text-[#116B70]"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to doctors
      </Link>

      <section className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
        <div className="h-2 bg-gradient-to-r from-[#10243B] to-[#116B70]" />

        <div className="p-6 sm:p-9">
          <div className="flex flex-col gap-7 md:flex-row md:items-start">
            <div
              className={`flex h-24 w-24 shrink-0 items-center justify-center rounded-3xl text-3xl font-bold ${doctor.color}`}
            >
              {doctor.initials}
            </div>

            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1 rounded-full bg-teal-50 px-3 py-1 text-xs font-semibold text-[#116B70]">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  Demo profile
                </span>

                {doctor.availableToday && (
                  <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
                    Available today
                  </span>
                )}
              </div>

              <h1 className="mt-4 text-3xl font-bold tracking-tight text-[#10243B] sm:text-4xl">
                {doctor.name}
              </h1>

              <p className="mt-2 font-semibold text-[#116B70]">
                {doctor.specialty}
              </p>

              <p className="mt-2 text-sm leading-6 text-slate-500">
                {doctor.qualification}
              </p>

              <div className="mt-4 flex flex-wrap gap-x-5 gap-y-3 text-sm text-slate-600">
                <span className="inline-flex items-center gap-2">
                  <Stethoscope className="h-4 w-4 text-[#116B70]" />
                  {doctor.experience} years experience
                </span>

                <span className="inline-flex items-center gap-2">
                  <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
                  {doctor.rating} ({doctor.reviews} demo reviews)
                </span>
              </div>
            </div>

            <div className="rounded-2xl bg-slate-50 p-5 md:min-w-48">
              <p className="text-sm text-slate-500">
                Consultation fee
              </p>

              <p className="mt-2 text-3xl font-bold text-[#10243B]">
                ₹{doctor.fee}
              </p>

              <p className="mt-2 text-xs text-slate-500">
                Demo pricing
              </p>

              <Button
                onClick={() =>
                  router.push(
                    `/patient-portal/appointments/new?doctorId=${doctor.id}`
                  )
                }
                className="mt-4 w-full bg-[#116B70] hover:bg-[#0D575B]"
              >
                Book appointment
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </section>

      <div className="grid gap-6 lg:grid-cols-[1fr_340px]">
        <section className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8">
          <h2 className="text-xl font-bold text-[#10243B]">
            About the doctor
          </h2>

          <p className="mt-4 text-sm leading-7 text-slate-600">
            {doctor.name} specializes in {doctor.specialty.toLowerCase()}.
            This is a demonstration profile for the Hospital OS patient
            portal. Clinical biography and credentials should be verified
            before using this page with real patients.
          </p>

          <div className="mt-7 grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl bg-slate-50 p-4">
              <Stethoscope className="h-5 w-5 text-[#116B70]" />
              <p className="mt-3 text-xs text-slate-500">
                Specialty
              </p>
              <p className="mt-1 font-semibold text-[#10243B]">
                {doctor.specialty}
              </p>
            </div>

            <div className="rounded-2xl bg-slate-50 p-4">
              <Star className="h-5 w-5 text-amber-500" />
              <p className="mt-3 text-xs text-slate-500">
                Patient rating
              </p>
              <p className="mt-1 font-semibold text-[#10243B]">
                {doctor.rating}/5
              </p>
            </div>
          </div>
        </section>

        <aside className="space-y-5">
          <section className="rounded-3xl border border-slate-200 bg-white p-6">
            <h2 className="font-bold text-[#10243B]">
              Availability
            </h2>

            <div className="mt-4 flex items-start gap-3">
              <div className="rounded-xl bg-teal-50 p-2.5 text-[#116B70]">
                <CalendarDays className="h-5 w-5" />
              </div>

              <div>
                <p className="text-xs text-slate-500">
                  Next available (demo)
                </p>
                <p className="mt-1 text-sm font-semibold text-[#10243B]">
                  {doctor.availability}
                </p>
              </div>
            </div>

            <div className="mt-4 flex items-start gap-3">
              <div className="rounded-xl bg-blue-50 p-2.5 text-blue-700">
                <Clock3 className="h-5 w-5" />
              </div>

              <div>
                <p className="text-xs text-slate-500">
                  Consultation duration
                </p>
                <p className="mt-1 text-sm font-semibold text-[#10243B]">
                  Approximately 20–30 minutes
                </p>
              </div>
            </div>

            <div className="mt-4 flex items-start gap-3">
              <div className="rounded-xl bg-violet-50 p-2.5 text-violet-700">
                <Video className="h-5 w-5" />
              </div>

              <div>
                <p className="text-xs text-slate-500">
                  Appointment options
                </p>
                <p className="mt-1 text-sm font-semibold text-[#10243B]">
                  Confirm options when booking
                </p>
              </div>
            </div>
          </section>

          <section className="rounded-3xl border border-teal-100 bg-teal-50/70 p-6">
            <div className="flex items-center gap-2">
              <MapPin className="h-5 w-5 text-[#116B70]" />
              <h2 className="font-bold text-[#10243B]">
                Hospital information
              </h2>
            </div>

            <p className="mt-3 text-sm leading-6 text-slate-600">
              CityCare Hospital · Main Branch
            </p>

            <p className="mt-2 text-xs leading-5 text-slate-500">
              Demonstration information. Add the actual hospital address
              and consultation location before launch.
            </p>
          </section>

          <section className="rounded-3xl bg-[#10243B] p-6 text-white">
            <Languages className="h-6 w-6 text-teal-300" />

            <h2 className="mt-4 font-bold">
              Ready to book?
            </h2>

            <p className="mt-2 text-sm leading-6 text-slate-300">
              Choose a date and time to submit your appointment request.
            </p>

            <Button
              onClick={() =>
                router.push(
                  `/patient-portal/appointments/new?doctorId=${doctor.id}`
                )
              }
              className="mt-4 w-full bg-teal-600 hover:bg-teal-700"
            >
              Continue to booking
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </section>
        </aside>
      </div>
    </div>
  );
}

export default function DoctorProfilePage() {
  return (
    <Suspense fallback={null}>
      <DoctorProfileContent />
    </Suspense>
  );
}