
import AppShell from "@/components/layout/app-shell";
import { ReportsDashboard } from "@/components/reports/reports-dashboard";
import { ChartNoAxesCombined } from "lucide-react";

export default function ReportsPage() {
  return (
    <AppShell>
      <div className="space-y-6">
        <section className="relative isolate overflow-hidden rounded-3xl bg-gradient-to-br from-[#10243B] via-[#173A52] to-[#116B70] px-5 py-7 text-white shadow-lg sm:px-8 sm:py-8">
          <div className="pointer-events-none absolute -right-12 -top-20 -z-10 h-64 w-64 rounded-full border border-white/10" />
          <div className="pointer-events-none absolute right-12 top-0 -z-10 h-40 w-40 rounded-full border border-white/10" />

          <div className="relative flex items-start gap-4">
            <div className="hidden h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-white/15 bg-white/10 text-teal-200 sm:flex">
              <ChartNoAxesCombined size={27} />
            </div>

            <div className="max-w-2xl">
              <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-teal-300/25 bg-white/10 px-3 py-1.5 text-xs font-medium text-teal-100">
                <ChartNoAxesCombined size={14} />
                Hospital intelligence / Analytics
              </div>

              <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
                Reports & Analytics
              </h1>
              <p className="mt-2 text-sm leading-6 text-slate-300 sm:text-base">
                Analyze hospital performance, finances, patient activity, and
                capacity utilization.
              </p>
            </div>
          </div>
        </section>

        <ReportsDashboard />
      </div>
    </AppShell>
  );
}