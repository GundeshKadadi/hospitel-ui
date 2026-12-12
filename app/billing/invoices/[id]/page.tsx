
"use client";

import AppShell from "@/components/layout/app-shell";
import {
  ArrowLeft,
  ArrowUpRight,
  CheckCircle2,
  Clock3,
  CreditCard,
  FileText,
  IndianRupee,
  ShieldCheck,
  UserRound,
  WalletCards,
} from "lucide-react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";

const charges = [
  {
    description: "Room Charges",
    category: "Room & Accommodation",
    quantity: 3,
    rate: 15000,
  },
  {
    description: "Doctor Consultation",
    category: "Professional",
    quantity: 2,
    rate: 5000,
  },
  {
    description: "Laboratory Investigation",
    category: "Laboratory",
    quantity: 1,
    rate: 15000,
  },
  {
    description: "Pharmacy",
    category: "Medicines",
    quantity: 1,
    rate: 65000,
  },
];

const formatCurrency = (value: number) =>
  `₹${value.toLocaleString("en-IN")}`;

export default function InvoiceDetailPage() {
  const router = useRouter();

  const total = charges.reduce(
    (sum, item) => sum + item.quantity * item.rate,
    0,
  );

  const paid = 100000;
  const balance = total - paid;
  const paidPercentage =
    total > 0 ? Math.min((paid / total) * 100, 100) : 0;

  return (
    <AppShell>
      <div className="mx-auto space-y-6">
        {/* Navigation and actions */}
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
          <button
            onClick={() => router.push("/billing")}
            className="group inline-flex items-center gap-2 self-start text-sm font-semibold text-slate-500 transition hover:text-teal-700"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-white transition group-hover:border-teal-200 group-hover:bg-teal-50">
              <ArrowLeft size={17} />
            </span>
            Back to Billing
          </button>

          <Button
            onClick={() => router.push("/billing/payments/new")}
            className="h-10 gap-2 bg-[#116B70] px-4 text-sm font-semibold text-white shadow-sm hover:bg-[#0D575B]"
          >
            <CreditCard size={17} />
            Record Payment
            <ArrowUpRight size={15} />
          </Button>
        </div>

        {/* Invoice hero */}
        <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#10243B] via-[#153952] to-[#116B70] p-6 text-white shadow-lg sm:p-8">
          <div className="pointer-events-none absolute -right-12 -top-16 h-64 w-64 rounded-full border border-white/10" />
          <div className="pointer-events-none absolute right-12 top-8 h-36 w-36 rounded-full border border-white/10" />
          <div className="pointer-events-none absolute bottom-[-80px] right-48 h-44 w-44 rounded-full bg-teal-300/10 blur-2xl" />

          <div className="relative flex flex-col justify-between gap-6 sm:flex-row sm:items-start">
            <div>
              <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-semibold text-teal-100">
                <FileText size={14} />
                BILLING / INVOICE DETAILS
              </div>

              <p className="text-sm font-medium text-slate-300">
                Invoice number
              </p>

              <h1 className="mt-1 text-3xl font-bold tracking-tight sm:text-4xl">
                INV-2026-00121
              </h1>

              <div className="mt-4 flex flex-wrap items-center gap-3 text-sm text-slate-200">
                <span className="flex items-center gap-1.5">
                  <Clock3 size={15} />
                  Issued 08 Oct 2026
                </span>
                <span className="hidden h-1 w-1 rounded-full bg-slate-400 sm:block" />
                <span>Inpatient · Cardiology</span>
              </div>
            </div>

            <div className="flex flex-col items-start gap-3 sm:items-end">
              <span className="inline-flex items-center gap-2 rounded-full border border-amber-300/30 bg-amber-300/15 px-3.5 py-2 text-sm font-semibold text-amber-100">
                <Clock3 size={16} />
                Partially Paid
              </span>

              <p className="text-sm text-slate-300">
                Outstanding balance
              </p>

              <p className="text-3xl font-bold tracking-tight">
                {formatCurrency(balance)}
              </p>
            </div>
          </div>

          <div className="relative mt-7 border-t border-white/15 pt-5">
            <div className="mb-2 flex items-center justify-between text-xs text-slate-200">
              <span>Payment progress</span>
              <span>{Math.round(paidPercentage)}% paid</span>
            </div>

            <div className="h-2.5 overflow-hidden rounded-full bg-white/15">
              <div
                className="h-full rounded-full bg-teal-300 transition-all"
                style={{ width: `${paidPercentage}%` }}
              />
            </div>

            <div className="mt-3 flex flex-wrap justify-between gap-2 text-xs text-slate-300">
              <span>Paid: {formatCurrency(paid)}</span>
              <span>Total: {formatCurrency(total)}</span>
            </div>
          </div>
        </section>

        {/* Patient and encounter information */}
        <section className="grid gap-4 md:grid-cols-2">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-teal-50 text-teal-700">
                <UserRound size={21} />
              </div>
              <div>
                <h2 className="font-bold text-slate-900">
                  Patient information
                </h2>
                <p className="text-xs text-slate-500">
                  Registered patient details
                </p>
              </div>
            </div>

            <div className="mt-5 border-t border-slate-100 pt-4">
              <p className="text-lg font-bold text-slate-900">
                Rajesh Kumar
              </p>
              <p className="mt-1 text-sm text-slate-500">
                Patient ID: HOSP-2026-000124
              </p>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
                <ShieldCheck size={21} />
              </div>
              <div>
                <h2 className="font-bold text-slate-900">
                  Encounter information
                </h2>
                <p className="text-xs text-slate-500">
                  Linked hospital visit
                </p>
              </div>
            </div>

            <div className="mt-5 grid grid-cols-2 gap-4 border-t border-slate-100 pt-4">
              <div>
                <p className="text-xs text-slate-500">Encounter type</p>
                <p className="mt-1 font-semibold text-slate-900">IPD</p>
              </div>
              <div>
                <p className="text-xs text-slate-500">Department</p>
                <p className="mt-1 font-semibold text-slate-900">
                  Cardiology
                </p>
              </div>
              <div className="col-span-2">
                <p className="text-xs text-slate-500">Ward / Bed</p>
                <p className="mt-1 font-semibold text-slate-900">
                  Cardiology Ward · C-201
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Charge details */}
        <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="flex flex-col justify-between gap-3 border-b border-slate-100 bg-slate-50/80 px-5 py-5 sm:flex-row sm:items-center sm:px-6">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-teal-50 text-teal-700">
                <FileText size={20} />
              </div>
              <div>
                <h2 className="font-bold text-slate-900">
                  Itemized charges
                </h2>
                <p className="mt-1 text-xs text-slate-500">
                  {charges.length} charge categories
                </p>
              </div>
            </div>

            <span className="self-start rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-600 sm:self-auto">
              {formatCurrency(total)} total
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[680px]">
              <thead>
                <tr className="border-b border-slate-100 bg-white">
                  <th className="px-6 py-4 text-left text-xs font-bold uppercase tracking-wider text-slate-500">
                    Description
                  </th>
                  <th className="px-4 py-4 text-left text-xs font-bold uppercase tracking-wider text-slate-500">
                    Category
                  </th>
                  <th className="px-4 py-4 text-right text-xs font-bold uppercase tracking-wider text-slate-500">
                    Qty
                  </th>
                  <th className="px-4 py-4 text-right text-xs font-bold uppercase tracking-wider text-slate-500">
                    Rate
                  </th>
                  <th className="px-6 py-4 text-right text-xs font-bold uppercase tracking-wider text-slate-500">
                    Amount
                  </th>
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-100">
                {charges.map((charge, index) => (
                  <tr
                    key={charge.description}
                    className="transition hover:bg-slate-50/80"
                  >
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-xs font-bold text-slate-500">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                        <span className="text-sm font-semibold text-slate-800">
                          {charge.description}
                        </span>
                      </div>
                    </td>

                    <td className="px-4 py-4">
                      <span className="inline-flex rounded-full bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-600">
                        {charge.category}
                      </span>
                    </td>

                    <td className="px-4 py-4 text-right text-sm text-slate-600">
                      {charge.quantity}
                    </td>

                    <td className="px-4 py-4 text-right text-sm text-slate-600">
                      {formatCurrency(charge.rate)}
                    </td>

                    <td className="px-6 py-4 text-right text-sm font-bold text-slate-900">
                      {formatCurrency(charge.quantity * charge.rate)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="border-t border-slate-100 bg-slate-50/60 px-6 py-4">
            <div className="flex items-center justify-between">
              <span className="text-sm font-semibold text-slate-600">
                Total charges
              </span>
              <span className="text-lg font-bold text-slate-900">
                {formatCurrency(total)}
              </span>
            </div>
          </div>
        </section>

        {/* Payment summary */}
        <section className="grid gap-5 lg:grid-cols-[1fr_0.9fr]">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
                <WalletCards size={20} />
              </div>
              <div>
                <h2 className="font-bold text-slate-900">
                  Payment summary
                </h2>
                <p className="text-xs text-slate-500">
                  Invoice settlement overview
                </p>
              </div>
            </div>

            <div className="mt-5 space-y-4">
              <Summary label="Invoice total" value={total} />
              <Summary label="Amount paid" value={paid} />

              <div className="border-t border-slate-100 pt-4">
                <div className="flex items-center justify-between gap-4">
                  <span className="font-bold text-slate-900">
                    Outstanding balance
                  </span>
                  <span className="text-xl font-bold text-rose-600">
                    {formatCurrency(balance)}
                  </span>
                </div>
                <p className="mt-2 text-xs leading-5 text-slate-500">
                  Remaining amount due against this invoice.
                </p>
              </div>
            </div>

            <Button
              onClick={() => router.push("/billing/payments/new")}
              className="mt-6 h-11 w-full gap-2 bg-[#116B70] font-semibold text-white hover:bg-[#0D575B]"
            >
              <CreditCard size={17} />
              Record Payment
            </Button>
          </div>

          <div className="space-y-4">
            {balance > 0 && (
              <div className="rounded-2xl border border-amber-200 bg-amber-50 p-5 sm:p-6">
                <div className="flex items-start gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-100 text-amber-700">
                    <IndianRupee size={20} />
                  </div>

                  <div>
                    <h3 className="font-bold text-amber-950">
                      Payment pending
                    </h3>
                    <p className="mt-1 text-sm leading-6 text-amber-900/80">
                      {formatCurrency(balance)} remains outstanding on this
                      invoice. Verify the latest payment status before
                      collecting or reconciling the balance.
                    </p>
                  </div>
                </div>
              </div>
            )}

            <div className="rounded-2xl border border-teal-200 bg-teal-50/70 p-5 sm:p-6">
              <div className="flex items-start gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-teal-100 text-teal-700">
                  <CheckCircle2 size={20} />
                </div>

                <div>
                  <h3 className="font-bold text-teal-950">
                    Discharge Intelligence
                  </h3>
                  <p className="mt-1 text-sm leading-6 text-teal-900/80">
                    Final billing clearance is one of the signals used to
                    identify potential discharge delays. This invoice&apos;s
                    outstanding amount should be reconciled before billing
                    clearance is confirmed.
                  </p>
                  <button
                    onClick={() => router.push("/discharge")}
                    className="mt-3 inline-flex items-center gap-1.5 text-sm font-bold text-teal-800 transition hover:text-teal-950"
                  >
                    View discharge workflow
                    <ArrowUpRight size={15} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        <div className="flex flex-col justify-between gap-3 border-t border-slate-200 pt-5 sm:flex-row sm:items-center">
          <p className="text-xs leading-5 text-slate-400">
            Hospital OS · Billing & Financial Operations
          </p>

          <Button
            variant="outline"
            onClick={() => router.push("/billing")}
            className="h-10 gap-2 border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
          >
            <ArrowLeft size={16} />
            Return to Billing
          </Button>
        </div>
      </div>
    </AppShell>
  );
}

function Summary({
  label,
  value,
}: {
  label: string;
  value: number;
}) {
  return (
    <div className="flex items-center justify-between gap-4">
      <span className="text-sm text-slate-500">{label}</span>
      <span className="text-sm font-semibold tabular-nums text-slate-900">
        {formatCurrency(value)}
      </span>
    </div>
  );
}