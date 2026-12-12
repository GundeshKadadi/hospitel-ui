
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  Activity,
  ArrowRight,
  CalendarDays,
  CheckCircle2,
  Clock3,
  ClipboardList,
  FileText,
  Stethoscope,
  UserRound,
} from "lucide-react";
import { apiRequest } from "@/lib/api";

type DoctorPortalSummary = {
  doctor: { firstName: string; lastName: string; department: string };
  appointments: Array<{
    id: string;
    appointmentNumber: string;
    scheduledAt: string;
    reason: string | null;
    status: string;
    patient: { id: string; patientNumber: string; firstName: string; lastName: string };
  }>;
};

const tasks = [
  {
    title: "Review pending lab reports",
    detail: "4 reports awaiting review",
    icon: Activity,
    href: "/doctor-portal/consultations",
  },
  {
    title: "Continue patient consultations",
    detail: "6 patients in today's queue",
    icon: ClipboardList,
    href: "/doctor-portal/queue",
  },
  {
    title: "Review prescriptions",
    detail: "Check medication instructions",
    icon: FileText,
    href: "/doctor-portal/prescriptions",
  },
];

export default function DoctorDashboardPage() {
  const [summary, setSummary] = useState<DoctorPortalSummary | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    void apiRequest<{ data: DoctorPortalSummary }>("/portal/doctor/summary")
      .then((response) => {
        if (active) setSummary(response.data);
      })
      .catch((reason: unknown) => {
        if (active) setError(reason instanceof Error ? reason.message : "Unable to load your schedule.");
      });
    return () => {
      active = false;
    };
  }, []);

  const liveAppointments = (summary?.appointments ?? []).map((appointment) => ({
    token: appointment.appointmentNumber,
    name: `${appointment.patient.firstName} ${appointment.patient.lastName}`.trim(),
    patientId: appointment.patient.patientNumber,
    time: new Date(appointment.scheduledAt).toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" }),
    reason: appointment.reason || "Consultation",
    status: appointment.status.replaceAll("_", " "),
    color: appointment.status === "COMPLETED" ? "bg-emerald-50 text-emerald-700" : "bg-blue-50 text-blue-700",
  }));
  const waitingCount = liveAppointments.filter((appointment) => ["SCHEDULED", "CONFIRMED", "CHECKED_IN"].includes(appointment.status.replaceAll(" ", "_"))).length;
  const completedCount = liveAppointments.filter((appointment) => appointment.status === "COMPLETED").length;
  const liveStats = [
    { label: "Today&apos;s Appointments", value: String(liveAppointments.length), detail: "Scheduled today", icon: CalendarDays, color: "bg-blue-50 text-blue-700" },
    { label: "Patients Waiting", value: String(waitingCount), detail: "Awaiting consultation", icon: Clock3, color: "bg-amber-50 text-amber-700" },
    { label: "Completed Consultations", value: String(completedCount), detail: `Out of ${liveAppointments.length} today`, icon: CheckCircle2, color: "bg-emerald-50 text-emerald-700" },
    { label: "Active Patients", value: String(new Set(liveAppointments.map((appointment) => appointment.patientId)).size), detail: "On today's schedule", icon: UserRound, color: "bg-teal-50 text-teal-700" },
  ];

  return (
    <div className="space-y-6">
      <section className="flex flex-col justify-between gap-4 rounded-2xl bg-[#10243B] p-6 text-white sm:flex-row sm:items-center sm:p-8">
        <div>
          <p className="mb-2 text-sm font-medium text-teal-300">
            DOCTOR WORKSPACE
          </p>
          <h2 className="text-2xl font-bold sm:text-3xl">
            Good morning{summary ? `, Dr. ${summary.doctor.firstName}` : ""}!
          </h2>
          <p className="mt-2 max-w-xl text-sm leading-6 text-slate-300">
            Here is your clinical overview. Review your appointments and
            continue caring for your patients.
          </p>
          <div className="mt-4 flex flex-wrap items-center gap-2 text-sm text-slate-300">
            <Stethoscope size={16} />
            {summary?.doctor.department ?? "Doctor workspace"}
            <span className="text-slate-500">•</span>
            OPD Room 04
          </div>
        </div>

        <Link
          href="/doctor-portal/queue"
          className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-[#116B70] px-5 py-3 text-sm font-semibold text-white transition hover:bg-teal-700"
        >
          Open Patient Queue
          <ArrowRight size={17} />
        </Link>
      </section>

      {error && <p role="alert" className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">{error}</p>}

      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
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
                  <p className="mt-3 text-3xl font-bold text-[#10243B]">
                    {stat.value}
                  </p>
                </div>

                <div
                  className={`flex h-11 w-11 items-center justify-center rounded-xl ${stat.color}`}
                >
                  <Icon size={21} />
                </div>
              </div>

              <p className="mt-4 text-xs text-slate-500">{stat.detail}</p>
            </div>
          );
        })}
      </section>

      <section className="grid grid-cols-1 gap-6 xl:grid-cols-[minmax(0,1.7fr)_minmax(300px,1fr)]">
        <div className="min-w-0 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 p-5">
            <div>
              <h3 className="font-bold text-[#10243B]">Today&apos;s Appointments</h3>
              <p className="mt-1 text-sm text-slate-500">
                Your scheduled OPD consultations
              </p>
            </div>

            <Link
              href="/doctor-portal/schedule"
              className="inline-flex items-center gap-1 text-sm font-semibold text-teal-700 hover:text-teal-900"
            >
              Full schedule
              <ArrowRight size={15} />
            </Link>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[650px] text-left text-sm">
              <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
                <tr>
                  <th className="px-5 py-3 font-semibold">Patient</th>
                  <th className="px-5 py-3 font-semibold">Time</th>
                  <th className="px-5 py-3 font-semibold">Reason</th>
                  <th className="px-5 py-3 font-semibold">Status</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-100">
                {liveAppointments.map((appointment) => (
                  <tr
                    key={appointment.token}
                    className="transition hover:bg-slate-50"
                  >
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-teal-50 text-sm font-bold text-teal-800">
                          {appointment.name
                            .split(" ")
                            .map((part) => part[0])
                            .join("")}
                        </div>

                        <div>
                          <p className="font-semibold text-slate-800">
                            {appointment.name}
                          </p>
                          <p className="mt-1 text-xs text-slate-500">
                            {appointment.token} · {appointment.patientId}
                          </p>
                        </div>
                      </div>
                    </td>

                    <td className="whitespace-nowrap px-5 py-4 text-slate-600">
                      {appointment.time}
                    </td>

                    <td className="px-5 py-4 text-slate-600">
                      {appointment.reason}
                    </td>

                    <td className="px-5 py-4">
                      <span
                        className={`inline-flex whitespace-nowrap rounded-full px-3 py-1 text-xs font-medium ${appointment.color}`}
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
              href="/doctor-portal/queue"
              className="flex items-center justify-center gap-2 rounded-xl border border-slate-200 px-4 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
            >
              View all patients
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>

        <div className="space-y-6">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="mb-5">
              <h3 className="font-bold text-[#10243B]">Clinical Tasks</h3>
              <p className="mt-1 text-sm text-slate-500">
                Items to review during your shift
              </p>
            </div>

            <div className="space-y-3">
              {tasks.map((task) => {
                const Icon = task.icon;

                return (
                  <Link
                    key={task.title}
                    href={task.href}
                    className="flex items-start gap-3 rounded-xl border border-slate-100 p-4 transition hover:border-teal-200 hover:bg-teal-50/40"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-teal-50 text-teal-700">
                      <Icon size={19} />
                    </div>

                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-semibold text-slate-800">
                        {task.title}
                      </p>
                      <p className="mt-1 text-xs leading-5 text-slate-500">
                        {task.detail}
                      </p>
                    </div>

                    <ArrowRight
                      size={16}
                      className="mt-1 shrink-0 text-slate-400"
                    />
                  </Link>
                );
              })}
            </div>
          </div>

          <div className="rounded-2xl border border-teal-100 bg-teal-50 p-5">
            <div className="flex items-center gap-2 text-teal-900">
              <Activity size={20} />
              <h3 className="font-bold">Shift Overview</h3>
            </div>

            <div className="mt-5 flex items-end justify-between">
              <div>
                <p className="text-sm text-teal-800">Appointments completed</p>
                <p className="mt-1 text-2xl font-bold text-teal-950">12 / 18</p>
              </div>
              <p className="text-sm font-semibold text-teal-800">67%</p>
            </div>

            <div className="mt-3 h-2 overflow-hidden rounded-full bg-teal-100">
              <div className="h-full w-2/3 rounded-full bg-[#116B70]" />
            </div>

            <p className="mt-3 text-xs leading-5 text-teal-800">
              Demo figures for the UI. Appointment counts and patient statuses
              are not connected to live hospital data.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
