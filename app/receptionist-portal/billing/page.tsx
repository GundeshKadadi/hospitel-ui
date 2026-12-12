
"use client";

import { useMemo, useState } from "react";
import {
  Search,
  ReceiptText,
  IndianRupee,
  CreditCard,
  Wallet,
  CheckCircle2,
  Clock3,
  Download,
  X,
} from "lucide-react";

type PaymentStatus = "Paid" | "Pending" | "Partially Paid";
type PaymentMethod = "Cash" | "UPI" | "Card" | "Bank Transfer";

type Invoice = {
  id: string;
  patient: string;
  uhid: string;
  service: string;
  date: string;
  amount: number;
  paid: number;
  status: PaymentStatus;
  method: PaymentMethod | "—";
};

const initialInvoices: Invoice[] = [
  {
    id: "INV-2026-001",
    patient: "Anita Sharma",
    uhid: "HOSP-2026-000125",
    service: "OPD Consultation",
    date: "2026-10-11",
    amount: 800,
    paid: 800,
    status: "Paid",
    method: "UPI",
  },
  {
    id: "INV-2026-002",
    patient: "Rajesh Kumar",
    uhid: "HOSP-2026-000124",
    service: "Cardiology Consultation",
    date: "2026-10-11",
    amount: 1500,
    paid: 1000,
    status: "Partially Paid",
    method: "Card",
  },
  {
    id: "INV-2026-003",
    patient: "Mohammed Ali",
    uhid: "HOSP-2026-000126",
    service: "OPD Consultation",
    date: "2026-10-11",
    amount: 800,
    paid: 0,
    status: "Pending",
    method: "—",
  },
  {
    id: "INV-2026-004",
    patient: "Sneha Reddy",
    uhid: "HOSP-2026-000127",
    service: "Dermatology Consultation",
    date: "2026-10-11",
    amount: 1000,
    paid: 1000,
    status: "Paid",
    method: "Cash",
  },
  {
    id: "INV-2026-005",
    patient: "Vikram Singh",
    uhid: "HOSP-2026-000128",
    service: "Cardiology Consultation",
    date: "2026-10-11",
    amount: 1500,
    paid: 0,
    status: "Pending",
    method: "—",
  },
];

const statusStyles: Record<PaymentStatus, string> = {
  Paid: "bg-emerald-50 text-emerald-700",
  Pending: "bg-amber-50 text-amber-700",
  "Partially Paid": "bg-blue-50 text-blue-700",
};

const currency = (amount: number) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);

export default function ReceptionistBillingPage() {
  const [invoices, setInvoices] = useState(initialInvoices);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All Statuses");
  const [paymentInvoice, setPaymentInvoice] = useState<Invoice | null>(null);
  const [paymentAmount, setPaymentAmount] = useState("");
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>("UPI");
  const [notice, setNotice] = useState("");

  const totalBilled = invoices.reduce((sum, invoice) => sum + invoice.amount, 0);
  const totalCollected = invoices.reduce((sum, invoice) => sum + invoice.paid, 0);
  const outstanding = totalBilled - totalCollected;
  const pendingCount = invoices.filter(
    (invoice) => invoice.status !== "Paid"
  ).length;

  const filteredInvoices = useMemo(() => {
    const query = search.trim().toLowerCase();

    return invoices.filter((invoice) => {
      const matchesSearch =
        !query ||
        invoice.id.toLowerCase().includes(query) ||
        invoice.patient.toLowerCase().includes(query) ||
        invoice.uhid.toLowerCase().includes(query) ||
        invoice.service.toLowerCase().includes(query);

      const matchesStatus =
        statusFilter === "All Statuses" ||
        invoice.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [invoices, search, statusFilter]);

  function openPayment(invoice: Invoice) {
    setPaymentInvoice(invoice);
    setPaymentAmount(String(invoice.amount - invoice.paid));
    setPaymentMethod("UPI");
    setNotice("");
  }

  function recordPayment(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!paymentInvoice) return;

    const amount = Number(paymentAmount);
    const balance = paymentInvoice.amount - paymentInvoice.paid;

    if (!Number.isFinite(amount) || amount <= 0 || amount > balance) {
      setNotice(`Enter an amount greater than zero and no more than ${currency(balance)}.`);
      return;
    }

    const newPaid = paymentInvoice.paid + amount;
    const newStatus: PaymentStatus =
      newPaid >= paymentInvoice.amount
        ? "Paid"
        : "Partially Paid";

    setInvoices((current) =>
      current.map((invoice) =>
        invoice.id === paymentInvoice.id
          ? {
              ...invoice,
              paid: newPaid,
              status: newStatus,
              method: paymentMethod,
            }
          : invoice
      )
    );

    setNotice(
      `Demo payment of ${currency(amount)} recorded for ${paymentInvoice.patient}.`
    );
    setPaymentInvoice(null);
    setPaymentAmount("");
  }

  function downloadInvoice(invoice: Invoice) {
    const content = [
      "CITYCARE HOSPITAL — DEMO INVOICE",
      `Invoice: ${invoice.id}`,
      `Patient: ${invoice.patient}`,
      `UHID: ${invoice.uhid}`,
      `Service: ${invoice.service}`,
      `Date: ${invoice.date}`,
      `Total: ${currency(invoice.amount)}`,
      `Paid: ${currency(invoice.paid)}`,
      `Balance: ${currency(invoice.amount - invoice.paid)}`,
      `Status: ${invoice.status}`,
      `Payment method: ${invoice.method}`,
      "",
      "DEMO DOCUMENT — NOT A VALID TAX INVOICE OR RECEIPT",
    ].join("\n");

    const blob = new Blob([content], {
      type: "text/plain;charset=utf-8",
    });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");

    anchor.href = url;
    anchor.download = `${invoice.id}-demo.txt`;
    anchor.click();

    URL.revokeObjectURL(url);
  }

  return (
    <div className="mx-auto space-y-6 p-4 sm:p-6 lg:p-8">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <p className="text-sm font-medium text-teal-700">
            Receptionist Portal
          </p>
          <h1 className="mt-1 text-2xl font-bold tracking-tight text-slate-900">
            Billing & Payments
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Review invoices, collect payments, and monitor outstanding balances.
          </p>
        </div>

        <div className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-600">
          <ReceiptText size={18} className="text-teal-700" />
          Demo billing register
        </div>
      </div>

      {notice && (
        <div
          role="status"
          className="flex items-start justify-between gap-3 rounded-xl border border-teal-100 bg-teal-50 px-4 py-3 text-sm text-teal-800"
        >
          <span>{notice}</span>
          <button
            type="button"
            onClick={() => setNotice("")}
            aria-label="Dismiss notification"
          >
            <X size={17} />
          </button>
        </div>
      )}

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <SummaryCard
          title="Total Billed"
          value={currency(totalBilled)}
          detail="Across demo invoices"
          icon={<ReceiptText size={20} />}
          iconClass="bg-slate-100 text-slate-700"
        />
        <SummaryCard
          title="Collected"
          value={currency(totalCollected)}
          detail="Payments recorded"
          icon={<CheckCircle2 size={20} />}
          iconClass="bg-emerald-50 text-emerald-700"
        />
        <SummaryCard
          title="Outstanding"
          value={currency(outstanding)}
          detail="Remaining balance"
          icon={<IndianRupee size={20} />}
          iconClass="bg-amber-50 text-amber-700"
        />
        <SummaryCard
          title="Unsettled Invoices"
          value={String(pendingCount)}
          detail="Pending or partial"
          icon={<Clock3 size={20} />}
          iconClass="bg-blue-50 text-blue-700"
        />
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <div className="flex items-start gap-3">
          <div className="rounded-xl bg-teal-50 p-2.5 text-teal-700">
            <CreditCard size={20} />
          </div>
          <div>
            <h2 className="font-semibold text-slate-900">Payment Collection</h2>
            <p className="mt-1 text-sm text-slate-500">
              Select an invoice below to record a demo payment against its balance.
            </p>
          </div>
        </div>

        <div className="mt-4 flex flex-wrap gap-2 text-xs text-slate-600">
          {[
            { label: "Cash", icon: <Wallet size={14} /> },
            { label: "UPI", icon: <IndianRupee size={14} /> },
            { label: "Card", icon: <CreditCard size={14} /> },
            { label: "Bank Transfer", icon: <ReceiptText size={14} /> },
          ].map((method) => (
            <span
              key={method.label}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-2"
            >
              {method.icon}
              {method.label}
            </span>
          ))}
        </div>
      </div>

      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="border-b border-slate-100 p-5">
          <h2 className="font-semibold text-slate-900">Invoice Register</h2>
          <p className="mt-1 text-sm text-slate-500">
            Search invoices by number, patient, UHID, or service.
          </p>

          <div className="mt-4 grid gap-3 md:grid-cols-[1fr_220px]">
            <div className="relative">
              <Search
                size={17}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
              />
              <input
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search invoices or patients..."
                className="h-11 w-full rounded-xl border border-slate-200 pl-9 pr-3 text-sm outline-none focus:border-teal-600 focus:ring-2 focus:ring-teal-100"
              />
            </div>

            <select
              value={statusFilter}
              onChange={(event) => setStatusFilter(event.target.value)}
              className="h-11 rounded-xl border border-slate-200 px-3 text-sm outline-none focus:border-teal-600"
            >
              {["All Statuses", "Paid", "Pending", "Partially Paid"].map(
                (status) => (
                  <option key={status} value={status}>
                    {status}
                  </option>
                )
              )}
            </select>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[1050px] text-left">
            <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
              <tr>
                <th className="px-5 py-3 font-semibold">Invoice / Patient</th>
                <th className="px-5 py-3 font-semibold">Service</th>
                <th className="px-5 py-3 font-semibold">Total</th>
                <th className="px-5 py-3 font-semibold">Paid</th>
                <th className="px-5 py-3 font-semibold">Balance</th>
                <th className="px-5 py-3 font-semibold">Status</th>
                <th className="px-5 py-3 font-semibold">Actions</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">
              {filteredInvoices.map((invoice) => {
                const balance = invoice.amount - invoice.paid;

                return (
                  <tr key={invoice.id} className="hover:bg-slate-50/70">
                    <td className="px-5 py-4">
                      <p className="font-semibold text-slate-900">
                        {invoice.id}
                      </p>
                      <p className="mt-1 text-sm text-slate-700">
                        {invoice.patient}
                      </p>
                      <p className="mt-1 text-xs text-slate-500">
                        {invoice.uhid}
                      </p>
                    </td>

                    <td className="px-5 py-4">
                      <p className="text-sm text-slate-800">
                        {invoice.service}
                      </p>
                      <p className="mt-1 text-xs text-slate-500">
                        {invoice.date}
                      </p>
                    </td>

                    <td className="px-5 py-4 text-sm font-semibold text-slate-900">
                      {currency(invoice.amount)}
                    </td>

                    <td className="px-5 py-4 text-sm text-emerald-700">
                      {currency(invoice.paid)}
                    </td>

                    <td className="px-5 py-4 text-sm font-semibold text-slate-800">
                      {currency(balance)}
                    </td>

                    <td className="px-5 py-4">
                      <span
                        className={`rounded-full px-2.5 py-1 text-xs font-semibold ${statusStyles[invoice.status]}`}
                      >
                        {invoice.status}
                      </span>
                    </td>

                    <td className="px-5 py-4">
                      <div className="flex items-center gap-2">
                        {balance > 0 && (
                          <button
                            type="button"
                            onClick={() => openPayment(invoice)}
                            className="rounded-lg bg-teal-700 px-3 py-2 text-xs font-semibold text-white hover:bg-teal-800"
                          >
                            Collect
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={() => downloadInvoice(invoice)}
                          title="Download demo invoice"
                          aria-label={`Download ${invoice.id}`}
                          className="rounded-lg border border-slate-200 p-2 text-slate-600 hover:bg-slate-50"
                        >
                          <Download size={15} />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}

              {filteredInvoices.length === 0 && (
                <tr>
                  <td colSpan={7} className="px-5 py-12 text-center">
                    <ReceiptText
                      size={28}
                      className="mx-auto text-slate-300"
                    />
                    <p className="mt-3 font-medium text-slate-700">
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
      </div>

      {paymentInvoice && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/40 p-4">
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="payment-dialog-title"
            className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2
                  id="payment-dialog-title"
                  className="text-lg font-bold text-slate-900"
                >
                  Collect Payment
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                  {paymentInvoice.patient} · {paymentInvoice.id}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setPaymentInvoice(null)}
                aria-label="Close payment dialog"
                className="rounded-lg p-2 text-slate-500 hover:bg-slate-100"
              >
                <X size={18} />
              </button>
            </div>

            <div className="mt-5 rounded-xl bg-slate-50 p-4">
              <div className="flex justify-between text-sm text-slate-500">
                <span>Invoice total</span>
                <span>{currency(paymentInvoice.amount)}</span>
              </div>
              <div className="mt-2 flex justify-between text-sm text-slate-500">
                <span>Already paid</span>
                <span>{currency(paymentInvoice.paid)}</span>
              </div>
              <div className="mt-3 flex justify-between border-t border-slate-200 pt-3 font-semibold text-slate-900">
                <span>Balance due</span>
                <span>
                  {currency(paymentInvoice.amount - paymentInvoice.paid)}
                </span>
              </div>
            </div>

            <form onSubmit={recordPayment} className="mt-5 space-y-4">
              <label className="block">
                <span className="mb-2 block text-sm font-medium text-slate-700">
                  Payment Amount (₹)
                </span>
                <input
                  required
                  type="number"
                  min="1"
                  max={paymentInvoice.amount - paymentInvoice.paid}
                  step="1"
                  value={paymentAmount}
                  onChange={(event) => setPaymentAmount(event.target.value)}
                  className="h-11 w-full rounded-xl border border-slate-200 px-3 outline-none focus:border-teal-600 focus:ring-2 focus:ring-teal-100"
                />
              </label>

              <label className="block">
                <span className="mb-2 block text-sm font-medium text-slate-700">
                  Payment Method
                </span>
                <select
                  value={paymentMethod}
                  onChange={(event) =>
                    setPaymentMethod(event.target.value as PaymentMethod)
                  }
                  className="h-11 w-full rounded-xl border border-slate-200 px-3 outline-none focus:border-teal-600"
                >
                  <option value="Cash">Cash</option>
                  <option value="UPI">UPI</option>
                  <option value="Card">Card</option>
                  <option value="Bank Transfer">Bank Transfer</option>
                </select>
              </label>

              <div className="flex gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setPaymentInvoice(null)}
                  className="flex-1 rounded-xl border border-slate-200 px-4 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 rounded-xl bg-teal-700 px-4 py-3 text-sm font-semibold text-white hover:bg-teal-800"
                >
                  Record Payment
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <p className="text-xs text-slate-400">
        Demo only. Payments are not processed through a payment gateway, and
        invoice data is not persisted. Downloaded documents are plain-text demo
        summaries, not valid tax invoices or receipts.
      </p>
    </div>
  );
}

function SummaryCard({
  title,
  value,
  detail,
  icon,
  iconClass,
}: {
  title: string;
  value: string;
  detail: string;
  icon: React.ReactNode;
  iconClass: string;
}) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-sm text-slate-500">{title}</p>
          <p className="mt-2 text-2xl font-bold tracking-tight text-slate-900">
            {value}
          </p>
          <p className="mt-1 text-xs text-slate-500">{detail}</p>
        </div>
        <div className={`rounded-xl p-3 ${iconClass}`}>{icon}</div>
      </div>
    </div>
  );
}
