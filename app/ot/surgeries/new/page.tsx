"use client";

import {
  Activity,
  ArrowLeft,
  CalendarDays,
  ClipboardCheck,
  HeartPulse,
  ShieldCheck,
} from "lucide-react";
import { useRouter } from "next/navigation";

import AppShell from "@/components/layout/app-shell";
import SurgeryForm from "@/components/ot/surgery-form";
import { Button } from "@/components/ui/button";

export default function NewSurgeryPage() {
  const router = useRouter();

  return (
    <AppShell>
      <div className="space-y-6">
        {/* Navigation */}
        <Button
          onClick={() => router.push("/ot")}
          variant="ghost"
          className="h-9 gap-2 px-0 text-sm font-medium text-slate-500 hover:bg-transparent hover:text-[#116B70]"
        >
          <ArrowLeft size={17} />
          Back to Operation Theatre
        </Button>

        {/* Hero */}
        <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#10243B] via-[#15364B] to-[#116B70] p-6 text-white shadow-lg sm:p-8">
          <div className="pointer-events-none absolute -right-12 -top-16 h-60 w-60 rounded-full border border-white/10" />
          <div className="pointer-events-none absolute right-10 top-6 h-36 w-36 rounded-full border border-white/10" />

          <div className="relative flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-start gap-4">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-white/15 bg-white/10 text-teal-100">
                <CalendarDays size={27} />
              </div>

              <div>
                <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-xs font-medium text-teal-50">
                  <Activity size={14} />
                  Operation Theatre · Scheduling
                </div>

                <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
                  Schedule Surgery
                </h1>

                <p className="mt-2 max-w-xl text-sm leading-6 text-slate-200">
                  Plan an operation, assign theatre resources, and record
                  pre-operative requirements for the care team.
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3 rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur-sm">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/10 text-teal-100">
                <ClipboardCheck size={22} />
              </div>
              <div>
                <p className="text-sm font-semibold text-white">
                  Surgery planning
                </p>
                <p className="mt-1 text-xs text-slate-300">
                  New OT booking
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Workflow overview */}
        <section className="grid gap-4 sm:grid-cols-3">
          <WorkflowCard
            number="01"
            icon={<HeartPulse size={20} />}
            title="Patient & procedure"
            description="Verify patient identity, planned procedure, and responsible surgeon."
          />

          <WorkflowCard
            number="02"
            icon={<CalendarDays size={20} />}
            title="Theatre scheduling"
            description="Confirm the planned date, time, theatre, and required resources."
          />

          <WorkflowCard
            number="03"
            icon={<ShieldCheck size={20} />}
            title="Pre-operative checks"
            description="Document readiness requirements and follow hospital protocols."
          />
        </section>

        {/* Safety notice */}
        <section className="rounded-2xl border border-amber-200 bg-amber-50/80 p-4 sm:p-5">
          <div className="flex items-start gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-100 text-amber-700">
              <ShieldCheck size={20} />
            </div>

            <div>
              <h2 className="text-sm font-bold text-amber-950">
                Pre-operative safety reminder
              </h2>
              <p className="mt-1 text-sm leading-6 text-amber-900/80">
                Verify patient identity, consent, allergies, relevant
                investigations, anaesthesia assessment, and theatre
                availability according to hospital policy. Scheduling alone
                does not indicate that a patient is cleared for surgery.
              </p>
            </div>
          </div>
        </section>

        {/* Existing surgery form */}
        <section className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm">
          <div className="flex items-center gap-3 border-b border-slate-100 px-5 py-5 sm:px-6">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-teal-50 text-[#116B70]">
              <CalendarDays size={20} />
            </div>

            <div>
              <h2 className="text-base font-bold text-slate-900">
                Surgery Details
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                Complete the procedure, scheduling, and clinical information.
              </p>
            </div>
          </div>

          <div className="p-4 sm:p-6 lg:p-7">
            <SurgeryForm />
          </div>
        </section>

        {/* Footer note */}
        <div className="flex items-start gap-2 px-1 text-xs leading-5 text-slate-400">
          <ShieldCheck size={15} className="mt-0.5 shrink-0 text-teal-700" />
          <p>
            Follow your hospital&apos;s surgical safety checklist and ensure
            all required clinical approvals are completed before the procedure.
          </p>
        </div>
      </div>
    </AppShell>
  );
}

function WorkflowCard({
  number,
  icon,
  title,
  description,
}: {
  number: string;
  icon: React.ReactNode;
  title: string;
  description: string;
}) {
  return (
    <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md">
      <div className="flex items-center justify-between">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-teal-50 text-[#116B70]">
          {icon}
        </div>

        <span className="text-xs font-bold tracking-widest text-slate-300">
          {number}
        </span>
      </div>

      <h3 className="mt-4 text-sm font-bold text-slate-900">{title}</h3>

      <p className="mt-2 text-sm leading-6 text-slate-500">{description}</p>
    </div>
  );
}