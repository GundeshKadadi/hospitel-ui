"use client";

import { useEffect, useState } from "react";
import {
  Activity,
  CheckCircle2,
  ClipboardList,
  Clock3,
  FileSearch,
  LockKeyhole,
  ShieldAlert,
  ShieldCheck,
} from "lucide-react";

import { AuditLogTable, type AuditLog } from "@/components/audit-logs/audit-log-table";
import AppShell from "@/components/layout/app-shell";
import { listModuleRecords, type ModuleRecord } from "@/lib/module-records";

type AuditData = Record<string, unknown>;

function getText(data: AuditData, key: string, fallback: string): string {
  return typeof data[key] === "string" ? data[key] as string : fallback;
}

function toAuditLog(record: ModuleRecord<AuditData>): AuditLog {
  const data = record.data;
  return {
    id: record.id,
    timestamp: record.createdAt,
    user: getText(data, "user", "System"),
    role: getText(data, "role", "Unassigned"),
    action: getText(data, "action", "UPDATE").toUpperCase(),
    module: getText(data, "module", record.module),
    entity: getText(data, "entity", record.title),
    entityId: getText(data, "entityId", record.id),
    status: record.status === "FAILED" || data.success === false ? "FAILED" : "SUCCESS",
    ipAddress: getText(data, "ipAddress", "Not recorded"),
    description: getText(data, "description", record.title),
  };
}

const monitoredAreas = [
  "Patient records",
  "User access",
  "Billing operations",
  "Clinical workflows",
  "Hospital configuration",
  "Inventory activity",
];

export default function AuditLogsPage() {
  const [logs, setLogs] = useState<AuditLog[]>([]);

  useEffect(() => {
    let isCurrent = true;
    void listModuleRecords<AuditData>("audit-logs")
      .then((records) => {
        if (isCurrent) setLogs(records.map(toAuditLog));
      })
      .catch((error: unknown) => {
        console.error("Loading audit records failed:", error);
      });
    return () => {
      isCurrent = false;
    };
  }, []);

  const successfulCount = logs.filter((log) => log.status === "SUCCESS").length;
  const failedCount = logs.filter((log) => log.status === "FAILED").length;
  const moduleCount = new Set(logs.map((log) => log.module)).size;
  const auditStats = [
    {
      title: "Total Events",
      value: logs.length.toLocaleString("en-IN"),
      description: "Recorded audit activities",
      icon: ClipboardList,
      iconStyle: "bg-blue-50 text-blue-700",
      accent: "bg-blue-500",
    },
    {
      title: "Successful",
      value: successfulCount.toLocaleString("en-IN"),
      description: "Operations completed",
      icon: CheckCircle2,
      iconStyle: "bg-teal-50 text-teal-700",
      accent: "bg-teal-500",
    },
    {
      title: "Failed",
      value: failedCount.toLocaleString("en-IN"),
      description: "Operations requiring review",
      icon: ShieldAlert,
      iconStyle: "bg-rose-50 text-rose-700",
      accent: "bg-rose-500",
    },
    {
      title: "Modules Monitored",
      value: moduleCount.toLocaleString("en-IN"),
      description: "Modules represented in audit records",
      icon: Activity,
      iconStyle: "bg-violet-50 text-violet-700",
      accent: "bg-violet-500",
    },
  ];

  return (
    <AppShell>
      <div className="mx-auto max-w-[1600px] space-y-7">
        {/* Hero */}
        <section className="relative isolate overflow-hidden rounded-3xl bg-gradient-to-br from-[#10243B] via-[#173A52] to-[#116B70] px-5 py-7 text-white shadow-lg sm:px-8 sm:py-9">
          <div className="pointer-events-none absolute -right-16 -top-24 -z-10 h-72 w-72 rounded-full border border-white/10" />
          <div className="pointer-events-none absolute right-16 top-8 -z-10 h-40 w-40 rounded-full border border-white/10" />
          <div className="pointer-events-none absolute bottom-0 right-0 -z-10 h-32 w-1/2 bg-gradient-to-l from-teal-400/10 to-transparent" />

          <div className="relative flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="flex items-start gap-4">
              <div className="hidden h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-white/15 bg-white/10 text-teal-200 sm:flex">
                <ShieldCheck size={27} />
              </div>

              <div className="max-w-2xl">
                <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-teal-300/25 bg-white/10 px-3 py-1.5 text-xs font-medium text-teal-100">
                  <LockKeyhole size={14} />
                  Security &amp; governance / Audit trail
                </div>

                <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
                  Audit Logs
                </h1>

                <p className="mt-2 max-w-xl text-sm leading-6 text-slate-300 sm:text-base">
                  Review recorded user activity, trace operational changes,
                  and identify events that may need administrative attention.
                </p>

                <div className="mt-5 flex flex-wrap gap-3">
                  <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-2 text-xs text-slate-200">
                    <FileSearch size={14} className="text-teal-200" />
                    Activity history
                  </span>
                  <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-2 text-xs text-slate-200">
                    <ShieldCheck size={14} className="text-teal-200" />
                    Security review
                  </span>
                </div>
              </div>
            </div>

            <div className="flex w-fit items-center gap-3 rounded-2xl border border-white/15 bg-white/10 p-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 text-teal-200">
                <Clock3 size={20} />
              </div>
              <div>
                <p className="text-sm font-semibold">Audit workspace</p>
                <p className="mt-1 text-xs text-slate-300">
                  {logs.length} stored events
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Statistics */}
        <section>
          <div className="mb-4">
            <h2 className="text-base font-bold text-[#10243B]">
              Activity overview
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Summary of events recorded by the hospital system.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {auditStats.map((stat) => {
              const Icon = stat.icon;

              return (
                <div
                  key={stat.title}
                  className="group relative overflow-hidden rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-md"
                >
                  <div
                    className={`absolute inset-x-0 top-0 h-[3px] ${stat.accent} opacity-0 transition-opacity group-hover:opacity-100`}
                  />

                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="text-sm font-medium text-slate-500">
                        {stat.title}
                      </p>
                      <p className="mt-3 text-3xl font-bold tracking-tight text-[#10243B]">
                        {stat.value}
                      </p>
                    </div>

                    <div
                      className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${stat.iconStyle}`}
                    >
                      <Icon size={21} />
                    </div>
                  </div>

                  <p className="mt-4 border-t border-slate-100 pt-3 text-xs text-slate-500">
                    {stat.description}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        {/* Review notice */}
        <section className="grid gap-4 lg:grid-cols-[1.2fr_1fr]">
          <div className="rounded-2xl border border-rose-100 bg-gradient-to-br from-rose-50/80 to-white p-5 sm:p-6">
            <div className="flex items-start gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-rose-100 text-rose-700">
                <ShieldAlert size={22} />
              </div>

              <div className="min-w-0 flex-1">
                <p className="text-sm font-semibold text-slate-900">
                  Failed operations
                </p>

                <div className="mt-2 flex flex-wrap items-baseline gap-2">
                  <span className="text-3xl font-bold tracking-tight text-rose-700">
                    {failedCount}
                  </span>
                  <span className="text-sm text-slate-500">
                    events require review
                  </span>
                </div>

                <p className="mt-2 text-sm leading-6 text-slate-600">
                  Review failed actions to understand their context and
                  determine whether further investigation is necessary.
                </p>

                <div className="mt-4 inline-flex items-center gap-2 rounded-lg border border-rose-100 bg-white px-3 py-2 text-xs font-medium text-rose-700">
                  <LockKeyhole size={14} />
                  Review access-sensitive activity
                </div>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-teal-50 text-teal-700">
                <Activity size={20} />
              </div>
              <div>
                <h2 className="text-sm font-bold text-[#10243B]">
                  Monitored areas
                </h2>
                <p className="mt-1 text-xs text-slate-500">
                  Example operational categories
                </p>
              </div>
            </div>

            <div className="mt-5 flex flex-wrap gap-2">
              {monitoredAreas.map((area) => (
                <span
                  key={area}
                  className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-medium text-slate-600"
                >
                  {area}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* Audit table */}
        <section className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm">
          <div className="flex flex-col gap-3 border-b border-slate-100 px-5 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-6">
            <div className="flex items-start gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-slate-700">
                <ClipboardList size={20} />
              </div>

              <div>
                <h2 className="text-base font-bold text-[#10243B]">
                  Audit event history
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                  Inspect recorded events and their associated details.
                </p>
              </div>
            </div>

            <span className="inline-flex w-fit items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-600">
              <span className="h-1.5 w-1.5 rounded-full bg-slate-400" />
              Stored records
            </span>
          </div>

          <div className="p-4 sm:p-6">
            <AuditLogTable logs={logs} />
          </div>
        </section>

        {/* Data disclaimer */}
        <div className="flex items-start gap-3 rounded-2xl border border-amber-200/80 bg-amber-50/70 p-4">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white text-amber-700 shadow-sm">
            <ShieldAlert size={18} />
          </div>

          <div>
            <p className="text-sm font-semibold text-slate-800">
              Audit record scope
            </p>
            <p className="mt-1 text-xs leading-5 text-slate-600">
              The displayed records are those stored in the audit module. Access controls
              and authenticated actor attribution must be enforced by the deployment.
            </p>
          </div>
        </div>
      </div>
    </AppShell>
  );
}