"use client";

import { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  Activity,
  ArrowRight,
  CalendarCheck,
  CalendarClock,
  CheckCircle2,
  Clock3,
  Plus,
  Stethoscope,
  UserX,
  RefreshCw,
} from "lucide-react";

import AppShell from "@/components/layout/app-shell";
import AppointmentStatCard from "@/components/appointments/appointment-stat-card";
import AppointmentTable, {
  type Appointment,
} from "@/components/appointments/appointment-table";
import { Button } from "@/components/ui/button";
import { apiUrl } from "@/lib/api";

type ApiAppointment = {
  id: string;
  appointmentNumber: string;
  patientId: string;
  doctorId: string;
  scheduledAt: string;
  type: string;
  status: string;
  patient?: {
    patientNumber?: string;
    firstName: string;
    lastName: string;
  };
  doctor?: {
    firstName: string;
    lastName: string;
    department?: string;
  };
};

type AppointmentStats = {
  date: string;
  total: number;
  confirmed: number;
  waiting: number;
  noShows: number;
  completed: number;
  cancelled: number;
  availableSlots: number | null;
  departments: {
    name: string;
    total: number;
    active: number;
  }[];
};

function formatDate(value: string) {
  return new Date(value).toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

function formatTime(value: string) {
  return new Date(value).toLocaleTimeString("en-US", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  });
}

function mapAppointment(item: ApiAppointment): Appointment {
  return {
    id: item.id,
    appointmentNumber: item.appointmentNumber,
    patientId: item.patient?.patientNumber || item.patientId,
    patientName: item.patient
      ? `${item.patient.firstName} ${item.patient.lastName}`.trim()
      : "Patient unavailable",
    doctor: item.doctor
      ? `Dr ${item.doctor.firstName} ${item.doctor.lastName}`.trim()
      : "Doctor unavailable",
    department: item.doctor?.department || "General",
    date: formatDate(item.scheduledAt),
    time: formatTime(item.scheduledAt),
    type: item.type as Appointment["type"],
    status: item.status as Appointment["status"],
  };
}

const departmentStyles = [
  {
    color: "bg-rose-500",
    badge: "bg-rose-50 text-rose-700",
  },
  {
    color: "bg-violet-500",
    badge: "bg-violet-50 text-violet-700",
  },
  {
    color: "bg-teal-500",
    badge: "bg-teal-50 text-teal-700",
  },
];

export default function AppointmentsPage() {
  const router = useRouter();

  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [stats, setStats] = useState<AppointmentStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadAppointments = useCallback(async () => {
    try {
const [appointmentsResponse, statsResponse] = await Promise.all([
  fetch(apiUrl("/appointments"), { cache: "no-store", credentials: "include" }),
  fetch(apiUrl("/appointments/stats"), { cache: "no-store", credentials: "include" }),
]);

if (!appointmentsResponse.ok) {
  throw new Error("Unable to load appointments.");
}

const appointmentsResult = await appointmentsResponse.json();

const apiAppointments: ApiAppointment[] = Array.isArray(
  appointmentsResult.data,
)
  ? appointmentsResult.data
  : [];

setAppointments(apiAppointments.map(mapAppointment));

// Statistics should not prevent the appointment table from rendering.
if (statsResponse.ok) {
  const statsResult = await statsResponse.json();
  setStats(statsResult.data ?? null);
} else {
  setStats(null);
}
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong while loading appointments.",
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- updates follow awaited API requests
    void loadAppointments();
  }, [loadAppointments]);

  const departmentInsights = (stats?.departments ?? [])
    .slice(0, 3)
    .map((department, index) => ({
      name: department.name,
      // This is appointment volume, not slot utilization.
      total: department.total,
      ...departmentStyles[index % departmentStyles.length],
    }));

  return (
    <AppShell>
      <div className="space-y-6">
        {/* Page header */}
        <section className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-[#10243B] via-[#163653] to-[#116B70] p-5 text-white shadow-sm sm:p-7">
          <div className="pointer-events-none absolute -right-12 -top-20 h-64 w-64 rounded-full border border-white/10" />
          <div className="pointer-events-none absolute -right-3 -top-12 h-48 w-48 rounded-full border border-white/10" />

          <div className="relative flex flex-col justify-between gap-5 lg:flex-row lg:items-center">
            <div>
              <div className="mb-3 flex items-center gap-2">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/10">
                  <CalendarCheck size={17} />
                </span>
                <span className="text-xs font-semibold uppercase tracking-[0.16em] text-teal-100">
                  Scheduling & coordination
                </span>
              </div>

              <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
                Appointments
              </h1>

              <p className="mt-2 max-w-xl text-sm leading-6 text-slate-200">
                Coordinate doctor schedules, manage patient visits, and keep
                every consultation running smoothly.
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <Button
                onClick={() => {
                  setLoading(true);
                  setError("");
                  void loadAppointments();
                }}
                disabled={loading}
                variant="outline"
                className="h-11 gap-2 rounded-xl border-white/30 bg-white/10 text-white hover:bg-white/20 hover:text-white"
              >
                <RefreshCw size={16} />
                Refresh
              </Button>

              <Button
                onClick={() => router.push("/appointments/new")}
                className="h-11 gap-2 rounded-xl bg-white px-5 font-semibold text-[#10243B] shadow-sm hover:bg-teal-50"
              >
                <Plus size={17} />
                New Appointment
              </Button>
            </div>
          </div>
        </section>

        {error && (
          <div
            role="alert"
            className="flex flex-col gap-3 rounded-xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-800 sm:flex-row sm:items-center sm:justify-between"
          >
            <p>{error}</p>
            <Button
              variant="outline"
              onClick={() => {
                setLoading(true);
                setError("");
                void loadAppointments();
              }}
              className="w-fit border-rose-200 bg-white"
            >
              Try again
            </Button>
          </div>
        )}

        {/* Live appointment statistics */}
        <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-5">
          <AppointmentStatCard
            title="Today's Appointments"
            value={loading ? "—" : String(stats?.total ?? 0)}
            description="All departments"
            icon={CalendarCheck}
          />

          <AppointmentStatCard
            title="Confirmed"
            value={loading ? "—" : String(stats?.confirmed ?? 0)}
            description="Confirmed appointments"
            icon={CheckCircle2}
          />

          <AppointmentStatCard
            title="Waiting"
            value={loading ? "—" : String(stats?.waiting ?? 0)}
            description="Checked in / in consultation"
            icon={Clock3}
          />

          <AppointmentStatCard
            title="Available Slots"
            value={
              loading
                ? "—"
                : stats?.availableSlots == null
                  ? "N/A"
                  : String(stats.availableSlots)
            }
            description={
              stats?.availableSlots == null
                ? "Schedule capacity not configured"
                : "Remaining today"
            }
            icon={CalendarClock}
          />

          <AppointmentStatCard
            title="No Shows"
            value={loading ? "—" : String(stats?.noShows ?? 0)}
            description="Missed appointments"
            icon={UserX}
          />
        </section>

        {/* Schedule insights */}
        <section className="grid gap-5 xl:grid-cols-[minmax(0,1fr)_320px]">
          <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm sm:p-6">
            <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
              <div className="flex gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-teal-50 text-teal-700">
                  <Activity size={20} />
                </span>

                <div>
                  <h2 className="text-sm font-bold text-slate-900">
                    Department appointment insights
                  </h2>
                  <p className="mt-1 text-xs leading-5 text-slate-500">
                    Live appointment counts by department
                  </p>
                </div>
              </div>

              <span className="w-fit rounded-full border border-teal-100 bg-teal-50 px-3 py-1 text-[11px] font-medium text-teal-700">
                Live data
              </span>
            </div>

            <div className="mt-6 space-y-5">
              {loading ? (
                <p className="text-sm text-slate-500">
                  Loading department insights...
                </p>
              ) : departmentInsights.length === 0 ? (
                <p className="text-sm text-slate-500">
                  No department appointment data available yet.
                </p>
              ) : (
                departmentInsights.map((department) => {
                  const maximum = Math.max(
                    ...departmentInsights.map((item) => item.total),
                    1,
                  );
                  const percentage = Math.round(
                    (department.total / maximum) * 100,
                  );

                  return (
                    <div key={department.name}>
                      <div className="mb-2 flex items-center justify-between gap-3">
                        <span className="text-sm font-medium text-slate-700">
                          {department.name}
                        </span>

                        <span
                          className={`rounded-lg px-2 py-1 text-xs font-bold ${department.badge}`}
                        >
                          {department.total} appointments
                        </span>
                      </div>

                      <div
                        className="h-2.5 overflow-hidden rounded-full bg-slate-100"
                        role="progressbar"
                        aria-label={`${department.name} appointment volume`}
                        aria-valuemin={0}
                        aria-valuemax={maximum}
                        aria-valuenow={department.total}
                      >
                        <div
                          className={`h-full rounded-full transition-all duration-500 ${department.color}`}
                          style={{ width: `${percentage}%` }}
                        />
                      </div>
                    </div>
                  );
                })
              )}
            </div>

            <div className="mt-6 flex gap-3 rounded-xl border border-blue-100 bg-blue-50/70 p-4">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white text-blue-600">
                <Stethoscope size={18} />
              </span>

              <p className="text-xs leading-5 text-blue-900/80">
                <span className="font-semibold text-blue-950">
                  Scheduling tip:{" "}
                </span>
                Review appointment demand by department before assigning
                additional consultation slots.
              </p>
            </div>
          </div>

          {/* Daily summary */}
          <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm sm:p-6">
            <h2 className="text-sm font-bold text-slate-900">
              Daily summary
            </h2>
            <p className="mt-1 text-xs text-slate-500">
              Appointment activity at a glance
            </p>

            <div className="mt-5 space-y-3">
              <SummaryRow
                label="Total appointments"
                value={loading ? "—" : String(stats?.total ?? 0)}
                icon={<CalendarCheck size={16} />}
              />
              <SummaryRow
                label="Confirmed"
                value={loading ? "—" : String(stats?.confirmed ?? 0)}
                icon={<CheckCircle2 size={16} />}
              />
              <SummaryRow
                label="Checked in / waiting"
                value={loading ? "—" : String(stats?.waiting ?? 0)}
                icon={<Clock3 size={16} />}
              />
              <SummaryRow
                label="Missed appointments"
                value={loading ? "—" : String(stats?.noShows ?? 0)}
                icon={<UserX size={16} />}
              />
            </div>

            <div className="mt-5 rounded-xl bg-slate-50 p-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-slate-600">
                  Completed
                </span>
                <span className="text-lg font-bold text-teal-700">
                  {loading ? "—" : String(stats?.completed ?? 0)}
                </span>
              </div>
              <p className="mt-1 text-[11px] leading-5 text-slate-500">
                Consultations marked completed today.
              </p>
            </div>
          </div>
        </section>

        {/* Live appointment table */}
        <section className="min-w-0 rounded-2xl border border-slate-200/80 bg-white p-4 shadow-sm sm:p-6">
          <div className="mb-5 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
            <div>
              <h2 className="text-base font-bold text-slate-900">
                Today&apos;s Schedule
              </h2>
              <p className="mt-1 text-xs text-slate-500">
                Appointment details and consultation status
              </p>
            </div>

            <span className="flex w-fit items-center gap-2 rounded-full bg-slate-100 px-3 py-1.5 text-xs font-medium text-slate-600">
              <span className="h-2 w-2 rounded-full bg-teal-500" />
              {loading
                ? "Loading appointments..."
                : `${appointments.length} live records`}
            </span>
          </div>

          {loading ? (
            <div className="flex min-h-40 items-center justify-center text-sm text-slate-500">
              Loading appointments...
            </div>
          ) : appointments.length === 0 ? (
            <div className="flex min-h-40 flex-col items-center justify-center gap-2 text-center">
              <CalendarCheck className="text-slate-400" size={28} />
              <p className="text-sm font-semibold text-slate-700">
                No appointments found
              </p>
              <p className="text-xs text-slate-500">
                Create an appointment to populate this schedule.
              </p>
              <Button
                onClick={() => router.push("/appointments/new")}
                className="mt-2 gap-2 rounded-xl bg-[#116B70] hover:bg-[#0d5559]"
              >
                <Plus size={16} />
                New Appointment
              </Button>
            </div>
          ) : (
            <div className="min-w-0">
              <AppointmentTable appointments={appointments} />
            </div>
          )}

          <div className="mt-4 flex items-center justify-between gap-3 border-t border-slate-100 pt-4">
            <p className="text-xs leading-5 text-slate-500">
              Appointment records are loaded from your Hospital OS API.
            </p>

            <button
              type="button"
              onClick={() => router.push("/appointments/new")}
              className="inline-flex shrink-0 items-center gap-1.5 text-xs font-semibold text-teal-700 transition hover:text-teal-900"
            >
              Create appointment
              <ArrowRight size={14} />
            </button>
          </div>
        </section>
      </div>
    </AppShell>
  );
}

function SummaryRow({
  label,
  value,
  icon,
}: {
  label: string;
  value: string;
  icon: React.ReactNode;
}) {
  return (
    <div className="flex items-center justify-between gap-3 rounded-xl border border-slate-100 p-3">
      <div className="flex min-w-0 items-center gap-3">
        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-slate-50 text-slate-500">
          {icon}
        </span>
        <span className="text-xs text-slate-600">{label}</span>
      </div>

      <span className="text-sm font-bold tabular-nums text-slate-900">
        {value}
      </span>
    </div>
  );
}