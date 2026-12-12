"use client";

import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  ClipboardCheck,
  Clock3,
  FileCheck2,
  HeartPulse,
  ShieldCheck,
} from "lucide-react";

import AppShell from "@/components/layout/app-shell";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import DischargeForm from "@/components/discharge/discharge-form";

const workflowSteps = [
  {
    number: "01",
    title: "Medical clearance",
    description: "Confirm the patient is clinically ready.",
    icon: HeartPulse,
  },
  {
    number: "02",
    title: "Clear outstanding tasks",
    description: "Coordinate billing, insurance, and pharmacy.",
    icon: FileCheck2,
  },
  {
    number: "03",
    title: "Finalize discharge",
    description: "Complete documentation and bed turnover.",
    icon: ShieldCheck,
  },
];

export default function NewDischargePage() {
  const router = useRouter();

  return (
    <AppShell>
      <div className="mx-auto max-w-[1400px] space-y-6">
        {/* Navigation */}
        <Button
          variant="ghost"
          className="-ml-3 gap-2 text-slate-600 hover:text-slate-950"
          onClick={() => router.push("/discharge")}
        >
          <ArrowLeft size={16} />
          Back to Discharge Management
        </Button>

        {/* Hero */}
        <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#10243B] via-[#153D54] to-[#116B70] p-6 text-white shadow-lg sm:p-8">
          <div className="pointer-events-none absolute -right-12 -top-16 h-64 w-64 rounded-full border border-white/10" />
          <div className="pointer-events-none absolute right-12 top-10 h-36 w-36 rounded-full border border-white/10" />
          <div className="pointer-events-none absolute bottom-0 right-40 h-24 w-24 rounded-full bg-teal-300/10 blur-2xl" />

          <div className="relative flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
            <div className="max-w-2xl">
              <div className="mb-4 flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-semibold text-teal-100">
                  <ClipboardCheck size={14} />
                  PATIENT CARE WORKFLOW
                </span>
                <Badge className="border border-white/20 bg-white/10 text-white hover:bg-white/10">
                  New request
                </Badge>
              </div>

              <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
                Start Patient Discharge
              </h1>

              <p className="mt-3 max-w-xl text-sm leading-6 text-slate-300 sm:text-base">
                Initiate a coordinated discharge workflow, identify pending
                clearances, and prepare the patient for a safe transition
                from hospital care.
              </p>
            </div>

            <div className="flex items-center gap-3 rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur-sm md:max-w-xs">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-teal-300/15 text-teal-200">
                <Clock3 size={22} />
              </div>
              <div>
                <p className="font-semibold text-white">
                  Discharge coordination
                </p>
                <p className="mt-1 text-xs leading-5 text-slate-300">
                  Track medical, billing, pharmacy, and insurance readiness.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Workflow guide */}
        <section className="space-y-3">
          <div>
            <h2 className="text-lg font-bold text-slate-900">
              Discharge workflow
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Key checkpoints to coordinate during patient discharge.
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            {workflowSteps.map((step) => {
              const Icon = step.icon;

              return (
                <div
                  key={step.number}
                  className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-teal-50 text-[#116B70]">
                      <Icon size={21} />
                    </div>
                    <span className="text-sm font-bold tracking-wider text-slate-300">
                      {step.number}
                    </span>
                  </div>

                  <h3 className="mt-4 font-semibold text-slate-900">
                    {step.title}
                  </h3>
                  <p className="mt-1 text-sm leading-6 text-slate-500">
                    {step.description}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        {/* Existing form */}
        <section className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm">
          <div className="border-b border-slate-100 px-5 py-5 sm:px-6">
            <div className="flex items-start gap-3">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
                <ClipboardCheck size={21} />
              </div>
              <div>
                <h2 className="text-lg font-bold text-slate-900">
                  Discharge request details
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                  Enter patient and discharge information below.
                </p>
              </div>
            </div>
          </div>

          <div className="p-5 sm:p-6">
            <DischargeForm />
          </div>
        </section>

        {/* Reminder */}
        <div className="flex items-start gap-3 rounded-2xl border border-amber-200 bg-amber-50 p-4">
          <ShieldCheck
            size={20}
            className="mt-0.5 shrink-0 text-amber-700"
          />
          <div>
            <p className="text-sm font-semibold text-amber-950">
              Patient safety reminder
            </p>
            <p className="mt-1 text-sm leading-6 text-amber-800">
              Starting a discharge request does not confirm that the patient
              is ready to leave. Verify the required clinical approvals,
              prescriptions, instructions, and financial clearances before
              completing discharge.
            </p>
          </div>
        </div>
      </div>
    </AppShell>
  );
}