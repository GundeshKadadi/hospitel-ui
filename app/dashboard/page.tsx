"use client";
import Link from "next/link";
import {
  Activity,
  ArrowRight,
  BedDouble,
  BellRing,
  CalendarDays,
  CheckCircle2,
  Clock3,
  CreditCard,
  FlaskConical,
  ShieldAlert,
  Stethoscope,
  Users,
  Zap,
} from "lucide-react";

import AppShell from "@/components/layout/app-shell";
import StatCard from "@/components/dashboard/stat-card";
import { useEffect, useState } from "react";
import { apiRequest } from "@/lib/api";

type DashboardInsights = {
  patients: number;
  appointmentsToday: number;
  admissionsToday: number;
  dischargesToday: number;
  surgeriesToday: number;
  emergencyCases: number;
  criticalEmergencyCases: number;
  waitingOpd: number;
  beds: {
    available: number;
    occupied: number;
    cleaning: number;
    maintenance: number;
    total: number;
  };
  operationalAlerts: {
    dischargePending: number;
    bedsCleaning: number;
    labPending: number;
  };
  recentAdmissions: Array<{
    id: string;
    status: string;
    patient: { firstName: string; lastName: string };
    doctor: { department: string };
    bed: { bedNumber: string; ward: { name: string } };
  }>;
  recentActivity: Array<{
    id: string;
    title: string;
    status: string;
    createdAt: string;
    data: Record<string, unknown>;
  }>;
  departments: Array<{ name: string; visits: number }>;
};

const quickActions = [
  {
    label: "Register Patient",
    description: "Create patient record",
    href: "/patients/register",
    icon: Users,
    color: "bg-blue-50 text-blue-700",
  },
  {
    label: "Book Appointment",
    description: "Schedule a visit",
    href: "/appointments/new",
    icon: CalendarDays,
    color: "bg-violet-50 text-violet-700",
  },
  {
    label: "New Admission",
    description: "Admit a patient",
    href: "/admissions/new",
    icon: BedDouble,
    color: "bg-teal-50 text-teal-700",
  },
  {
    label: "Create Lab Order",
    description: "Request a test",
    href: "/laboratory/orders/new",
    icon: FlaskConical,
    color: "bg-amber-50 text-amber-700",
  },
  {
    label: "View Pharmacy",
    description: "Manage prescriptions",
    href: "/pharmacy",
    icon: Activity,
    color: "bg-rose-50 text-rose-700",
  },
  {
    label: "Open Billing",
    description: "Review patient bills",
    href: "/billing",
    icon: CreditCard,
    color: "bg-emerald-50 text-emerald-700",
  },
];

export default function DashboardPage() {
  const [currentDate, setCurrentDate] = useState("");
  const [dashboard, setDashboard] = useState<DashboardInsights | null>(null);

  useEffect(() => {
    let isCurrent = true;
    const frameId = window.requestAnimationFrame(() => {
      setCurrentDate(new Date().toLocaleDateString("en-IN", {
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric",
      }));
    });

    void apiRequest<{ success: boolean; data: DashboardInsights }>("/dashboard")
      .then((response) => {
        if (isCurrent) setDashboard(response.data);
      })
      .catch((error: unknown) => {
        console.error("Loading dashboard insights failed:", error);
      });

    return () => {
      isCurrent = false;
      window.cancelAnimationFrame(frameId);
    };
  }, []);

  const bedTotal = dashboard?.beds.total ?? 0;
  const occupiedBeds = dashboard?.beds.occupied ?? 0;
  const occupancyPercent = bedTotal
    ? Math.round((occupiedBeds / bedTotal) * 100)
    : 0;
  const departmentColors = [
    "bg-teal-500",
    "bg-blue-500",
    "bg-violet-500",
    "bg-amber-500",
    "bg-cyan-500",
  ];
  const departmentRecords = dashboard?.departments.slice(0, 5) ?? [];
  const maxDepartmentVisits = Math.max(
    1,
    ...departmentRecords.map((department) => department.visits),
  );
  const departments = departmentRecords.map((department, index) => ({
    ...department,
    width: Math.round((department.visits / maxDepartmentVisits) * 100),
    color: departmentColors[index % departmentColors.length],
  }));
  const admissionTones = [
    "bg-blue-100 text-blue-700",
    "bg-cyan-100 text-cyan-700",
    "bg-emerald-100 text-emerald-700",
    "bg-amber-100 text-amber-700",
    "bg-rose-100 text-rose-700",
  ];
  const recentAdmissions = (dashboard?.recentAdmissions ?? []).map(
    (admission, index) => {
      const name = `${admission.patient.firstName} ${admission.patient.lastName}`.trim();
      return {
        id: admission.id,
        initials: name
          .split(/\s+/)
          .map((part) => part[0])
          .join("")
          .slice(0, 2)
          .toUpperCase(),
        name,
        department: admission.doctor.department,
        bed: `${admission.bed.ward.name} · ${admission.bed.bedNumber}`,
        status: admission.status,
        tone: admissionTones[index % admissionTones.length],
      };
    },
  );
  const activityIcons = [Users, FlaskConical, CheckCircle2, Activity];
  const activityColors = ["bg-blue-500", "bg-teal-500", "bg-emerald-500", "bg-violet-500"];
  const activities = (dashboard?.recentActivity ?? []).map((activity, index) => {
    const description = activity.data.description ?? activity.data.action ?? activity.status;
    return {
      ...activity,
      description: String(description),
      time: new Date(activity.createdAt).toLocaleTimeString("en-IN", {
        hour: "2-digit",
        minute: "2-digit",
      }),
      color: activityColors[index % activityColors.length],
      icon: activityIcons[index % activityIcons.length],
    };
  });
  const alertCounts = dashboard?.operationalAlerts;
  const totalAlerts = alertCounts
    ? alertCounts.dischargePending + alertCounts.bedsCleaning + alertCounts.labPending
    : 0;

  return (
    <AppShell>
      <div className="space-y-6 lg:space-y-7">
        {/* Welcome */}
        <section className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
          <div>
            <div className="mb-3 flex items-center gap-2">
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-40" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500" />
              </span>
              <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-slate-500">
                CityCare Hospital · Main Branch
              </p>
            </div>

            <h1 className="text-2xl font-bold tracking-tight text-[#10243B] sm:text-3xl">
              Good morning, Hospital Admin
            </h1>
            <p className="mt-2 text-sm leading-6 text-slate-500">
              Your hospital operations at a glance. Here&apos;s what needs your attention today.
            </p>
          </div>

          <div className="flex items-center gap-3 self-start rounded-2xl border border-slate-200/80 bg-white px-4 py-3 shadow-sm sm:self-auto">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-teal-50 to-cyan-50 text-teal-700 ring-1 ring-inset ring-teal-100">
              <CalendarDays size={20} />
            </div>
            <div>
              <p className="text-[11px] font-medium text-slate-500">Today</p>
              <p className="mt-0.5 text-sm font-bold text-[#10243B]">
                {currentDate || "Loading date..."}
              </p>
            </div>
          </div>
        </section>

        {/* KPI cards */}
        <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <StatCard
            title="Total Patients"
            value={(dashboard?.patients ?? 0).toLocaleString("en-IN")}
            description="Registered patient records"
            icon={Users}
          />
          <StatCard
            title="Occupied Beds"
            value={String(occupiedBeds)}
            description={`${occupancyPercent}% occupancy`}
            icon={BedDouble}
          />
          <StatCard
            title="Today's OPD"
            value={String(dashboard?.appointmentsToday ?? 0)}
            description={`${dashboard?.waitingOpd ?? 0} waiting`}
            icon={CalendarDays}
          />
          <StatCard
            title="Emergency"
            value={String(dashboard?.emergencyCases ?? 0)}
            description={`${dashboard?.criticalEmergencyCases ?? 0} critical`}
            icon={Activity}
          />
        </section>

        {/* Capacity and operational alerts */}
        <section className="grid gap-5 xl:grid-cols-5">
          <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm sm:p-6 xl:col-span-3">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-teal-50 text-teal-700">
                  <BedDouble size={21} />
                </div>
                <div>
                  <h2 className="font-bold text-[#10243B]">Bed Occupancy</h2>
                  <p className="mt-1 text-xs text-slate-500">
                    Hospital-wide capacity overview
                  </p>
                </div>
              </div>
              <Link
                href="/capacity"
                className="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-2 text-xs font-semibold text-teal-700 transition hover:bg-teal-50"
              >
                Capacity details <ArrowRight size={14} />
              </Link>
            </div>

            <div className="mt-7 flex flex-col gap-7 sm:flex-row sm:items-center">
              <div className="flex shrink-0 justify-center sm:w-44">
                <div
                  className="relative flex h-40 w-40 items-center justify-center rounded-full"
                  style={{
                    background:
                        `conic-gradient(#0d9488 0% ${occupancyPercent}%, #e8eef4 ${occupancyPercent}% 100%)`,
                  }}
                  role="img"
                      aria-label={`${occupancyPercent} percent of beds occupied`}
                >
                  <div className="flex h-[124px] w-[124px] flex-col items-center justify-center rounded-full bg-white">
                    <span className="text-3xl font-bold tracking-tight text-[#10243B]">
                      {occupancyPercent}%
                    </span>
                    <span className="mt-1 text-xs text-slate-500">
                      Occupancy
                    </span>
                  </div>
                </div>
              </div>

              <div className="min-w-0 flex-1 space-y-5">
                <div>
                  <div className="flex items-end justify-between gap-2">
                    <p className="text-sm text-slate-500">Occupied beds</p>
                    <p className="text-xl font-bold text-[#10243B]">
                      {occupiedBeds}{" "}
                      <span className="text-sm font-medium text-slate-400">
                        / {bedTotal}
                      </span>
                    </p>
                  </div>
                  <div className="mt-3 h-2.5 overflow-hidden rounded-full bg-slate-100">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-teal-500 to-emerald-400"
                      style={{ width: `${occupancyPercent}%` }}
                    />
                  </div>
                  <div className="mt-2 flex justify-between text-[10px] text-slate-400">
                    <span>0 beds</span>
                    <span>Total capacity: {bedTotal}</span>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-2">
                  <BedStatus label="Available" value={String(dashboard?.beds.available ?? 0)} dot="bg-emerald-500" />
                  <BedStatus label="Cleaning" value={String(dashboard?.beds.cleaning ?? 0)} dot="bg-amber-500" />
                  <BedStatus label="Maintenance" value={String(dashboard?.beds.maintenance ?? 0)} dot="bg-rose-500" />
                </div>

                <div className="flex items-start gap-2 rounded-xl bg-teal-50/70 p-3">
                  <Activity size={15} className="mt-0.5 shrink-0 text-teal-700" />
                  <p className="text-xs leading-5 text-teal-900">
                    Review ward availability and discharge bottlenecks before
                    assigning incoming patients.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Alerts */}
          <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm sm:p-6 xl:col-span-2">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-rose-50 text-rose-600">
                  <ShieldAlert size={21} />
                </div>
                <div>
                  <h2 className="font-bold text-[#10243B]">
                    Operational Alerts
                  </h2>
                  <p className="mt-1 text-xs text-slate-500">
                    Items requiring attention
                  </p>
                </div>
              </div>
              <span className="rounded-full bg-rose-50 px-2.5 py-1 text-xs font-bold text-rose-700">
                {totalAlerts}
              </span>
            </div>

            <div className="mt-5 space-y-3">
              <AlertRow
                title="Discharges blocked"
                description="Pending clearances"
                value={String(alertCounts?.dischargePending ?? 0)}
                color="bg-rose-500"
                href="/discharge"
              />
              <AlertRow
                title="Beds awaiting cleaning"
                description="Housekeeping required"
                value={String(alertCounts?.bedsCleaning ?? 0)}
                color="bg-amber-500"
                href="/wards"
              />
              <AlertRow
                title="Lab reports delayed"
                description="Reports awaiting review"
                value={String(alertCounts?.labPending ?? 0)}
                color="bg-violet-500"
                href="/laboratory"
              />
            </div>

            <Link
              href="/alerts"
              className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl border border-slate-200 py-3 text-xs font-semibold text-slate-600 transition hover:border-teal-200 hover:bg-teal-50 hover:text-teal-700"
            >
              <BellRing size={15} />
              Open Alerts Center
              <ArrowRight size={14} />
            </Link>
          </div>
        </section>

        {/* Admissions and quick actions */}
        <section className="grid gap-5 xl:grid-cols-5">
          <div className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm xl:col-span-3">
            <div className="flex items-center justify-between gap-3 border-b border-slate-100 p-5 sm:p-6">
              <div>
                <h2 className="font-bold text-[#10243B]">Recent Admissions</h2>
                <p className="mt-1 text-xs text-slate-500">
                  Latest patient admission activity
                </p>
              </div>
              <Link
                href="/admissions"
                className="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-2 text-xs font-semibold text-teal-700 transition hover:bg-teal-50"
              >
                View all <ArrowRight size={14} />
              </Link>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-left text-xs">
                <thead className="bg-slate-50/80 text-slate-500">
                  <tr>
                    <th className="px-5 py-3.5 font-semibold">Patient</th>
                    <th className="px-4 py-3.5 font-semibold">Department</th>
                    <th className="px-4 py-3.5 font-semibold">Bed</th>
                    <th className="px-4 py-3.5 font-semibold">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {recentAdmissions.map((patient) => (
                    <tr
                      key={patient.id}
                      className="transition hover:bg-slate-50/80"
                    >
                      <td className="px-5 py-3.5">
                        <div className="flex items-center gap-2.5">
                          <div
                            className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-[10px] font-bold ${patient.tone}`}
                          >
                            {patient.initials}
                          </div>
                          <span className="font-semibold text-slate-800">
                            {patient.name}
                          </span>
                        </div>
                      </td>
                      <td className="px-4 py-3.5 text-slate-600">
                        {patient.department}
                      </td>
                      <td className="px-4 py-3.5 font-semibold text-slate-600">
                        {patient.bed}
                      </td>
                      <td className="px-4 py-3.5">
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-1 text-[10px] font-semibold text-emerald-700">
                          <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                          {patient.status.replaceAll("_", " ").toLowerCase()}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="flex items-center gap-2 border-t border-slate-100 bg-slate-50/50 px-5 py-3 text-[10px] text-slate-400">
              <Activity size={13} />
              Live admission records from the hospital database
            </div>
          </div>

          {/* Quick actions */}
          <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm sm:p-6 xl:col-span-2">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="font-bold text-[#10243B]">Quick Actions</h2>
                <p className="mt-1 text-xs text-slate-500">
                  Common hospital tasks
                </p>
              </div>
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-teal-50 to-cyan-50 text-teal-700">
                <Zap size={19} />
              </div>
            </div>

            <div className="mt-5 grid grid-cols-2 gap-3">
              {quickActions.map((action) => {
                const Icon = action.icon;

                return (
                  <Link
                    key={action.label}
                    href={action.href}
                    className="group flex min-h-[116px] flex-col items-start justify-between rounded-xl border border-slate-200/80 p-3.5 transition-all duration-200 hover:-translate-y-0.5 hover:border-teal-200 hover:bg-teal-50/30 hover:shadow-md hover:shadow-teal-900/5"
                  >
                    <span
                      className={`flex h-9 w-9 items-center justify-center rounded-xl ${action.color}`}
                    >
                      <Icon size={18} />
                    </span>
                    <span>
                      <span className="flex items-center gap-1 text-xs font-semibold text-slate-800 group-hover:text-teal-700">
                        {action.label}
                        <ArrowRight
                          size={12}
                          className="opacity-0 transition group-hover:translate-x-0.5 group-hover:opacity-100"
                        />
                      </span>
                      <span className="mt-1 block text-[10px] leading-4 text-slate-400">
                        {action.description}
                      </span>
                    </span>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>

        {/* Department performance and activity */}
        <section className="grid gap-5 xl:grid-cols-2">
          <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm sm:p-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="font-bold text-[#10243B]">
                  Department Performance
                </h2>
                <p className="mt-1 text-xs text-slate-500">
                  Today&apos;s appointments by doctor department
                </p>
              </div>
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
                <Stethoscope size={19} />
              </div>
            </div>

            <div className="mt-7 space-y-5">
              {departments.map((department) => (
                <div key={department.name}>
                  <div className="mb-2 flex items-center justify-between gap-3">
                    <span className="text-xs font-medium text-slate-600">
                      {department.name}
                    </span>
                    <span className="text-xs font-bold text-slate-800">
                      {department.visits}
                    </span>
                  </div>
                  <div className="h-2 overflow-hidden rounded-full bg-slate-100">
                    <div
                      className={`h-full rounded-full ${department.color} transition-all duration-500`}
                      style={{ width: `${department.width}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>

            <Link
              href="/reports"
              className="mt-6 inline-flex items-center gap-2 rounded-lg px-2 py-2 text-xs font-semibold text-teal-700 transition hover:bg-teal-50"
            >
              Explore reports <ArrowRight size={14} />
            </Link>
          </div>

          <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm sm:p-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="font-bold text-[#10243B]">Recent Activity</h2>
                <p className="mt-1 text-xs text-slate-500">
                  Latest hospital updates
                </p>
              </div>
              <Link
                href="/audit-logs"
                className="inline-flex items-center gap-1 rounded-lg px-2 py-2 text-xs font-semibold text-teal-700 transition hover:bg-teal-50"
              >
                View logs <ArrowRight size={13} />
              </Link>
            </div>

            <div className="mt-6 space-y-5">
              {activities.map((item, index) => {
                const Icon = item.icon;

                return (
                  <div key={item.title} className="flex gap-3">
                    <div className="relative">
                      <div
                        className={`flex h-10 w-10 items-center justify-center rounded-xl ${item.color}/10`}
                      >
                        <Icon size={17} className="text-slate-600" />
                      </div>
                      {index !== activities.length - 1 && (
                        <div className="absolute left-1/2 top-11 h-4 w-px -translate-x-1/2 bg-slate-200" />
                      )}
                    </div>

                    <div className="min-w-0 flex-1 pt-0.5">
                      <p className="text-xs font-semibold text-slate-800">
                        {item.title}
                      </p>
                      <p className="mt-1 text-xs leading-5 text-slate-500">
                        {item.description}
                      </p>
                    </div>
                    <span className="shrink-0 pt-1 text-[10px] text-slate-400">
                      {item.time}
                    </span>
                  </div>
                );
              })}
            </div>

            <div className="mt-6 flex items-start gap-2 rounded-xl bg-slate-50 px-3 py-3 text-xs leading-5 text-slate-500">
              <Clock3 size={15} className="mt-0.5 shrink-0" />
              Activity is sourced from the latest audit records.
            </div>
          </div>
        </section>

        {/* Daily operations banner */}
        <section className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#10243B] via-[#153D54] to-[#116B70] p-5 text-white shadow-lg shadow-slate-900/10 sm:p-7">
          <div className="pointer-events-none absolute -right-12 -top-24 h-64 w-64 rounded-full border border-white/[0.08]" />
          <div className="pointer-events-none absolute -right-2 -top-14 h-44 w-44 rounded-full border border-white/[0.08]" />

          <div className="relative flex flex-col justify-between gap-6 xl:flex-row xl:items-center">
            <div className="max-w-sm">
              <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.08] px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-teal-100">
                <Activity size={13} />
                Daily operations
              </div>
              <h2 className="mt-4 text-xl font-bold sm:text-2xl">
                Your hospital, at a glance.
              </h2>
              <p className="mt-2 text-sm leading-6 text-slate-200">
                Review activity across departments and identify operational
                bottlenecks.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-x-8 gap-y-5 sm:grid-cols-4 xl:flex xl:gap-8">
              <DailyMetric label="OPD visits" value={String(dashboard?.appointmentsToday ?? 0)} />
              <DailyMetric label="Admissions" value={String(dashboard?.admissionsToday ?? 0)} />
              <DailyMetric label="Discharges" value={String(dashboard?.dischargesToday ?? 0)} />
              <DailyMetric label="Surgeries" value={String(dashboard?.surgeriesToday ?? 0)} />
            </div>

            <Link
              href="/reports"
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-white px-4 py-3 text-xs font-bold text-[#10243B] shadow-sm transition hover:bg-teal-50"
            >
              View reports <ArrowRight size={15} />
            </Link>
          </div>
        </section>

        <p className="text-center text-[10px] leading-5 text-slate-400">
          Hospital OS · Dashboard metrics reflect records currently stored in the hospital system.
        </p>
      </div>
    </AppShell>
  );
}

function BedStatus({
  label,
  value,
  dot,
}: {
  label: string;
  value: string;
  dot: string;
}) {
  return (
    <div className="rounded-xl border border-slate-100 bg-slate-50/70 p-3">
      <span className="flex items-center gap-1.5 text-[10px] text-slate-500">
        <span className={`h-2 w-2 rounded-full ${dot}`} />
        {label}
      </span>
      <p className="mt-2 text-xl font-bold text-[#10243B]">{value}</p>
    </div>
  );
}

function AlertRow({
  title,
  description,
  value,
  color,
  href,
}: {
  title: string;
  description: string;
  value: string;
  color: string;
  href: string;
}) {
  return (
    <Link
      href={href}
      className="group flex items-center gap-3 rounded-xl border border-slate-100 p-3 transition hover:border-slate-200 hover:bg-slate-50"
    >
      <span className={`h-9 w-1 shrink-0 rounded-full ${color}`} />
      <div className="min-w-0 flex-1">
        <p className="text-xs font-semibold text-slate-800">{title}</p>
        <p className="mt-1 text-[11px] text-slate-500">{description}</p>
      </div>
      <span className="text-lg font-bold text-[#10243B]">{value}</span>
      <ArrowRight
        size={14}
        className="text-slate-400 transition group-hover:translate-x-0.5 group-hover:text-teal-700"
      />
    </Link>
  );
}

function DailyMetric({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  return (
    <div>
      <p className="text-2xl font-bold tracking-tight">{value}</p>
      <p className="mt-1 text-xs text-slate-300">{label}</p>
    </div>
  );
}