
"use client";

import Link from "next/link";
import { Suspense, useMemo, useSyncExternalStore } from "react";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  CalendarDays,
  CheckCircle2,
  Clock3,
  FileText,
  Home,
  MapPin,
  Stethoscope,
} from "lucide-react";

type Booking = {
  doctorId: string;
  doctorName: string;
  specialty: string;
  date: string;
  time: string;
  reason: string;
  appointmentType: string;
  fee: number;
};

function subscribeToBookingSnapshot() {
  return () => {};
}

function getBookingSnapshot() {
  try {
    return sessionStorage.getItem("hospital-os-demo-booking");
  } catch {
    return null;
  }
}

function ConfirmationContent() {
  const router = useRouter();
  const bookingSnapshot = useSyncExternalStore(
    subscribeToBookingSnapshot,
    getBookingSnapshot,
    () => undefined,
  );
  const loaded = bookingSnapshot !== undefined;
  const booking = useMemo(() => {
    if (!bookingSnapshot) return null;

    try {
      return JSON.parse(bookingSnapshot) as Booking;
    } catch {
      return null;
    }
  }, [bookingSnapshot]);

  if (!loaded) {
    return (
      <div className="mx-auto max-w-3xl animate-pulse rounded-3xl bg-white p-8">
        <div className="mx-auto h-16 w-16 rounded-full bg-slate-100" />
        <div className="mx-auto mt-5 h-6 w-56 rounded bg-slate-100" />
        <div className="mx-auto mt-3 h-4 w-72 rounded bg-slate-100" />
      </div>
    );
  }

  if (!booking) {
    return (
      <div className="mx-auto max-w-2xl rounded-3xl border border-slate-200 bg-white p-8 text-center sm:p-12">
        <CalendarDays className="mx-auto text-slate-300" size={48} />
        <h2 className="mt-5 text-2xl font-bold text-[#10243B]">
          No booking details found
        </h2>
        <p className="mt-3 text-sm leading-6 text-slate-500">
          There is no saved demo appointment in this browser session. Start a
          new booking to review your appointment details.
        </p>
        <Link
          href="/patient-portal/appointments/new"
          className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#116B70] px-5 py-3 text-sm font-semibold text-white hover:bg-[#0D5559]"
        >
          Book an Appointment
        </Link>
      </div>
    );
  }

  const appointmentReference = `DEMO-${booking.date.replaceAll("-", "")}-${booking.time.replace(/\W/g, "").slice(0, 6)}`;

  const formattedDate = new Date(`${booking.date}T12:00:00`).toLocaleDateString(
    "en-IN",
    {
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric",
    },
  );

  return (
    <div className="mx-auto  space-y-6">
      <div className="rounded-3xl border border-emerald-100 bg-white p-6 text-center shadow-sm sm:p-10">
        <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-emerald-50">
          <CheckCircle2 size={42} className="text-emerald-600" />
        </div>

        <p className="mt-5 text-sm font-semibold uppercase tracking-wider text-emerald-700">
          Booking submitted
        </p>
        <h2 className="mt-2 text-2xl font-bold text-[#10243B] sm:text-3xl">
          Your appointment details are ready
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-slate-500">
          Review the details below and keep them for reference. This is a
          demonstration booking and has not been confirmed by a hospital
          scheduling system.
        </p>

        <div className="mt-6 inline-flex items-center gap-2 rounded-xl bg-slate-50 px-4 py-3 text-sm text-slate-600">
          <FileText size={17} />
          Reference: <span className="font-semibold text-[#10243B]">{appointmentReference}</span>
        </div>
      </div>

      <section className="overflow-hidden rounded-3xl border border-slate-200 bg-white">
        <div className="border-b border-slate-100 p-5 sm:p-7">
          <h3 className="text-lg font-bold text-[#10243B]">
            Appointment Summary
          </h3>
          <p className="mt-1 text-sm text-slate-500">
            Please verify your submitted details.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 p-5 sm:grid-cols-2 sm:p-7">
          <div className="flex items-start gap-3">
            <div className="rounded-xl bg-teal-50 p-3 text-teal-700">
              <Stethoscope size={21} />
            </div>
            <div>
              <p className="text-xs text-slate-500">Doctor</p>
              <p className="mt-1 font-semibold text-[#10243B]">
                {booking.doctorName || "Selected doctor"}
              </p>
              <p className="mt-1 text-sm text-slate-500">
                {booking.specialty || "Specialty not provided"}
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="rounded-xl bg-blue-50 p-3 text-blue-700">
              <CalendarDays size={21} />
            </div>
            <div>
              <p className="text-xs text-slate-500">Appointment Date</p>
              <p className="mt-1 font-semibold text-[#10243B]">
                {formattedDate}
              </p>
              <p className="mt-1 text-sm text-slate-500">
                <Clock3 size={14} className="mr-1 inline" />
                {booking.time}
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="rounded-xl bg-violet-50 p-3 text-violet-700">
              <MapPin size={21} />
            </div>
            <div>
              <p className="text-xs text-slate-500">Visit Type</p>
              <p className="mt-1 font-semibold text-[#10243B]">
                {booking.appointmentType || "In-person"}
              </p>
              <p className="mt-1 text-sm text-slate-500">
                CityCare Hospital · Demo location
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="rounded-xl bg-amber-50 p-3 text-amber-700">
              <FileText size={21} />
            </div>
            <div>
              <p className="text-xs text-slate-500">Consultation Fee</p>
              <p className="mt-1 font-semibold text-[#10243B]">
                {typeof booking.fee === "number"
                  ? `₹${booking.fee.toLocaleString("en-IN")}`
                  : "To be confirmed"}
              </p>
              <p className="mt-1 text-sm text-slate-500">
                Indicative demo amount
              </p>
            </div>
          </div>
        </div>

        <div className="border-t border-slate-100 p-5 sm:p-7">
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
            Reason for visit
          </p>
          <p className="mt-2 whitespace-pre-wrap text-sm leading-6 text-slate-700">
            {booking.reason || "No reason provided"}
          </p>
        </div>
      </section>

      <div className="flex flex-col gap-3 sm:flex-row">
        <button
          type="button"
          onClick={() => router.push("/patient-portal/appointments/new")}
          className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-50"
        >
          <ArrowLeft size={17} />
          Back to Booking
        </button>

        <Link
          href="/patient-portal"
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#116B70] px-5 py-3 text-sm font-semibold text-white hover:bg-[#0D5559]"
        >
          <Home size={17} />
          Return to Dashboard
        </Link>
      </div>
    </div>
  );
}

export default function AppointmentConfirmationPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-3xl rounded-3xl bg-white p-8 text-center text-slate-500">
          Loading appointment details...
        </div>
      }
    >
      <ConfirmationContent />
    </Suspense>
  );
}
