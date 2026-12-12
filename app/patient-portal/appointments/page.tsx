"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  CalendarDays,
  Clock3,
  Plus,
  Stethoscope,
  UserRound,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { apiRequest } from "@/lib/api";

type PatientAppointment = {
  id: string;
  doctorName: string;
  specialty: string;
  date: string;
  time: string;
  reason: string;
  appointmentType: string;
  fee: number;
  status: string;
};

function formatDate(dateString: string) {
  if (!dateString) return "Date not selected";

  const date = new Date(dateString.includes("T") ? dateString : `${dateString}T12:00:00`);

  if (Number.isNaN(date.getTime())) return dateString;

  return date.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

export default function PatientAppointmentsPage() {
  const [appointments, setAppointments] = useState<PatientAppointment[]>([]);
  const [loaded, setLoaded] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    void apiRequest<{ data: Array<{
      id: string;
      scheduledAt: string;
      type: string;
      status: string;
      reason: string | null;
      doctor: { firstName: string; lastName: string; specialization: string; department: string; consultationFee: number | string | null };
    }> }>("/portal/patient/appointments")
      .then((response) => {
        if (!active) return;
        setAppointments(response.data.map((appointment) => ({
          id: appointment.id,
          doctorName: `Dr. ${appointment.doctor.firstName} ${appointment.doctor.lastName}`,
          specialty: appointment.doctor.specialization || appointment.doctor.department,
          date: appointment.scheduledAt,
          time: new Date(appointment.scheduledAt).toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" }),
          reason: appointment.reason || "Consultation",
          appointmentType: appointment.type.replaceAll("_", " "),
          fee: Number(appointment.doctor.consultationFee ?? 0),
          status: appointment.status.toLowerCase().replace(/(^|_)\w/g, (value) => value.toUpperCase()),
        })));
      })
      .catch((reason: unknown) => {
        if (active) setError(reason instanceof Error ? reason.message : "Unable to load appointments.");
      })
      .finally(() => {
        if (active) setLoaded(true);
      });
    return () => {
      active = false;
    };
  }, []);

  return (
    <div className="mx-auto max-w-7xl space-y-8">
      <section className="flex flex-col justify-between gap-5 rounded-3xl bg-[#10243B] p-6 text-white sm:p-8 lg:flex-row lg:items-center">
        <div>
          <p className="text-sm font-medium text-teal-300">
            PATIENT PORTAL
          </p>
          <h1 className="mt-3 text-3xl font-bold tracking-tight">
            My appointments
          </h1>
          <p className="mt-3 max-w-xl text-sm leading-6 text-slate-300">
            View your appointment requests and keep track of your upcoming
            visits.
          </p>
        </div>

        <Link href="/patient-portal/appointments/new">
          <Button className="w-full bg-teal-600 text-white hover:bg-teal-700 sm:w-auto">
            <Plus className="mr-2 h-4 w-4" />
            Book appointment
          </Button>
        </Link>
      </section>

      <section className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <div className="flex items-center justify-between">
            <p className="text-sm text-slate-500">Total appointments</p>
            <CalendarDays className="h-5 w-5 text-teal-600" />
          </div>
          <p className="mt-3 text-3xl font-bold text-[#10243B]">
            {appointments.length}
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <div className="flex items-center justify-between">
            <p className="text-sm text-slate-500">Requests submitted</p>
            <Clock3 className="h-5 w-5 text-amber-600" />
          </div>
          <p className="mt-3 text-3xl font-bold text-[#10243B]">
            {appointments.filter((appointment) => appointment.status === "Scheduled").length}
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <div className="flex items-center justify-between">
            <p className="text-sm text-slate-500">Doctors visited</p>
            <Stethoscope className="h-5 w-5 text-blue-600" />
          </div>
          <p className="mt-3 text-3xl font-bold text-[#10243B]">{new Set(appointments.filter((appointment) => appointment.status === "Completed").map((appointment) => appointment.doctorName)).size}</p>
        </div>
      </section>

      <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
        <div className="border-b border-slate-100 p-5 sm:p-6">
          <h2 className="text-lg font-semibold text-[#10243B]">
            Appointment history
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Your recent requests and upcoming appointments.
          </p>
        </div>

        {error ? (
          <p role="alert" className="p-6 text-sm text-red-700">{error}</p>
        ) : !loaded ? (
          <div className="p-10 text-center text-sm text-slate-500">
            Loading appointments...
          </div>
        ) : appointments.length === 0 ? (
          <div className="p-10 text-center">
            <CalendarDays className="mx-auto h-10 w-10 text-slate-300" />
            <h3 className="mt-4 font-semibold text-[#10243B]">
              No appointments yet
            </h3>
            <p className="mt-2 text-sm text-slate-500">
              Find a doctor and submit your first appointment request.
            </p>
            <Link href="/patient-portal/doctors">
              <Button className="mt-5 bg-teal-600 hover:bg-teal-700">
                Find a doctor
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>
        ) : (
          <div className="divide-y divide-slate-100">
            {appointments.map((appointment) => (
              <article
                key={appointment.id}
                className="p-5 transition-colors hover:bg-slate-50/70 sm:p-6"
              >
                <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
                  <div className="flex gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-teal-50 text-teal-700">
                      <UserRound className="h-6 w-6" />
                    </div>

                    <div>
                      <h3 className="font-semibold text-[#10243B]">
                        {appointment.doctorName}
                      </h3>
                      <p className="mt-1 text-sm text-slate-500">
                        {appointment.specialty}
                      </p>

                      <div className="mt-3 flex flex-wrap gap-x-4 gap-y-2 text-sm text-slate-600">
                        <span className="inline-flex items-center gap-1.5">
                          <CalendarDays className="h-4 w-4 text-teal-600" />
                          {formatDate(appointment.date)}
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <Clock3 className="h-4 w-4 text-teal-600" />
                          {appointment.time}
                        </span>
                      </div>

                      <p className="mt-2 text-sm text-slate-500">
                        {appointment.appointmentType} · {appointment.reason}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3 lg:justify-end">
                    <span
                      className={`rounded-full px-3 py-1.5 text-xs font-semibold ${
                        ["Confirmed", "Completed"].includes(appointment.status)
                          ? "bg-emerald-50 text-emerald-700"
                          : ["Scheduled", "Pending"].includes(appointment.status)
                            ? "bg-amber-50 text-amber-700"
                            : "bg-blue-50 text-blue-700"
                      }`}
                    >
                      {appointment.status}
                    </span>

                    <p className="font-semibold text-[#10243B]">
                      ₹{appointment.fee}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      <p className="text-xs leading-5 text-slate-500">Appointment details are loaded from your hospital account.</p>
    </div>
  );
}