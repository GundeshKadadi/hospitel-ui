
"use client";

import AppShell from "@/components/layout/app-shell";
import ClaimForm from "@/components/insurance/claim-form";
import { Button } from "@/components/ui/button";
import {
  ArrowLeft,
  ArrowRight,
  ClipboardCheck,
  FileCheck2,
  ShieldCheck,
  UserRound,
  WalletCards,
} from "lucide-react";
import { useRouter } from "next/navigation";

const workflow = [
  {
    step: "01",
    title: "Patient & policy",
    description: "Confirm patient identity and insurance details.",
    icon: UserRound,
  },
  {
    step: "02",
    title: "Claim information",
    description: "Enter admission and claim amount details.",
    icon: WalletCards,
  },
  {
    step: "03",
    title: "Review & submit",
    description: "Verify the information before submission.",
    icon: ClipboardCheck,
  },
];

export default function NewInsuranceClaimPage() {
  const router = useRouter();

  return (
    <AppShell>
      <div className="mx-auto space-y-6">
        {/* Back navigation */}
        <button
          onClick={() => router.push("/insurance")}
          className="group inline-flex items-center gap-2 text-sm font-semibold text-slate-500 transition hover:text-teal-700"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 bg-white transition group-hover:border-teal-200 group-hover:bg-teal-50">
            <ArrowLeft size={16} />
          </span>
          Back to Insurance
        </button>

        {/* Hero */}
        <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#10243B] via-[#153952] to-[#116B70] p-6 text-white shadow-lg sm:p-8">
          <div className="pointer-events-none absolute -right-12 -top-16 h-64 w-64 rounded-full border border-white/10" />
          <div className="pointer-events-none absolute right-12 top-8 h-36 w-36 rounded-full border border-white/10" />
          <div className="pointer-events-none absolute bottom-[-80px] right-48 h-44 w-44 rounded-full bg-teal-300/10 blur-2xl" />

          <div className="relative flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
            <div className="max-w-2xl">
              <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-semibold text-teal-100">
                <ShieldCheck size={14} />
                INSURANCE / TPA MANAGEMENT
              </div>

              <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
                New Insurance Claim
              </h1>

              <p className="mt-3 max-w-xl text-sm leading-6 text-slate-200 sm:text-base">
                Register an insurance or TPA claim, capture policy and
                admission details, and prepare the claim for review and
                approval.
              </p>
            </div>

            <div className="flex h-20 w-20 shrink-0 items-center justify-center self-start rounded-2xl border border-white/15 bg-white/10 shadow-inner sm:self-center">
              <FileCheck2 size={38} strokeWidth={1.5} />
            </div>
          </div>

          <div className="relative mt-7 grid gap-3 border-t border-white/15 pt-5 sm:grid-cols-3">
            <div className="flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/10 text-teal-200">
                <UserRound size={18} />
              </span>
              <div>
                <p className="text-sm font-semibold">Patient-linked</p>
                <p className="text-xs text-slate-300">
                  Verify identity and policy
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/10 text-teal-200">
                <WalletCards size={18} />
              </span>
              <div>
                <p className="text-sm font-semibold">Claim details</p>
                <p className="text-xs text-slate-300">
                  Capture admission and amount
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/10 text-teal-200">
                <ClipboardCheck size={18} />
              </span>
              <div>
                <p className="text-sm font-semibold">Review first</p>
                <p className="text-xs text-slate-300">
                  Check documents before submission
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Workflow cards */}
        <section className="grid gap-4 md:grid-cols-3">
          {workflow.map((item, index) => {
            const Icon = item.icon;

            return (
              <div
                key={item.step}
                className="relative rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-teal-200 hover:shadow-md"
              >
                <div className="flex items-start justify-between">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-teal-50 text-teal-700">
                    <Icon size={21} />
                  </span>

                  <span className="text-xs font-bold tracking-widest text-slate-300">
                    STEP {item.step}
                  </span>
                </div>

                <h2 className="mt-4 font-bold text-slate-900">
                  {item.title}
                </h2>

                <p className="mt-1 text-sm leading-5 text-slate-500">
                  {item.description}
                </p>

                {index < workflow.length - 1 && (
                  <ArrowRight
                    size={16}
                    className="absolute bottom-5 right-5 hidden text-slate-300 md:block"
                  />
                )}
              </div>
            );
          })}
        </section>

        {/* Claim form */}
        <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="flex flex-col gap-3 border-b border-slate-100 bg-slate-50/80 px-5 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-7">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-teal-50 text-teal-700">
                <ClipboardCheck size={20} />
              </div>

              <div>
                <h2 className="font-bold text-slate-900">
                  Claim information
                </h2>
                <p className="mt-1 text-xs text-slate-500">
                  Complete the required fields to register the claim.
                </p>
              </div>
            </div>

            <span className="inline-flex items-center gap-2 self-start rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-500 sm:self-auto">
              <ShieldCheck size={14} className="text-teal-700" />
              Verify policy and claim details
            </span>
          </div>

          <div className="p-5 sm:p-7">
            <ClaimForm />
          </div>
        </section>

        {/* Submission reminder */}
        <div className="flex items-start gap-3 rounded-2xl border border-amber-200 bg-amber-50/70 p-4">
          <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-amber-100 text-amber-700">
            <ShieldCheck size={18} />
          </div>

          <div>
            <p className="text-sm font-semibold text-amber-950">
              Claim submission checklist
            </p>
            <p className="mt-1 text-sm leading-6 text-amber-900/80">
              Confirm patient and policy information, admission dates,
              claimed amount, and supporting documentation. Record insurer
              queries and approval changes accurately so unresolved claims
              can be identified during discharge planning.
            </p>
          </div>
        </div>

        {/* Footer */}
        <div className="flex flex-col justify-between gap-3 border-t border-slate-200 pt-5 sm:flex-row sm:items-center">
          <p className="text-xs leading-5 text-slate-400">
            Hospital OS · Insurance & TPA Operations
          </p>

          <Button
            variant="outline"
            onClick={() => router.push("/insurance")}
            className="h-10 gap-2 border-slate-200 bg-white px-4 text-slate-700 hover:bg-slate-50"
          >
            <ArrowLeft size={16} />
            Return to Claims
          </Button>
        </div>
      </div>
    </AppShell>
  );
}