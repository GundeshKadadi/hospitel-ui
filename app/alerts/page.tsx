"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import {
  Activity,
  AlertCircle,
  AlertTriangle,
  ArrowRight,
  BellRing,
  BedDouble,
  CheckCircle2,
  Clock3,
  Package,
  ShieldAlert,
  Stethoscope,
} from "lucide-react";

import AppShell from "@/components/layout/app-shell";
import { listModuleRecords, type ModuleRecord } from "@/lib/module-records";

type AlertItem = {
  id: string;
  title: string;
  description: string;
  department: string;
  time: string;
  severity: "High" | "Medium" | "Low";
  category: string;
  icon: typeof Activity;
  iconStyle: string;
  href: string;
};

type AlertData = Record<string, unknown>;

const initialAlerts: AlertItem[] = [
  {
    id: "ALT-001",
    title: "High ward occupancy",
    description:
      "Cardiology is operating at 88% occupancy. Review available beds and expected discharges.",
    department: "Cardiology",
    time: "10 min ago",
    severity: "High",
    category: "Capacity",
    icon: BedDouble,
    iconStyle: "bg-rose-50 text-rose-700",
    href: "/capacity",
  },
  {
    id: "ALT-002",
    title: "Discharge clearance pending",
    description:
      "A patient discharge is waiting on billing clearance. Review the discharge workflow.",
    department: "Discharge",
    time: "18 min ago",
    severity: "High",
    category: "Discharge",
    icon: Clock3,
    iconStyle: "bg-amber-50 text-amber-700",
    href: "/discharge",
  },
  {
    id: "ALT-003",
    title: "Medicine stock running low",
    description:
      "One or more medicines require stock review and replenishment planning.",
    department: "Pharmacy",
    time: "32 min ago",
    severity: "Medium",
    category: "Inventory",
    icon: Package,
    iconStyle: "bg-orange-50 text-orange-700",
    href: "/inventory",
  },
  {
    id: "ALT-004",
    title: "Laboratory orders awaiting processing",
    description:
      "Review the laboratory queue and identify orders that may need attention.",
    department: "Laboratory",
    time: "45 min ago",
    severity: "Medium",
    category: "Clinical workflow",
    icon: Stethoscope,
    iconStyle: "bg-blue-50 text-blue-700",
    href: "/laboratory",
  },
  {
    id: "ALT-005",
    title: "Ward capacity review",
    description:
      "Check current occupancy and coordinate bed availability with admissions.",
    department: "Admissions",
    time: "1 hour ago",
    severity: "Low",
    category: "Capacity",
    icon: Activity,
    iconStyle: "bg-teal-50 text-teal-700",
    href: "/admissions",
  },
];

const severityStyles: Record<string, string> = {
  High: "border-rose-200 bg-rose-50 text-rose-700",
  Medium: "border-amber-200 bg-amber-50 text-amber-700",
  Low: "border-blue-200 bg-blue-50 text-blue-700",
};

function getText(data: AlertData, key: string, fallback: string): string {
  return typeof data[key] === "string" ? data[key] as string : fallback;
}

function mapAlert(record: ModuleRecord<AlertData>): AlertItem {
  const data = record.data;
  const rawSeverity = getText(data, "severity", "Low").toLowerCase();
  const severity = rawSeverity === "high" ? "High" : rawSeverity === "medium" ? "Medium" : "Low";
  const category = getText(data, "category", "Operations");
  const href = getText(data, "href", "/alerts");
  const icon = category.toLowerCase().includes("capacity")
    ? BedDouble
    : category.toLowerCase().includes("discharge")
      ? Clock3
      : category.toLowerCase().includes("inventory")
        ? Package
        : category.toLowerCase().includes("clinical")
          ? Stethoscope
          : Activity;

  return {
    id: record.id,
    title: getText(data, "title", record.title),
    description: getText(data, "description", record.title),
    department: getText(data, "department", category),
    time: new Date(record.createdAt).toLocaleString("en-IN", {
      dateStyle: "short",
      timeStyle: "short",
    }),
    severity,
    category,
    icon,
    iconStyle: severity === "High"
      ? "bg-rose-50 text-rose-700"
      : severity === "Medium"
        ? "bg-amber-50 text-amber-700"
        : "bg-teal-50 text-teal-700",
    href: href.startsWith("/") ? href : "/alerts",
  };
}

export default function AlertsPage() {
  const [alerts, setAlerts] = useState<AlertItem[]>(initialAlerts);

  useEffect(() => {
    let isCurrent = true;
    void listModuleRecords<AlertData>("alerts")
      .then((records) => {
        if (isCurrent) setAlerts(records.map(mapAlert));
      })
      .catch((error: unknown) => {
        console.error("Loading alerts failed:", error);
      });
    return () => {
      isCurrent = false;
    };
  }, []);

  const highCount = alerts.filter((alert) => alert.severity === "High").length;
  const mediumCount = alerts.filter(
    (alert) => alert.severity === "Medium",
  ).length;
  const lowCount = alerts.filter((alert) => alert.severity === "Low").length;

  return (
    <AppShell>
      <div className="mx-auto max-w-[1500px] space-y-7">
        {/* Hero */}
        <section className="relative isolate overflow-hidden rounded-3xl bg-gradient-to-br from-[#10243B] via-[#173A52] to-[#116B70] px-5 py-7 text-white shadow-lg sm:px-8 sm:py-9">
          <div className="pointer-events-none absolute -right-16 -top-20 -z-10 h-64 w-64 rounded-full border border-white/10" />
          <div className="pointer-events-none absolute right-12 top-8 h-36 w-36 rounded-full border border-white/10" />
          <div className="relative flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-teal-300/25 bg-white/10 px-3 py-1.5 text-xs font-medium text-teal-100">
                <BellRing size={14} />
                Hospital operations / Notifications
              </div>

              <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
                Alerts Center
              </h1>

              <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-300 sm:text-base">
                Review operational warnings, identify bottlenecks, and open
                the relevant hospital workflow to investigate each issue.
              </p>
            </div>

            <div className="flex w-fit items-center gap-3 rounded-2xl border border-white/15 bg-white/10 p-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 text-teal-200">
                <ShieldAlert size={21} />
              </div>
              <div>
                <p className="text-sm font-semibold">Operational alerts</p>
                <p className="mt-1 text-xs text-slate-300">
                  {alerts.length} sample alerts
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Summary */}
        <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <AlertStat
            title="Total Alerts"
            value={alerts.length}
            description="Sample operational alerts"
            icon={<BellRing size={21} />}
            iconStyle="bg-blue-50 text-blue-700"
          />
          <AlertStat
            title="High Priority"
            value={highCount}
            description="Requires prompt review"
            icon={<AlertCircle size={21} />}
            iconStyle="bg-rose-50 text-rose-700"
          />
          <AlertStat
            title="Medium Priority"
            value={mediumCount}
            description="Needs operational attention"
            icon={<AlertTriangle size={21} />}
            iconStyle="bg-amber-50 text-amber-700"
          />
          <AlertStat
            title="Low Priority"
            value={lowCount}
            description="Routine follow-up"
            icon={<CheckCircle2 size={21} />}
            iconStyle="bg-teal-50 text-teal-700"
          />
        </section>

        {/* Priority guidance */}
        <section className="grid gap-4 lg:grid-cols-[1.15fr_1fr]">
          <div className="rounded-2xl border border-rose-200/80 bg-gradient-to-br from-rose-50 to-white p-5 sm:p-6">
            <div className="flex items-start gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-rose-100 text-rose-700">
                <AlertTriangle size={22} />
              </div>
              <div>
                <h2 className="font-bold text-slate-900">
                  Priority review
                </h2>
                <p className="mt-1 text-sm leading-6 text-slate-600">
                  Start with high-priority sample alerts, particularly capacity
                  constraints and discharge delays that may affect patient flow.
                </p>
                <Link
                  href="/capacity"
                  className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-rose-700 hover:text-rose-900"
                >
                  Review capacity
                  <ArrowRight size={16} />
                </Link>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm sm:p-6">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-teal-50 text-teal-700">
                <Activity size={20} />
              </div>
              <div>
                <h2 className="font-bold text-[#10243B]">Operational coverage</h2>
                <p className="mt-1 text-xs text-slate-500">
                  Areas represented in current alerts
                </p>
              </div>
            </div>

            <div className="mt-5 flex flex-wrap gap-2">
              {[...new Set(alerts.map((alert) => alert.category))].map((category) => (
                <span
                  key={category}
                  className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-medium text-slate-600"
                >
                  {category}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* Alert list */}
        <section className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm">
          <div className="flex flex-col justify-between gap-3 border-b border-slate-100 px-5 py-5 sm:flex-row sm:items-center sm:px-6">
            <div>
              <h2 className="text-lg font-bold text-[#10243B]">
                Recent alerts
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                Select an alert to open its related workflow.
              </p>
            </div>

            <span className="w-fit rounded-full border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-600">
              {alerts.length} records
            </span>
          </div>

          <div className="divide-y divide-slate-100">
            {alerts.map((alert) => {
              const Icon = alert.icon;

              return (
                <article
                  key={alert.id}
                  className="p-5 transition-colors hover:bg-slate-50/70 sm:px-6"
                >
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
                    <div
                      className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${alert.iconStyle}`}
                    >
                      <Icon size={21} />
                    </div>

                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="text-sm font-semibold text-slate-900">
                          {alert.title}
                        </h3>

                        <span
                          className={`rounded-full border px-2.5 py-1 text-[11px] font-semibold ${severityStyles[alert.severity]}`}
                        >
                          {alert.severity} priority
                        </span>
                      </div>

                      <p className="mt-2 max-w-3xl text-sm leading-6 text-slate-500">
                        {alert.description}
                      </p>

                      <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-slate-400">
                        <span>{alert.id}</span>
                        <span className="h-1 w-1 rounded-full bg-slate-300" />
                        <span>{alert.department}</span>
                        <span className="h-1 w-1 rounded-full bg-slate-300" />
                        <span className="inline-flex items-center gap-1">
                          <Clock3 size={12} />
                          {alert.time}
                        </span>
                      </div>
                    </div>

                    <Link
                      href={alert.href}
                      className="inline-flex shrink-0 items-center justify-center gap-2 self-start rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-xs font-semibold text-slate-700 transition hover:border-teal-200 hover:bg-teal-50 hover:text-teal-800 sm:self-center"
                    >
                      Review
                      <ArrowRight size={14} />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* Disclaimer */}
        <div className="flex items-start gap-3 rounded-2xl border border-amber-200/80 bg-amber-50/70 p-4">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white text-amber-700 shadow-sm">
            <ShieldAlert size={18} />
          </div>
          <div>
            <p className="text-sm font-semibold text-slate-800">
              Alert records
            </p>
            <p className="mt-1 text-xs leading-5 text-slate-600">
              Alerts shown here are persisted records. Clinical emergencies must
              continue to follow the hospital&apos;s established escalation procedures.
            </p>
          </div>
        </div>
      </div>
    </AppShell>
  );
}
function AlertStat({
  title,
  value,
  description,
  icon,
  iconStyle,
}: {
  title: string;
  value: number;
  description: string;
  icon: React.ReactNode;
  iconStyle: string;
}) {
  return (
    <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-sm font-medium text-slate-500">{title}</p>
          <p className="mt-3 text-3xl font-bold tracking-tight text-[#10243B]">
            {value.toString().padStart(2, "0")}
          </p>
        </div>

        <div
          className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${iconStyle}`}
        >
          {icon}
        </div>
      </div>

      <p className="mt-4 border-t border-slate-100 pt-3 text-xs text-slate-500">
        {description}
      </p>
    </div>
  );
}