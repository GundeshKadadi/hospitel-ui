
"use client";

import { useMemo, useState } from "react";
import {
  ArrowDownToLine,
  CheckCircle2,
  Clock3,
  CreditCard,
  FileText,
  Search,
  Wallet,
} from "lucide-react";

type InvoiceStatus = "Paid" | "Pending" | "Overdue";

type Invoice = {
  id: string;
  description: string;
  date: string;
  dueDate: string;
  amount: number;
  status: InvoiceStatus;
};

const initialInvoices: Invoice[] = [
  {
    id: "INV-2026-1042",
    description: "Cardiology consultation",
    date: "2026-10-10",
    dueDate: "2026-10-17",
    amount: 800,
    status: "Pending",
  },
  {
    id: "INV-2026-1038",
    description: "Complete blood count",
    date: "2026-10-08",
    dueDate: "2026-10-08",
    amount: 450,
    status: "Paid",
  },
  {
    id: "INV-2026-1026",
    description: "General physician consultation",
    date: "2026-10-03",
    dueDate: "2026-10-03",
    amount: 600,
    status: "Paid",
  },
  {
    id: "INV-2026-1009",
    description: "Diagnostic imaging",
    date: "2026-09-18",
    dueDate: "2026-09-25",
    amount: 1800,
    status: "Overdue",
  },
  {
    id: "INV-2026-1002",
    description: "Pharmacy charges",
    date: "2026-09-12",
    dueDate: "2026-09-12",
    amount: 320,
    status: "Paid",
  },
];

const currency = (amount: number) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);

function formatDate(value: string) {
  return new Date(`${value}T00:00:00`).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

function downloadInvoice(invoice: Invoice) {
  const content = [
    "CITYCARE HOSPITAL",
    "PATIENT INVOICE — DEMO",
    "",
    `Invoice: ${invoice.id}`,
    `Description: ${invoice.description}`,
    `Invoice date: ${formatDate(invoice.date)}`,
    `Due date: ${formatDate(invoice.dueDate)}`,
    `Amount: ${currency(invoice.amount)}`,
    `Status: ${invoice.status}`,
    "",
    "This is a sample invoice for UI demonstration only.",
    "It is not a tax invoice or proof of payment.",
  ].join("\n");

  const blob = new Blob([content], {
    type: "text/plain;charset=utf-8",
  });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");

  anchor.href = url;
  anchor.download = `${invoice.id}.txt`;
  anchor.click();

  URL.revokeObjectURL(url);
}

export default function PatientBillingPage() {
  const [invoices] = useState<Invoice[]>(initialInvoices);
  const [statusFilter, setStatusFilter] = useState("All");
  const [search, setSearch] = useState("");

  const summary = useMemo(() => {
    const paid = invoices
      .filter((invoice) => invoice.status === "Paid")
      .reduce((total, invoice) => total + invoice.amount, 0);

    const pending = invoices
      .filter(
        (invoice) =>
          invoice.status === "Pending" || invoice.status === "Overdue"
      )
      .reduce((total, invoice) => total + invoice.amount, 0);

    const overdue = invoices
      .filter((invoice) => invoice.status === "Overdue")
      .reduce((total, invoice) => total + invoice.amount, 0);

    return { paid, pending, overdue };
  }, [invoices]);

  const filteredInvoices = invoices.filter((invoice) => {
    const matchesStatus =
      statusFilter === "All" || invoice.status === statusFilter;

    const query = search.trim().toLowerCase();
    const matchesSearch =
      !query ||
      invoice.id.toLowerCase().includes(query) ||
      invoice.description.toLowerCase().includes(query);

    return matchesStatus && matchesSearch;
  });

  return (
    <div className="mx-auto space-y-6">
      <div>
        <p className="text-sm font-semibold text-teal-700">
          PATIENT PORTAL
        </p>
        <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#10243B]">
          Billing & Payments
        </h2>
        <p className="mt-2 text-sm text-slate-500">
          Review your invoices and track your outstanding balances.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <SummaryCard
          title="Total invoices"
          value={String(invoices.length)}
          icon={FileText}
          description="Available in this demo"
        />
        <SummaryCard
          title="Paid"
          value={currency(summary.paid)}
          icon={CheckCircle2}
          description="Sample paid invoices"
        />
        <SummaryCard
          title="Outstanding"
          value={currency(summary.pending)}
          icon={Wallet}
          description="Pending and overdue"
        />
        <SummaryCard
          title="Overdue"
          value={currency(summary.overdue)}
          icon={Clock3}
          description="Requires attention"
        />
      </div>

      <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h3 className="text-lg font-bold text-[#10243B]">
              Invoice history
            </h3>
            <p className="mt-1 text-sm text-slate-500">
              Search and review your billing records.
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">
            <div className="relative">
              <Search
                size={17}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
              />
              <input
                type="search"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search invoices"
                aria-label="Search invoices"
                className="w-full rounded-xl border border-slate-200 py-2.5 pl-9 pr-3 text-sm outline-none focus:border-teal-600 sm:w-52"
              />
            </div>

            <select
              value={statusFilter}
              onChange={(event) => setStatusFilter(event.target.value)}
              aria-label="Filter by invoice status"
              className="rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-teal-600"
            >
              <option value="All">All statuses</option>
              <option value="Paid">Paid</option>
              <option value="Pending">Pending</option>
              <option value="Overdue">Overdue</option>
            </select>
          </div>
        </div>

        <div className="mt-6 overflow-x-auto">
          <table className="w-full min-w-[760px] text-left">
            <thead>
              <tr className="border-b border-slate-100 text-xs uppercase tracking-wide text-slate-500">
                <th className="px-4 py-3 font-semibold">Invoice</th>
                <th className="px-4 py-3 font-semibold">Description</th>
                <th className="px-4 py-3 font-semibold">Invoice date</th>
                <th className="px-4 py-3 font-semibold">Due date</th>
                <th className="px-4 py-3 font-semibold">Amount</th>
                <th className="px-4 py-3 font-semibold">Status</th>
                <th className="px-4 py-3 text-right font-semibold">
                  Action
                </th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">
              {filteredInvoices.map((invoice) => (
                <tr
                  key={invoice.id}
                  className="transition hover:bg-slate-50"
                >
                  <td className="px-4 py-4 text-sm font-semibold text-[#10243B]">
                    {invoice.id}
                  </td>
                  <td className="px-4 py-4 text-sm text-slate-600">
                    {invoice.description}
                  </td>
                  <td className="px-4 py-4 text-sm text-slate-600">
                    {formatDate(invoice.date)}
                  </td>
                  <td className="px-4 py-4 text-sm text-slate-600">
                    {formatDate(invoice.dueDate)}
                  </td>
                  <td className="px-4 py-4 text-sm font-semibold text-[#10243B]">
                    {currency(invoice.amount)}
                  </td>
                  <td className="px-4 py-4">
                    <StatusBadge status={invoice.status} />
                  </td>
                  <td className="px-4 py-4 text-right">
                    <button
                      type="button"
                      onClick={() => downloadInvoice(invoice)}
                      title="Download demo invoice"
                      aria-label={`Download invoice ${invoice.id}`}
                      className="inline-flex items-center gap-2 rounded-lg border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-700 hover:border-teal-300 hover:bg-teal-50 hover:text-teal-800"
                    >
                      <ArrowDownToLine size={15} />
                      Download
                    </button>
                  </td>
                </tr>
              ))}

              {filteredInvoices.length === 0 && (
                <tr>
                  <td colSpan={7} className="px-4 py-14 text-center">
                    <FileText
                      className="mx-auto text-slate-300"
                      size={32}
                    />
                    <p className="mt-3 font-semibold text-[#10243B]">
                      No invoices found
                    </p>
                    <p className="mt-1 text-sm text-slate-500">
                      Try changing your search or status filter.
                    </p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="mt-4 flex items-start gap-2 rounded-xl bg-amber-50 p-4 text-sm text-amber-900">
          <CreditCard className="mt-0.5 shrink-0" size={18} />
          <p>
            Online payments are not enabled yet. These invoices are sample
            data, and no actual payment can be made from this screen.
          </p>
        </div>
      </section>
    </div>
  );
}

function SummaryCard({
  title,
  value,
  icon: Icon,
  description,
}: {
  title: string;
  value: string;
  icon: typeof FileText;
  description: string;
}) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5">
      <div className="flex items-center justify-between gap-3">
        <p className="text-sm text-slate-500">{title}</p>
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-teal-50 text-teal-800">
          <Icon size={20} />
        </div>
      </div>
      <p className="mt-4 text-2xl font-bold text-[#10243B]">{value}</p>
      <p className="mt-1 text-xs text-slate-500">{description}</p>
    </div>
  );
}

function StatusBadge({ status }: { status: InvoiceStatus }) {
  const styles: Record<InvoiceStatus, string> = {
    Paid: "bg-emerald-50 text-emerald-700",
    Pending: "bg-amber-50 text-amber-700",
    Overdue: "bg-red-50 text-red-700",
  };

  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs font-semibold ${styles[status]}`}
    >
      {status}
    </span>
  );
}
