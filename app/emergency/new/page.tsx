import {
  AlertTriangle,
  ClipboardPlus,
  Clock3,
  HeartPulse,
  ShieldCheck,
} from "lucide-react";

import AppShell from "@/components/layout/app-shell";
import EmergencyForm from "@/components/emergency/emergency-form";

const guidanceItems = [
  {
    icon: Clock3,
    title: "Rapid registration",
    description: "Capture essential patient details without delay.",
  },
  {
    icon: HeartPulse,
    title: "Triage priority",
    description: "Assess urgency before assigning the next care step.",
  },
  {
    icon: ShieldCheck,
    title: "Clinical handover",
    description: "Ensure critical information is available to the care team.",
  },
];

export default function NewEmergencyPage() {
  return (
    <AppShell>
      <div className="mx-auto max-w-7xl space-y-6">
        {/* Page heading */}
        <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#10243B] via-[#173B53] to-[#116B70] p-6 text-white shadow-lg sm:p-8">
          <div className="pointer-events-none absolute -right-12 -top-16 h-64 w-64 rounded-full border border-white/10" />
          <div className="pointer-events-none absolute -right-2 -top-6 h-44 w-44 rounded-full border border-white/10" />

          <div className="relative z-10 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="max-w-2xl">
              <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-red-300/30 bg-red-400/15 px-3 py-1.5 text-xs font-semibold uppercase tracking-wider text-red-100">
                <span className="h-2 w-2 animate-pulse rounded-full bg-red-300" />
                Emergency department
              </div>

              <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
                Register Emergency Patient
              </h1>

              <p className="mt-2 max-w-xl text-sm leading-6 text-slate-200 sm:text-base">
                Record essential patient details, assess clinical urgency, and
                prepare the care team for the next step.
              </p>
            </div>

            <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border border-white/15 bg-white/10 shadow-inner backdrop-blur-sm sm:h-20 sm:w-20">
              <ClipboardPlus className="h-9 w-9 text-teal-200 sm:h-10 sm:w-10" />
            </div>
          </div>

          <div className="relative z-10 mt-7 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-white/15 pt-5 text-xs text-slate-200 sm:text-sm">
            <span className="inline-flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 text-teal-200" />
              Patient information
            </span>
            <span className="inline-flex items-center gap-2">
              <HeartPulse className="h-4 w-4 text-teal-200" />
              Initial triage
            </span>
            <span className="inline-flex items-center gap-2">
              <Clock3 className="h-4 w-4 text-teal-200" />
              Time-sensitive workflow
            </span>
          </div>
        </section>

        {/* Clinical priority notice */}
        <section className="flex gap-3 rounded-2xl border border-amber-200 bg-amber-50 p-4 sm:p-5">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-100">
            <AlertTriangle className="h-5 w-5 text-amber-700" />
          </div>

          <div>
            <h2 className="text-sm font-semibold text-amber-950">
              Prioritize immediate clinical assessment
            </h2>
            <p className="mt-1 text-sm leading-5 text-amber-800">
              For patients with life-threatening symptoms, initiate emergency
              clinical care immediately. Registration must not delay
              resuscitation or urgent treatment.
            </p>
          </div>
        </section>

        {/* Workflow guidance */}
        <section className="grid gap-4 sm:grid-cols-3">
          {guidanceItems.map((item, index) => {
            const Icon = item.icon;

            return (
              <div
                key={item.title}
                className="group rounded-2xl border border-slate-200/80 bg-white p-4 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-teal-200 hover:shadow-md sm:p-5"
              >
                <div className="flex items-start gap-3">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-teal-50 text-teal-700 transition-colors group-hover:bg-teal-100">
                    <Icon className="h-5 w-5" />
                  </div>

                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-semibold text-slate-400">
                        0{index + 1}
                      </span>
                      <h3 className="text-sm font-semibold text-slate-900">
                        {item.title}
                      </h3>
                    </div>
                    <p className="mt-1.5 text-sm leading-5 text-slate-500">
                      {item.description}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </section>

        {/* Existing emergency form */}
        <section className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm">
          <div className="border-b border-slate-100 px-5 py-5 sm:px-7">
            <h2 className="text-lg font-semibold text-slate-900">
              Patient registration details
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Complete the required fields to continue with emergency
              registration.
            </p>
          </div>

          <div className="p-5 sm:p-7">
            <EmergencyForm />
          </div>
        </section>

        <p className="px-1 text-center text-xs leading-5 text-slate-400">
          Hospital OS · Emergency Care Workflow · Handle patient information
          according to hospital privacy and clinical safety procedures.
        </p>
      </div>
    </AppShell>
  );
}