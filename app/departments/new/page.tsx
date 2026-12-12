import Link from "next/link";
import {
  ArrowLeft,
  Building2,
  ClipboardCheck,
  ShieldCheck,
  Users,
} from "lucide-react";

import AppShell from "@/components/layout/app-shell";
import { DepartmentForm } from "@/components/departments/department-form";
import { Button } from "@/components/ui/button";

const setupSteps = [
  {
    icon: Building2,
    title: "Department details",
    description: "Name, code, and specialty",
  },
  {
    icon: Users,
    title: "Leadership & staffing",
    description: "Head of department and team",
  },
  {
    icon: ClipboardCheck,
    title: "Operational setup",
    description: "Contact and service information",
  },
];

export default function NewDepartmentPage() {
  return (
    <AppShell>
      <div className="mx-auto space-y-7">
        {/* Hero */}
        <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#10243B] via-[#153D54] to-[#116B70] p-6 text-white shadow-lg sm:p-8">
          <div className="pointer-events-none absolute -right-12 -top-16 h-56 w-56 rounded-full bg-white/5 blur-3xl" />

          <div className="relative">
            <Button
              variant="ghost"
              className="mb-5 h-9 rounded-lg px-3 text-slate-200 hover:bg-white/10 hover:text-white"
            >
              <Link href="/departments" className="flex items-center">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back to departments
              </Link>
            </Button>

            <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
              <div className="max-w-2xl">
                <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-xs font-medium text-teal-100">
                  <Building2 className="h-3.5 w-3.5" />
                  HOSPITAL ADMINISTRATION
                </div>

                <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
                  Add Department
                </h1>

                <p className="mt-3 text-sm leading-6 text-slate-200 sm:text-base">
                  Create a department profile to organize hospital services,
                  assign leadership, and coordinate staff and resources.
                </p>
              </div>

              <div className="flex shrink-0 items-center gap-3 rounded-2xl border border-white/15 bg-white/10 p-4">
                <div className="rounded-xl bg-white/10 p-3">
                  <ShieldCheck className="h-6 w-6 text-teal-200" />
                </div>
                <div>
                  <p className="text-sm font-semibold">Department setup</p>
                  <p className="mt-1 text-xs text-slate-300">
                    Organizational directory
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Setup guide */}
        <section>
          <div className="mb-4">
            <h2 className="text-lg font-semibold text-slate-900">
              Department setup guide
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Use these details to create a clear and complete department
              profile.
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            {setupSteps.map((step, index) => {
              const Icon = step.icon;

              return (
                <div
                  key={step.title}
                  className="flex items-start gap-3 rounded-2xl border border-slate-200/80 bg-white p-4 shadow-sm"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-teal-50 text-[#116B70]">
                    <Icon className="h-5 w-5" />
                  </div>

                  <div>
                    <div className="mb-1 flex items-center gap-2">
                      <span className="flex h-5 w-5 items-center justify-center rounded-full bg-slate-100 text-[10px] font-bold text-slate-600">
                        {index + 1}
                      </span>
                      <h3 className="text-sm font-semibold text-slate-900">
                        {step.title}
                      </h3>
                    </div>
                    <p className="text-xs leading-5 text-slate-500">
                      {step.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Form */}
        <section className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm">
          <div className="border-b border-slate-100 px-5 py-5 sm:px-7">
            <div className="flex items-center gap-3">
              <div className="rounded-xl bg-teal-50 p-3 text-[#116B70]">
                <Building2 className="h-5 w-5" />
              </div>

              <div>
                <h2 className="text-lg font-semibold text-slate-900">
                  Department information
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                  Enter the department details below.
                </p>
              </div>
            </div>
          </div>

          <div className="p-5 sm:p-7">
            <DepartmentForm />
          </div>
        </section>

        {/* Guidance */}
        <div className="flex items-start gap-3 rounded-xl border border-slate-200 bg-slate-50 px-4 py-4">
          <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#116B70]" />
          <div>
            <p className="text-sm font-medium text-slate-800">
              Keep department information accurate
            </p>
            <p className="mt-1 text-xs leading-5 text-slate-500">
              Verify department codes, leadership assignments, and contact
              details before saving. This screen currently uses the existing
              department form and does not introduce backend functionality.
            </p>
          </div>
        </div>
      </div>
    </AppShell>
  );
}