"use client";

import {
  ArrowLeft,
  ClipboardList,
  FileCheck2,
  ScanLine,
  ShieldCheck,
  UserRound,
} from "lucide-react";
import { useRouter } from "next/navigation";

import AppShell from "@/components/layout/app-shell";
import RadiologyOrderForm from "@/components/radiology/radiology-order-form";
import { Button } from "@/components/ui/button";

export default function NewRadiologyOrderPage() {
  const router = useRouter();

  return (
    <AppShell>
      <div className="space-y-6">
        {/* Navigation */}
        <Button
          onClick={() => router.push("/radiology")}
          variant="ghost"
          className="h-9 gap-2 px-0 text-sm font-medium text-slate-500 hover:bg-transparent hover:text-[#116B70]"
        >
          <ArrowLeft size={17} />
          Back to Radiology
        </Button>

        {/* Hero */}
        <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#10243B] via-[#15364B] to-[#116B70] p-6 text-white shadow-lg sm:p-8">
          <div className="pointer-events-none absolute -right-12 -top-16 h-60 w-60 rounded-full border border-white/10" />
          <div className="pointer-events-none absolute right-10 top-6 h-36 w-36 rounded-full border border-white/10" />

          <div className="relative flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-start gap-4">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-white/15 bg-white/10 text-teal-100">
                <ScanLine size={27} />
              </div>

              <div>
                <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-xs font-medium text-teal-50">
                  <ClipboardList size={14} />
                  Radiology · Imaging workflow
                </div>

                <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
                  New Radiology Order
                </h1>

                <p className="mt-2 max-w-xl text-sm leading-6 text-slate-200">
                  Create an imaging request, select the required study, and
                  record the clinical details for the radiology team.
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3 rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur-sm">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/10 text-teal-100">
                <FileCheck2 size={22} />
              </div>
              <div>
                <p className="text-sm font-semibold text-white">
                  Imaging request
                </p>
                <p className="mt-1 text-xs text-slate-300">
                  New order registration
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Workflow guidance */}
        <section className="grid gap-4 sm:grid-cols-3">
          <WorkflowCard
            number="01"
            icon={<UserRound size={19} />}
            title="Patient details"
            description="Identify the correct patient and verify the hospital record."
          />

          <WorkflowCard
            number="02"
            icon={<ScanLine size={19} />}
            title="Imaging request"
            description="Select the study and document the clinical indication."
          />

          <WorkflowCard
            number="03"
            icon={<FileCheck2 size={19} />}
            title="Review and submit"
            description="Check the request details before confirming the order."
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
                Before creating the order
              </h2>
              <p className="mt-1 text-sm leading-6 text-amber-900/80">
                Verify patient identity, the clinical indication, the requested
                imaging study, and any relevant safety requirements according
                to hospital protocol.
              </p>
            </div>
          </div>
        </section>

        {/* Existing form */}
        <section className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm">
          <div className="flex items-center gap-3 border-b border-slate-100 px-5 py-5 sm:px-6">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-teal-50 text-[#116B70]">
              <ClipboardList size={20} />
            </div>

            <div>
              <h2 className="text-base font-bold text-slate-900">
                Radiology Order Details
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                Enter the patient, examination, and clinical information.
              </p>
            </div>
          </div>

          <div className="p-4 sm:p-6 lg:p-7">
            <RadiologyOrderForm />
          </div>
        </section>

        {/* Footer */}
        <div className="flex items-start gap-2 px-1 text-xs leading-5 text-slate-400">
          <ShieldCheck size={15} className="mt-0.5 shrink-0 text-teal-700" />
          <p>
            Follow hospital imaging protocols and confirm the request is
            clinically appropriate before submission.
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