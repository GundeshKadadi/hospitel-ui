import Link from "next/link";
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  Globe2,
  LockKeyhole,
  Settings2,
  ShieldCheck,
} from "lucide-react";

import AppShell from "@/components/layout/app-shell";
import { HospitalSettingsForm } from "@/components/settings/hospital-settings-form";
import { Button } from "@/components/ui/button";

const settingAreas = [
  {
    icon: Building2,
    title: "Hospital identity",
    description: "Manage the hospital name and contact information.",
  },
  {
    icon: Globe2,
    title: "Regional preferences",
    description: "Keep location, timezone, and regional details consistent.",
  },
  {
    icon: ShieldCheck,
    title: "Operational defaults",
    description: "Configure shared defaults for hospital workflows.",
  },
];

export default function HospitalSettingsPage() {
  return (
    <AppShell>
      <div className="mx-auto space-y-6">
        {/* Hero */}
        <section className="relative isolate overflow-hidden rounded-3xl bg-gradient-to-br from-[#10243B] via-[#173A52] to-[#116B70] px-5 py-7 text-white shadow-lg sm:px-8 sm:py-9">
          <div className="pointer-events-none absolute -right-16 -top-20 -z-10 h-72 w-72 rounded-full border border-white/10" />
          <div className="pointer-events-none absolute right-12 top-10 -z-10 h-40 w-40 rounded-full border border-white/10" />
          <div className="pointer-events-none absolute bottom-0 right-0 -z-10 h-32 w-1/2 bg-gradient-to-l from-teal-400/10 to-transparent" />

          <div className="relative flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <div className="flex items-start gap-4">
              <div className="hidden h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-white/15 bg-white/10 text-teal-200 sm:flex">
                <Settings2 size={27} />
              </div>

              <div className="max-w-2xl">
                <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-teal-300/25 bg-white/10 px-3 py-1.5 text-xs font-medium text-teal-100">
                  <Settings2 size={14} />
                  Hospital administration / Configuration
                </div>

                <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
                  Hospital Settings
                </h1>

                <p className="mt-2 max-w-xl text-sm leading-6 text-slate-300 sm:text-base">
                  Manage your hospital identity, regional preferences, and
                  operational defaults from one central workspace.
                </p>
              </div>
            </div>

            <div className="flex shrink-0 items-center gap-2 self-start rounded-xl border border-white/15 bg-white/10 px-3.5 py-3 sm:self-auto">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-teal-300/15 text-teal-200">
                <LockKeyhole size={18} />
              </div>
              <div>
                <p className="text-sm font-semibold text-white">
                  Configuration
                </p>
                <p className="mt-0.5 text-xs text-slate-300">
                  Administration workspace
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Setting areas */}
        <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {settingAreas.map((area) => {
            const Icon = area.icon;

            return (
              <div
                key={area.title}
                className="group rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-teal-200 hover:shadow-md"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-teal-50 text-[#116B70] transition-colors group-hover:bg-teal-100">
                    <Icon size={21} />
                  </div>
                  <CheckCircle2
                    size={17}
                    className="mt-1 text-slate-300"
                  />
                </div>

                <h2 className="mt-4 text-sm font-semibold text-slate-900">
                  {area.title}
                </h2>
                <p className="mt-1.5 text-sm leading-6 text-slate-500">
                  {area.description}
                </p>
              </div>
            );
          })}
        </section>

        {/* Settings form */}
        <section className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm">
          <div className="flex flex-col gap-4 border-b border-slate-100 px-5 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-7">
            <div className="flex items-start gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-slate-700">
                <Building2 size={20} />
              </div>

              <div>
                <h2 className="text-base font-semibold text-slate-900">
                  Hospital configuration
                </h2>
                <p className="mt-1 text-sm leading-5 text-slate-500">
                  Review and update the details used across your hospital
                  workspace.
                </p>
              </div>
            </div>

            <span className="inline-flex w-fit items-center gap-1.5 rounded-full border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-600">
              <ShieldCheck size={14} className="text-teal-700" />
              Administrative settings
            </span>
          </div>

          <div className="p-4 sm:p-7">
            <HospitalSettingsForm />
          </div>
        </section>

        {/* Footer note */}
        <div className="flex flex-col gap-3 rounded-2xl border border-teal-100 bg-teal-50/60 p-4 sm:flex-row sm:items-center sm:justify-between sm:px-5">
          <div className="flex items-start gap-3">
            <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white text-teal-700 shadow-sm">
              <ShieldCheck size={18} />
            </div>
            <div>
              <p className="text-sm font-semibold text-slate-800">
                Keep hospital information accurate
              </p>
              <p className="mt-1 text-xs leading-5 text-slate-600">
                Changes to shared configuration should be reviewed carefully
                before saving.
              </p>
            </div>
          </div>

          <Button
            variant="outline"
            className="shrink-0 border-teal-200 bg-white text-teal-800 hover:bg-teal-50"
          >
            <Link href="/dashboard">
              Back to dashboard
              <ArrowRight size={16} className="ml-2" />
            </Link>
          </Button>
        </div>
      </div>
    </AppShell>
  );
}