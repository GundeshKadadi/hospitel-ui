
"use client";

import {
  ArrowRight,
  ArrowUpRight,
  AlertTriangle,
  Clock3,
  CreditCard,
  FileText,
  IndianRupee,
  Plus,
  WalletCards,
} from "lucide-react";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

import AppShell from "@/components/layout/app-shell";
import BillingStatCard from "@/components/billing/billing-stat-card";
import InvoiceTable, {
  Invoice,
} from "@/components/billing/invoice-table";
import { Button } from "@/components/ui/button";
import { listModuleRecords, type ModuleRecord } from "@/lib/module-records";

type BillingData = Record<string, unknown>;

function getBillingText(data: BillingData, key: string, fallback: string): string {
  return typeof data[key] === "string" ? data[key] as string : fallback;
}

function getBillingAmount(data: BillingData, key: string): number {
  const value = Number(data[key] ?? 0);
  return Number.isFinite(value) ? value : 0;
}

function mapInvoice(record: ModuleRecord<BillingData>): Invoice {
  const data = record.data;
  const totalAmount = getBillingAmount(data, "totalAmount") || getBillingAmount(data, "total");
  const paidAmount = getBillingAmount(data, "paidAmount") || getBillingAmount(data, "paid");
  const rawStatus = record.status.toUpperCase();
  const validStatuses: Invoice["status"][] = [
    "DRAFT", "ISSUED", "PARTIALLY_PAID", "PAID", "OVERDUE", "CANCELLED",
  ];
  const status = validStatuses.includes(rawStatus as Invoice["status"])
    ? rawStatus as Invoice["status"]
    : paidAmount >= totalAmount && totalAmount > 0
      ? "PAID"
      : paidAmount > 0
        ? "PARTIALLY_PAID"
        : "ISSUED";
  const rawType = getBillingText(data, "encounterType", "IPD").toUpperCase();

  return {
    id: record.id,
    invoiceNumber: getBillingText(data, "invoiceNumber", record.title),
    patientId: getBillingText(data, "patientId", "Not linked"),
    patientName: getBillingText(data, "patientName", "Patient not specified"),
    encounterType: ["OPD", "IPD", "EMERGENCY"].includes(rawType)
      ? rawType as Invoice["encounterType"]
      : "IPD",
    invoiceDate: new Date(record.createdAt).toLocaleDateString("en-IN", {
      day: "2-digit", month: "short", year: "numeric",
    }),
    totalAmount,
    paidAmount,
    balanceAmount: Math.max(0, getBillingAmount(data, "balanceAmount") || totalAmount - paidAmount),
    status,
  };
}

function formatRupees(amount: number): string {
  return `₹${amount.toLocaleString("en-IN")}`;
}

function SectionHeading({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <div>
      <p className="text-xs font-bold uppercase tracking-[0.16em] text-teal-700">
        {eyebrow}
      </p>
      <h2 className="mt-1 text-lg font-bold tracking-tight text-slate-900">
        {title}
      </h2>
      <p className="mt-1 text-sm text-slate-500">{description}</p>
    </div>
  );
}

export default function BillingPage() {
  const router = useRouter();
  const [invoices, setInvoices] = useState<Invoice[]>([]);

  useEffect(() => {
    let isCurrent = true;
    void listModuleRecords<BillingData>("billing")
      .then((records) => {
        if (isCurrent) setInvoices(records.map(mapInvoice));
      })
      .catch((error: unknown) => {
        console.error("Loading billing records failed:", error);
      });
    return () => {
      isCurrent = false;
    };
  }, []);

  const totalAmount = invoices.reduce((sum, invoice) => sum + invoice.totalAmount, 0);
  const collectedAmount = invoices.reduce((sum, invoice) => sum + invoice.paidAmount, 0);
  const outstandingAmount = invoices.reduce((sum, invoice) => sum + invoice.balanceAmount, 0);
  const collectedPercent = totalAmount ? Math.round((collectedAmount / totalAmount) * 100) : 0;
  const collectionBreakdown = [
    {
      label: "Collected",
      amount: formatRupees(collectedAmount),
      percent: collectedPercent,
      color: "bg-teal-600",
    },
    {
      label: "Outstanding",
      amount: formatRupees(outstandingAmount),
      percent: Math.max(0, 100 - collectedPercent),
      color: "bg-amber-400",
    },
  ];

  return (
    <AppShell>
      <div className="space-y-6">
        {/* Page heading */}
        <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#10243B] via-[#153952] to-[#116B70] p-6 text-white shadow-lg sm:p-8">
          <div className="pointer-events-none absolute -right-12 -top-20 h-64 w-64 rounded-full border border-white/10" />
          <div className="pointer-events-none absolute -right-2 -top-10 h-44 w-44 rounded-full border border-white/10" />
          <div className="pointer-events-none absolute bottom-[-90px] right-44 h-48 w-48 rounded-full bg-teal-300/10 blur-2xl" />

          <div className="relative flex flex-col justify-between gap-6 xl:flex-row xl:items-center">
            <div className="max-w-2xl">
              <div className="mb-4 flex items-center gap-2">
                <span className="rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-semibold text-teal-100">
                  OPERATIONS / FINANCE
                </span>
                <span className="flex items-center gap-1.5 text-xs text-slate-200">
                  <span className="h-2 w-2 rounded-full bg-emerald-400" />
                  Billing overview
                </span>
              </div>

              <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
                Billing & Revenue
              </h1>

              <p className="mt-3 max-w-xl text-sm leading-6 text-slate-200 sm:text-base">
                Track hospital revenue, manage patient invoices, record
                payments, and identify billing delays before they affect
                patient discharge.
              </p>
            </div>

            <div className="relative flex flex-col gap-3 sm:flex-row xl:flex-col 2xl:flex-row">
              <Button
                onClick={() => router.push("/billing/payments/new")}
                variant="outline"
                className="h-11 gap-2 border-white/25 bg-white/10 px-4 text-white hover:bg-white/20 hover:text-white"
              >
                <CreditCard size={17} />
                Record Payment
              </Button>

              <Button
                onClick={() => router.push("/billing/invoices/new")}
                className="h-11 gap-2 bg-white px-4 font-semibold text-[#10243B] hover:bg-teal-50"
              >
                <Plus size={18} />
                Create Invoice
              </Button>
            </div>
          </div>
        </section>

        {/* Financial metrics */}
        <section>
          <div className="mb-4 flex items-center justify-between">
            <SectionHeading
              eyebrow="Financial snapshot"
              title="Today's performance"
              description="A quick overview of billing and collections."
            />
            <span className="hidden rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-500 sm:inline-flex">
              <Clock3 size={14} className="mr-2" />
              {invoices.length} stored invoices
            </span>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <BillingStatCard
              title="Total Collected"
              value={formatRupees(collectedAmount)}
              description="Recorded invoice payments"
              icon={IndianRupee}
            />

            <BillingStatCard
              title="Outstanding Collection"
              value={formatRupees(outstandingAmount)}
              description="Unpaid invoice balance"
              icon={WalletCards}
            />

            <BillingStatCard
              title="Invoices"
              value={String(invoices.length)}
              description="Stored billing records"
              icon={FileText}
            />

            <BillingStatCard
              title="Paid Invoices"
              value={String(invoices.filter((invoice) => invoice.status === "PAID").length)}
              description="Fully settled invoices"
              icon={CreditCard}
            />
          </div>
        </section>

        {/* Discharge bottleneck */}
        <section className="overflow-hidden rounded-2xl border border-amber-200 bg-white shadow-sm">
          <div className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-amber-100 text-amber-700">
                <AlertTriangle size={23} />
              </div>

              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <h2 className="font-bold text-slate-900">
                    Discharge billing bottleneck
                  </h2>
                  <span className="rounded-full bg-amber-100 px-2.5 py-1 text-xs font-bold text-amber-800">
                    {invoices.filter((invoice) => invoice.balanceAmount > 0).length} cases waiting
                  </span>
                </div>

                <p className="mt-1.5 max-w-2xl text-sm leading-6 text-slate-600">
                  Four inpatient cases are awaiting final billing clearance.
                  Delays in final bills may hold up discharge and prevent
                  beds from becoming available for incoming patients.
                </p>

                <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-xs font-medium text-slate-500">
                  <span className="flex items-center gap-1.5">
                    <Clock3 size={14} className="text-amber-600" />
                    Review pending bills
                  </span>
                  <span className="flex items-center gap-1.5">
                    <ArrowRight size={14} className="text-teal-700" />
                    Coordinate with discharge team
                  </span>
                </div>
              </div>
            </div>

            <Button
              variant="outline"
              onClick={() => router.push("/discharge")}
              className="h-10 shrink-0 gap-2 border-amber-300 text-amber-900 hover:bg-amber-50"
            >
              View Discharges
              <ArrowUpRight size={16} />
            </Button>
          </div>
        </section>

        {/* Collection overview */}
        <section className="grid gap-5 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
            <SectionHeading
              eyebrow="Collections"
              title="Revenue collection overview"
              description="Collection mix calculated from stored invoice amounts."
            />

            <div className="mt-6 flex items-end justify-between gap-4">
              <div>
                <p className="text-sm text-slate-500">Total tracked</p>
                <p className="mt-1 text-3xl font-bold tracking-tight text-slate-900">
                  {formatRupees(totalAmount)}
                </p>
              </div>
              <div className="rounded-xl bg-teal-50 p-3 text-teal-700">
                <IndianRupee size={23} />
              </div>
            </div>

            <div className="mt-5 flex h-3 overflow-hidden rounded-full bg-slate-100">
              <div className="h-full rounded-l-full bg-teal-600" style={{ width: `${collectedPercent}%` }} />
              <div className="h-full rounded-r-full bg-amber-400" style={{ width: `${100 - collectedPercent}%` }} />
            </div>

            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              {collectionBreakdown.map((item) => (
                <div
                  key={item.label}
                  className="rounded-xl border border-slate-100 bg-slate-50/80 p-4"
                >
                  <div className="flex items-center gap-2">
                    <span
                      className={`h-2.5 w-2.5 rounded-full ${item.color}`}
                    />
                    <p className="text-sm font-medium text-slate-600">
                      {item.label}
                    </p>
                  </div>
                  <p className="mt-2 text-xl font-bold text-slate-900">
                    {item.amount}
                  </p>
                  <p className="mt-1 text-xs text-slate-500">
                    {item.percent}% of tracked total
                  </p>
                </div>
              ))}
            </div>

            <p className="mt-4 text-xs leading-5 text-slate-400">
              Values reflect billing records currently stored in the system.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
            <SectionHeading
              eyebrow="Quick actions"
              title="Billing workspace"
              description="Jump directly to common billing tasks."
            />

            <div className="mt-5 space-y-3">
              <button
                onClick={() => router.push("/billing/invoices/new")}
                className="group flex w-full items-center gap-4 rounded-xl border border-slate-200 p-4 text-left transition hover:border-teal-200 hover:bg-teal-50/50"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-teal-50 text-teal-700 transition group-hover:bg-teal-100">
                  <FileText size={20} />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-sm font-bold text-slate-900">
                    Create patient invoice
                  </span>
                  <span className="mt-1 block text-xs text-slate-500">
                    Generate a bill for OPD or IPD services
                  </span>
                </span>
                <ArrowRight
                  size={17}
                  className="shrink-0 text-slate-400 transition group-hover:translate-x-1 group-hover:text-teal-700"
                />
              </button>

              <button
                onClick={() => router.push("/billing/payments/new")}
                className="group flex w-full items-center gap-4 rounded-xl border border-slate-200 p-4 text-left transition hover:border-teal-200 hover:bg-teal-50/50"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-700 transition group-hover:bg-blue-100">
                  <CreditCard size={20} />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-sm font-bold text-slate-900">
                    Record patient payment
                  </span>
                  <span className="mt-1 block text-xs text-slate-500">
                    Record a payment against an outstanding invoice
                  </span>
                </span>
                <ArrowRight
                  size={17}
                  className="shrink-0 text-slate-400 transition group-hover:translate-x-1 group-hover:text-teal-700"
                />
              </button>

              <button
                onClick={() => router.push("/discharge")}
                className="group flex w-full items-center gap-4 rounded-xl border border-slate-200 p-4 text-left transition hover:border-amber-200 hover:bg-amber-50/50"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-amber-50 text-amber-700 transition group-hover:bg-amber-100">
                  <WalletCards size={20} />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-sm font-bold text-slate-900">
                    Review discharge cases
                  </span>
                  <span className="mt-1 block text-xs text-slate-500">
                    Check discharge workflow and pending clearance
                  </span>
                </span>
                <ArrowRight
                  size={17}
                  className="shrink-0 text-slate-400 transition group-hover:translate-x-1 group-hover:text-amber-700"
                />
              </button>
            </div>
          </div>
        </section>

        {/* Invoice directory */}
        <section className="space-y-4">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeading
              eyebrow="Invoice management"
              title="Recent invoices"
              description="Review invoice status, paid amounts, and remaining balances."
            />

            <div className="flex items-center gap-2 self-start rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-500 sm:self-auto">
              <FileText size={15} />
              {invoices.length} stored records
            </div>
          </div>

          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
            <InvoiceTable invoices={invoices} />
          </div>
        </section>

        {/* Collection reminder */}
        <div className="flex items-start gap-3 rounded-2xl border border-slate-200 bg-slate-50 p-4">
          <div className="mt-0.5 rounded-lg bg-white p-2 text-slate-500 shadow-sm">
            <WalletCards size={18} />
          </div>
          <div>
            <p className="text-sm font-semibold text-slate-800">
              Collection follow-up
            </p>
            <p className="mt-1 text-sm leading-6 text-slate-500">
              Prioritize invoices with outstanding balances and coordinate
              final bill clearance with the clinical and discharge teams.
              Confirm payment status before marking an invoice as settled.
            </p>
          </div>
        </div>
      </div>
    </AppShell>
  );
}