
"use client";

import {
  ArrowLeft,
  ArrowRight,
  ClipboardCheck,
  FileText,
  IndianRupee,
  ShieldCheck,
  Stethoscope,
  WalletCards,
} from "lucide-react";
import { useRouter } from "next/navigation";

import AppShell from "@/components/layout/app-shell";
import InvoiceForm from "@/components/billing/invoice-form";
import { Button } from "@/components/ui/button";

const workflow = [
  {
    step: "01",
    title: "Patient details",
    description: "Identify the patient and encounter.",
    icon: Stethoscope,
  },
  {
    step: "02",
    title: "Hospital charges",
    description: "Add and verify applicable charges.",
    icon: IndianRupee,
  },
  {
    step: "03",
    title: "Invoice review",
    description: "Confirm the total before issuing.",
    icon: ClipboardCheck,
  },
];

export default function NewInvoicePage() {
  const router = useRouter();

  return (
    <AppShell>
      <div className="mx-auto space-y-6">
        {/* Back navigation */}
        <button
          onClick={() => router.push("/billing")}
          className="group inline-flex items-center gap-2 text-sm font-semibold text-slate-500 transition hover:text-teal-700"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 bg-white transition group-hover:border-teal-200 group-hover:bg-teal-50">
            <ArrowLeft size={16} />
          </span>
          Back to Billing
        </button>

        {/* Hero */}
        <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#10243B] via-[#153952] to-[#116B70] p-6 text-white shadow-lg sm:p-8">
          <div className="pointer-events-none absolute -right-12 -top-16 h-64 w-64 rounded-full border border-white/10" />
          <div className="pointer-events-none absolute right-12 top-8 h-36 w-36 rounded-full border border-white/10" />
          <div className="pointer-events-none absolute bottom-[-80px] right-48 h-44 w-44 rounded-full bg-teal-300/10 blur-2xl" />

          <div className="relative flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
            <div className="max-w-2xl">
              <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-semibold text-teal-100">
                <FileText size={14} />
                BILLING / INVOICE MANAGEMENT
              </div>

              <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
                Create Invoice
              </h1>

              <p className="mt-3 max-w-xl text-sm leading-6 text-slate-200 sm:text-base">
                Generate an itemized patient bill from hospital services,
                review the charges, and prepare an accurate invoice for
                payment or discharge clearance.
              </p>
            </div>

            <div className="flex h-20 w-20 shrink-0 items-center justify-center self-start rounded-2xl border border-white/15 bg-white/10 shadow-inner sm:self-center">
              <FileText size={38} strokeWidth={1.5} />
            </div>
          </div>

          <div className="relative mt-7 grid gap-3 border-t border-white/15 pt-5 sm:grid-cols-3">
            <div className="flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/10 text-teal-200">
                <Stethoscope size={18} />
              </span>
              <div>
                <p className="text-sm font-semibold">Patient-linked</p>
                <p className="text-xs text-slate-300">
                  Verify patient details
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/10 text-teal-200">
                <IndianRupee size={18} />
              </span>
              <div>
                <p className="text-sm font-semibold">Itemized charges</p>
                <p className="text-xs text-slate-300">
                  Review bill components
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/10 text-teal-200">
                <ShieldCheck size={18} />
              </span>
              <div>
                <p className="text-sm font-semibold">Pre-issue review</p>
                <p className="text-xs text-slate-300">
                  Confirm before issuing
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Invoice workflow */}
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
                    className="absolute right-5 bottom-5 hidden text-slate-300 md:block"
                  />
                )}
              </div>
            );
          })}
        </section>

        {/* Invoice form */}
        <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="flex flex-col gap-3 border-b border-slate-100 bg-slate-50/80 px-5 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-7">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-teal-50 text-teal-700">
                <ClipboardCheck size={20} />
              </div>

              <div>
                <h2 className="font-bold text-slate-900">
                  Invoice information
                </h2>
                <p className="mt-1 text-xs text-slate-500">
                  Enter patient and billing details below.
                </p>
              </div>
            </div>

            <div className="inline-flex items-center gap-2 self-start rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-500 sm:self-auto">
              <ShieldCheck size={14} className="text-teal-700" />
              Verify charges before issuing
            </div>
          </div>

          <div className="p-5 sm:p-7">
            <InvoiceForm />
          </div>
        </section>

        {/* Billing reminder */}
        <div className="flex items-start gap-3 rounded-2xl border border-amber-200 bg-amber-50/70 p-4">
          <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-amber-100 text-amber-700">
            <WalletCards size={18} />
          </div>

          <div>
            <p className="text-sm font-semibold text-amber-950">
              Billing accuracy reminder
            </p>
            <p className="mt-1 text-sm leading-6 text-amber-900/80">
              Confirm the patient&apos;s identity, encounter type, itemized
              charges, applicable adjustments, and final amount before
              issuing the invoice. For inpatient discharge, coordinate
              outstanding charges with the relevant clinical team.
            </p>
          </div>
        </div>

        {/* Footer */}
        <div className="flex flex-col justify-between gap-3 border-t border-slate-200 pt-5 sm:flex-row sm:items-center">
          <p className="text-xs leading-5 text-slate-400">
            Hospital OS · Billing & Financial Operations
          </p>

          <Button
            variant="outline"
            onClick={() => router.push("/billing")}
            className="h-10 gap-2 border-slate-200 bg-white px-4 text-slate-700 hover:bg-slate-50"
          >
            <ArrowLeft size={16} />
            Return to Billing
          </Button>
        </div>
      </div>
    </AppShell>
  );
}