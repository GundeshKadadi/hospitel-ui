
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  CalendarDays,
  CheckCircle2,
  Clock3,
  CreditCard,
  UserPlus,
  Users,
  CircleAlert,
} from "lucide-react";
import { apiRequest } from "@/lib/api";

type ReceptionSummary = {
  appointments: Array<{
    id: string;
    appointmentNumber: string;
    scheduledAt: string;
    status: string;
    patient: { patientNumber: string; firstName: string; lastName: string };
    doctor: { firstName: string; lastName: string; department: string };
  }>;
  patients: number;
  activeAdmissions: number;
  waitingAppointments: number;
  pendingPayments: number;
};

const quickActions = [
  {
    title: "Register Patient",
    description: "Create a patient registration",
    href: "/receptionist-portal/patients/new",
    icon: UserPlus,
    color: "bg-teal-50 text-teal-700",
  },
  {
    title: "Book Appointment",
    description: "Manage appointment bookings",
    href: "/receptionist-portal/appointments",
    icon: CalendarDays,
    color: "bg-blue-50 text-blue-700",
  },
  {
    title: "Patient Check-in",
    description: "Check in an arriving patient",
    href: "/receptionist-portal/check-in",
    icon: CheckCircle2,
    color: "bg-emerald-50 text-emerald-700",
  },
  {
    title: "Manage Queue",
    description: "Review patients waiting",
    href: "/receptionist-portal/queue",
    icon: Users,
    color: "bg-amber-50 text-amber-700",
  },
];

export default function ReceptionistDashboardPage() {
  const [summary, setSummary] = useState<ReceptionSummary | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    void apiRequest<{ data: ReceptionSummary }>("/portal/receptionist/summary")
      .then((response) => {
        if (active) setSummary(response.data);
      })
      .catch((reason: unknown) => {
        if (active) setError(reason instanceof Error ? reason.message : "Unable to load reception data.");
      });
    return () => {
      active = false;
    };
  }, []);

  const liveAppointments = (summary?.appointments ?? []).map((appointment) => ({
    token: appointment.appointmentNumber,
    time: new Date(appointment.scheduledAt).toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" }),
    patient: `${appointment.patient.firstName} ${appointment.patient.lastName}`.trim(),
    patientId: appointment.patient.patientNumber,
    department: appointment.doctor.department,
    doctor: `Dr. ${appointment.doctor.firstName} ${appointment.doctor.lastName}`,
    status: appointment.status.replaceAll("_", " "),
    statusStyle: appointment.status === "CHECKED_IN" ? "bg-emerald-50 text-emerald-700" : "bg-blue-50 text-blue-700",
  }));
  const liveStats = [
    { label: "Today's Appointments", value: String(liveAppointments.length), detail: "Scheduled today", icon: CalendarDays, color: "bg-blue-50 text-blue-700" },
    { label: "Patients Registered", value: String(summary?.patients ?? 0), detail: "Hospital records", icon: Users, color: "bg-emerald-50 text-emerald-700" },
    { label: "Waiting Patients", value: String(summary?.waitingAppointments ?? 0), detail: "Appointments awaiting check-in", icon: Clock3, color: "bg-amber-50 text-amber-700" },
    { label: "Pending Payments", value: `₹${(summary?.pendingPayments ?? 0).toLocaleString("en-IN")}`, detail: `${summary?.activeAdmissions ?? 0} active admissions`, icon: CreditCard, color: "bg-violet-50 text-violet-700" },
  ];
  const liveActivityItems = liveAppointments.slice(0, 4).map((appointment) => ({
    title: `Appointment ${appointment.status.toLowerCase()}`,
    description: `${appointment.patient} · ${appointment.department}`,
    time: appointment.time,
    icon: CalendarDays,
    color: "text-blue-700 bg-blue-50",
  }));

  return (
    <div className="min-h-screen bg-slate-50/70 p-4 sm:p-6 lg:p-8">
      <div className="mx-auto max-w-7xl space-y-6">
        {/* Welcome */}
        <section className="flex flex-col justify-between gap-4 rounded-2xl bg-gradient-to-r from-[#10243B] to-[#116B70] p-6 text-white shadow-sm sm:flex-row sm:items-center sm:p-8">
          <div>
            <p className="text-sm font-medium text-teal-100">
              Sunday, October 11, 2026 · Main Branch
            </p>
            <h1 className="mt-2 text-2xl font-bold sm:text-3xl">
              Reception Desk Overview
            </h1>
            <p className="mt-2 max-w-xl text-sm leading-6 text-slate-200">
              Welcome back! Here is your front-desk activity and patient flow
              overview for today.
            </p>
          </div>

          <Link
            href="/receptionist-portal/patients/new"
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-white px-4 py-3 text-sm font-semibold text-[#10243B] transition hover:bg-teal-50"
          >
            <UserPlus size={18} />
            Register patient
          </Link>
        </section>

        {error ? <p role="alert" className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">{error}</p> : !summary ? <p className="text-sm text-slate-500">Loading reception data...</p> : null}

        {/* Statistics */}
        <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {liveStats.map((stat) => {
            const Icon = stat.icon;

            return (
              <div
                key={stat.label}
                className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-sm text-slate-500">{stat.label}</p>
                    <p className="mt-2 text-2xl font-bold tracking-tight text-slate-900">
                      {stat.value}
                    </p>
                  </div>
                  <div
                    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${stat.color}`}
                  >
                    <Icon size={21} />
                  </div>
                </div>
                <p className="mt-4 text-xs text-slate-500">{stat.detail}</p>
              </div>
            );
          })}
        </section>

        {/* Quick actions */}
        <section>
          <div className="mb-4">
            <h2 className="text-lg font-bold text-slate-900">Quick actions</h2>
            <p className="mt-1 text-sm text-slate-500">
              Common tasks for the front desk.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {quickActions.map((action) => {
              const Icon = action.icon;

              return (
                <Link
                  key={action.title}
                  href={action.href}
                  className="group flex items-start gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-teal-200 hover:shadow-md"
                >
                  <div
                    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${action.color}`}
                  >
                    <Icon size={21} />
                  </div>

                  <div className="min-w-0 flex-1">
                    <h3 className="font-semibold text-slate-900">
                      {action.title}
                    </h3>
                    <p className="mt-1 text-sm leading-5 text-slate-500">
                      {action.description}
                    </p>
                    <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-teal-700">
                      Open module
                      <ArrowRight
                        size={14}
                        className="transition group-hover:translate-x-1"
                      />
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        </section>

        {/* Appointments and activity */}
        <div className="grid gap-6 xl:grid-cols-[1.6fr_1fr]">
          <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
            <div className="flex flex-col justify-between gap-3 border-b border-slate-100 p-5 sm:flex-row sm:items-center">
              <div>
                <h2 className="font-bold text-slate-900">
                  Today&apos;s appointments
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                  Upcoming appointments
                </p>
              </div>

              <Link
                href="/receptionist-portal/appointments"
                className="inline-flex items-center gap-1 text-sm font-semibold text-teal-700 hover:text-teal-900"
              >
                View all <ArrowRight size={15} />
              </Link>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full min-w-[720px] text-left">
                <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
                  <tr>
                    <th className="px-5 py-3 font-semibold">Time / Token</th>
                    <th className="px-5 py-3 font-semibold">Patient</th>
                    <th className="px-5 py-3 font-semibold">Doctor</th>
                    <th className="px-5 py-3 font-semibold">Status</th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-slate-100">
                  {liveAppointments.map((appointment) => (
                    <tr
                      key={appointment.token}
                      className="transition hover:bg-slate-50/70"
                    >
                      <td className="px-5 py-4">
                        <p className="whitespace-nowrap text-sm font-semibold text-slate-800">
                          {appointment.time}
                        </p>
                        <p className="mt-1 text-xs text-slate-400">
                          {appointment.token}
                        </p>
                      </td>

                      <td className="px-5 py-4">
                        <p className="whitespace-nowrap text-sm font-semibold text-slate-800">
                          {appointment.patient}
                        </p>
                        <p className="mt-1 text-xs text-slate-500">
                          {appointment.patientId}
                        </p>
                        <p className="mt-1 text-xs text-slate-400">
                          {appointment.department}
                        </p>
                      </td>

                      <td className="px-5 py-4 text-sm text-slate-600">
                        {appointment.doctor}
                      </td>

                      <td className="px-5 py-4">
                        <span
                          className={`whitespace-nowrap rounded-full px-2.5 py-1.5 text-xs font-semibold ${appointment.statusStyle}`}
                        >
                          {appointment.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="border-t border-slate-100 p-4">
              <Link
                href="/receptionist-portal/check-in"
                className="inline-flex items-center gap-2 rounded-xl bg-[#116B70] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#0d5559]"
              >
                <CheckCircle2 size={17} />
                Open check-in desk
              </Link>
            </div>
          </section>

          {/* Recent activity */}
          <section className="rounded-2xl border border-slate-200 bg-white shadow-sm">
            <div className="flex items-center justify-between border-b border-slate-100 p-5">
              <div>
                <h2 className="font-bold text-slate-900">
                  Recent activity
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                  Latest demo front-desk events
                </p>
              </div>
              <span className="rounded-lg bg-slate-100 p-2 text-slate-500">
                <Clock3 size={18} />
              </span>
            </div>

            <div className="divide-y divide-slate-100 px-5">
              {liveActivityItems.map((item) => {
                const Icon = item.icon;

                return (
                  <div key={item.title} className="flex gap-3 py-4">
                    <div
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${item.color}`}
                    >
                      <Icon size={18} />
                    </div>

                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-semibold text-slate-800">
                        {item.title}
                      </p>
                      <p className="mt-1 text-sm leading-5 text-slate-500">
                        {item.description}
                      </p>
                      <p className="mt-2 text-xs text-slate-400">
                        {item.time}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="border-t border-slate-100 p-5">
              <Link
                href="/receptionist-portal/billing"
                className="flex items-center justify-between rounded-xl border border-slate-200 p-3 transition hover:border-teal-200 hover:bg-teal-50/50"
              >
                <span className="flex items-center gap-3">
                  <CreditCard size={19} className="text-teal-700" />
                  <span className="text-sm font-semibold text-slate-800">
                    Open billing desk
                  </span>
                </span>
                <ArrowRight size={17} className="text-slate-400" />
              </Link>
            </div>
          </section>
        </div>

        {/* Front desk reminder */}
        <section className="flex flex-col gap-3 rounded-2xl border border-slate-200 bg-white p-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-3">
            <div className="rounded-xl bg-amber-50 p-2.5 text-amber-700">
              <CircleAlert size={20} />
            </div>
            <div>
              <h3 className="font-semibold text-slate-900">
                Front-desk reminder
              </h3>
              <p className="mt-1 text-sm leading-5 text-slate-500">
                Verify patient identity and appointment details before
                completing check-in. Follow hospital procedures for urgent
                arrivals.
              </p>
            </div>
          </div>

          <Link
            href="/receptionist-portal/queue"
            className="inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-teal-700 hover:text-teal-900"
          >
            Review patient queue <ArrowRight size={16} />
          </Link>
        </section>

        <p className="text-center text-xs text-slate-400">
          Hospital OS · Receptionist Portal · Sample data only
        </p>
      </div>
    </div>
  );
}
