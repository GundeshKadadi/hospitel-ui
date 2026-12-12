
import Link from "next/link";
import { Suspense } from "react";
import {
  ArrowLeft,
  ClipboardList,
  FileSearch,
  LockKeyhole,
  ShieldCheck,
} from "lucide-react";

import { AuditLogDetails } from "@/components/audit-logs/audit-log-details";
import AppShell from "@/components/layout/app-shell";
import { Button } from "@/components/ui/button";

function AuditLogDetailsLoading() {
  return (
    <div className="space-y-4">
      <div className="h-8 w-48 animate-pulse rounded-lg bg-slate-200" />
      <div className="h-48 animate-pulse rounded-2xl bg-slate-100" />
    </div>
  );
}

export default function AuditLogDetailsPage() {
  return (
    <AppShell>
      <div className="mx-auto max-w-[1500px] space-y-6">
        <section className="relative isolate overflow-hidden rounded-3xl bg-gradient-to-br from-[#10243B] via-[#173A52] to-[#116B70] px-5 py-7 text-white shadow-lg sm:px-8 sm:py-8">
          <div className="pointer-events-none absolute -right-16 -top-20 -z-10 h-64 w-64 rounded-full border border-white/10" />
          <div className="pointer-events-none absolute right-12 top-8 -z-10 h-36 w-36 rounded-full border border-white/10" />

          <div className="relative">
            <Button
              variant="outline"
              className="mb-6 h-9 gap-2 border-white/20 bg-white/10 text-white hover:bg-white/15 hover:text-white"
            >
              <Link href="/audit-logs">
                <ArrowLeft size={15} />
                Back to audit logs
              </Link>
            </Button>

            <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
              <div className="flex items-start gap-4">
                <div className="hidden h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-white/15 bg-white/10 text-teal-200 sm:flex">
                  <FileSearch size={27} />
                </div>

                <div>
                  <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-teal-300/25 bg-white/10 px-3 py-1.5 text-xs font-medium text-teal-100">
                    <ClipboardList size={14} />
                    Security &amp; governance / Event details
                  </div>

                  <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
                    Audit Event Details
                  </h1>

                  <p className="mt-2 max-w-xl text-sm leading-6 text-slate-300 sm:text-base">
                    Inspect the selected activity record, review its available
                    context, and trace the recorded operational event.
                  </p>
                </div>
              </div>

              <div className="flex w-fit items-center gap-3 rounded-xl border border-white/15 bg-white/10 px-4 py-3">
                <ShieldCheck size={20} className="text-teal-200" />
                <div>
                  <p className="text-sm font-semibold">Audit record</p>
                  <p className="mt-0.5 text-xs text-slate-300">
                    Detail view
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="grid gap-4 sm:grid-cols-2">
          <div className="flex items-start gap-3 rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-teal-50 text-teal-700">
              <LockKeyhole size={20} />
            </div>
            <div>
              <h2 className="text-sm font-semibold text-[#10243B]">
                Access-aware review
              </h2>
              <p className="mt-1 text-sm leading-6 text-slate-500">
                Audit records may contain sensitive operational information.
                Restrict access according to your organization&apos;s policies.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3 rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
              <FileSearch size={20} />
            </div>
            <div>
              <h2 className="text-sm font-semibold text-[#10243B]">
                Event investigation
              </h2>
              <p className="mt-1 text-sm leading-6 text-slate-500">
                Review the available actor, action, timestamp, and related
                details provided by the selected audit record.
              </p>
            </div>
          </div>
        </section>

        <section className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm">
          <div className="flex items-center gap-3 border-b border-slate-100 px-5 py-4 sm:px-6">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-slate-700">
              <ClipboardList size={20} />
            </div>
            <div>
              <h2 className="text-base font-bold text-[#10243B]">
                Recorded event
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                Detailed information for the selected audit entry.
              </p>
            </div>
          </div>

          <div className="p-4 sm:p-6">
            <Suspense fallback={<AuditLogDetailsLoading />}>
              <AuditLogDetails />
            </Suspense>
          </div>
        </section>

        <p className="px-1 text-xs leading-5 text-slate-400">
          Displayed details depend on the selected record and the data supplied
          by the existing audit log component.
        </p>
      </div>
    </AppShell>
  );
}