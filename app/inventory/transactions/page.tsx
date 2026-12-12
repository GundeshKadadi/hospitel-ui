"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import {
  ArrowDownLeft,
  ArrowLeft,
  ArrowLeftRight,
  ArrowRight,
  ArrowUpRight,
  ClipboardList,
  Package,
  Search,
  SlidersHorizontal,
  Warehouse,
} from "lucide-react";

import AppShell from "@/components/layout/app-shell";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { listModuleRecords, type ModuleRecord } from "@/lib/module-records";

type TransactionType = "STOCK_IN" | "STOCK_OUT" | "ADJUSTMENT";

type Transaction = {
  id: string;
  item: string;
  type: TransactionType;
  quantity: number;
  reference: string;
  date: string;
  user: string;
};

type TransactionData = Record<string, unknown>;

function getText(data: TransactionData, key: string, fallback: string): string {
  return typeof data[key] === "string" ? data[key] as string : fallback;
}

function mapTransaction(record: ModuleRecord<TransactionData>): Transaction {
  const rawType = getText(record.data, "type", "ADJUSTMENT").toUpperCase();
  const type: TransactionType = ["STOCK_IN", "STOCK_OUT", "ADJUSTMENT"].includes(rawType)
    ? rawType as TransactionType
    : "ADJUSTMENT";
  const recordedAt = getText(record.data, "recordedAt", record.createdAt);
  return {
    id: record.title,
    item: getText(record.data, "item", "Inventory item"),
    type,
    quantity: Number(record.data.quantity ?? 0),
    reference: getText(record.data, "reference", record.id),
    date: new Date(recordedAt).toLocaleString("en-IN", {
      dateStyle: "medium", timeStyle: "short",
    }),
    user: getText(record.data, "user", "Inventory"),
  };
}

const typeStyles: Record<TransactionType, string> = {
  STOCK_IN: "border-emerald-200 bg-emerald-50 text-emerald-700",
  STOCK_OUT: "border-rose-200 bg-rose-50 text-rose-700",
  ADJUSTMENT: "border-amber-200 bg-amber-50 text-amber-700",
};

function TransactionIcon({ type }: { type: TransactionType }) {
  if (type === "STOCK_IN") {
    return <ArrowDownLeft size={17} />;
  }

  if (type === "STOCK_OUT") {
    return <ArrowUpRight size={17} />;
  }

  return <ArrowLeftRight size={17} />;
}

export default function InventoryTransactionsPage() {
  const router = useRouter();
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState("ALL");

  useEffect(() => {
    let isCurrent = true;
    void listModuleRecords<TransactionData>("inventory")
      .then((records) => {
        if (isCurrent) {
          setTransactions(
            records
              .filter((record) => record.data.recordType === "transaction")
              .map(mapTransaction),
          );
        }
      })
      .catch((error: unknown) => {
        console.error("Loading inventory transactions failed:", error);
      });
    return () => {
      isCurrent = false;
    };
  }, []);

  const filteredTransactions = useMemo(() => {
    const query = search.trim().toLowerCase();

    return transactions.filter((transaction) => {
      const matchesSearch = [
        transaction.id,
        transaction.item,
        transaction.reference,
        transaction.user,
        transaction.date,
      ]
        .join(" ")
        .toLowerCase()
        .includes(query);

      const matchesType =
        typeFilter === "ALL" || transaction.type === typeFilter;

      return matchesSearch && matchesType;
    });
  }, [transactions, search, typeFilter]);

  const stockInCount = transactions.filter(
    (item) => item.type === "STOCK_IN",
  ).length;

  const stockOutCount = transactions.filter(
    (item) => item.type === "STOCK_OUT",
  ).length;

  const adjustmentCount = transactions.filter(
    (item) => item.type === "ADJUSTMENT",
  ).length;

  const totalReceived = transactions
    .filter((item) => item.type === "STOCK_IN")
    .reduce((total, item) => total + item.quantity, 0);

  const totalIssued = transactions
    .filter((item) => item.type === "STOCK_OUT")
    .reduce((total, item) => total + item.quantity, 0);

  return (
    <AppShell>
      <div className="space-y-7">
        {/* Hero */}
        <section className="relative isolate overflow-hidden rounded-3xl bg-gradient-to-br from-[#10243B] via-[#153D54] to-[#116B70] p-6 text-white shadow-lg shadow-slate-900/10 sm:p-8">
          <div className="pointer-events-none absolute -right-16 -top-24 -z-10 h-72 w-72 rounded-full border border-white/10" />
          <div className="pointer-events-none absolute -right-2 -top-12 -z-10 h-52 w-52 rounded-full border border-white/10" />

          <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <button
                type="button"
                onClick={() => router.push("/inventory")}
                className="mb-5 inline-flex items-center gap-2 text-sm text-teal-100 transition hover:text-white"
              >
                <ArrowLeft size={16} />
                Back to Inventory
              </button>

              <div className="mb-3 flex w-fit items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-xs font-medium text-teal-100">
                <Warehouse size={14} />
                INVENTORY CONTROL
              </div>

              <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
                Stock Transactions
              </h1>

              <p className="mt-3 max-w-xl text-sm leading-6 text-slate-200 sm:text-base">
                Maintain visibility into stock receipts, issues and
                adjustments across hospital departments.
              </p>
            </div>

            <Button
              variant="outline"
              className="border-white/25 bg-white/10 text-white hover:bg-white/20 hover:text-white"
              onClick={() => router.push("/inventory/items")}
            >
              <Package size={16} />
              View All Items
            </Button>
          </div>
        </section>

        {/* Summary */}
        <section>
          <div className="mb-4">
            <h2 className="text-lg font-bold text-slate-900">
              Movement Summary
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Overview of stored inventory movements.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <div className="flex items-start justify-between">
                <div className="rounded-xl bg-slate-100 p-2.5 text-slate-700">
                  <ClipboardList size={20} />
                </div>
                <Badge variant="secondary">All types</Badge>
              </div>
              <p className="mt-4 text-sm font-medium text-slate-500">
                Total Transactions
              </p>
              <p className="mt-1 text-3xl font-bold tracking-tight text-slate-900">
                {transactions.length}
              </p>
              <p className="mt-2 text-xs text-slate-500">
                Recorded movements
              </p>
            </div>

            <div className="rounded-2xl border border-emerald-100 bg-white p-5 shadow-sm">
              <div className="flex items-start justify-between">
                <div className="rounded-xl bg-emerald-50 p-2.5 text-emerald-700">
                  <ArrowDownLeft size={20} />
                </div>
                <span className="text-xs font-semibold text-emerald-700">
                  Received
                </span>
              </div>
              <p className="mt-4 text-sm font-medium text-slate-500">
                Stock In
              </p>
              <p className="mt-1 text-3xl font-bold tracking-tight text-slate-900">
                {stockInCount}
              </p>
              <p className="mt-2 text-xs text-emerald-700">
                {totalReceived.toLocaleString()} units received
              </p>
            </div>

            <div className="rounded-2xl border border-rose-100 bg-white p-5 shadow-sm">
              <div className="flex items-start justify-between">
                <div className="rounded-xl bg-rose-50 p-2.5 text-rose-700">
                  <ArrowUpRight size={20} />
                </div>
                <span className="text-xs font-semibold text-rose-700">
                  Issued
                </span>
              </div>
              <p className="mt-4 text-sm font-medium text-slate-500">
                Stock Out
              </p>
              <p className="mt-1 text-3xl font-bold tracking-tight text-slate-900">
                {stockOutCount}
              </p>
              <p className="mt-2 text-xs text-rose-700">
                {totalIssued.toLocaleString()} units issued
              </p>
            </div>

            <div className="rounded-2xl border border-amber-100 bg-white p-5 shadow-sm">
              <div className="flex items-start justify-between">
                <div className="rounded-xl bg-amber-50 p-2.5 text-amber-700">
                  <ArrowLeftRight size={20} />
                </div>
                <span className="text-xs font-semibold text-amber-700">
                  Review
                </span>
              </div>
              <p className="mt-4 text-sm font-medium text-slate-500">
                Adjustments
              </p>
              <p className="mt-1 text-3xl font-bold tracking-tight text-slate-900">
                {adjustmentCount}
              </p>
              <p className="mt-2 text-xs text-amber-700">
                Inventory corrections
              </p>
            </div>
          </div>
        </section>

        {/* Transactions table */}
        <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="border-b border-slate-100 p-5 sm:p-6">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <h2 className="text-lg font-bold text-slate-900">
                  Transaction Ledger
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                  Review movement history, references and responsible users.
                </p>
              </div>

              <Badge variant="outline" className="w-fit">
                {filteredTransactions.length} records
              </Badge>
            </div>

            <div className="mt-5 grid gap-3 md:grid-cols-[minmax(0,1fr)_220px]">
              <div className="relative">
                <Search
                  size={17}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                />
                <input
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                  placeholder="Search transaction, item, reference or user..."
                  className="h-11 w-full rounded-xl border border-slate-200 bg-slate-50 pl-10 pr-3 text-sm outline-none transition placeholder:text-slate-400 focus:border-teal-500 focus:bg-white focus:ring-4 focus:ring-teal-500/10"
                />
              </div>

              <div className="relative">
                <SlidersHorizontal
                  size={16}
                  className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                />
                <select
                  value={typeFilter}
                  onChange={(event) => setTypeFilter(event.target.value)}
                  className="h-11 w-full appearance-none rounded-xl border border-slate-200 bg-slate-50 pl-9 pr-3 text-sm text-slate-700 outline-none focus:border-teal-500 focus:ring-4 focus:ring-teal-500/10"
                >
                  <option value="ALL">All transaction types</option>
                  <option value="STOCK_IN">Stock In</option>
                  <option value="STOCK_OUT">Stock Out</option>
                  <option value="ADJUSTMENT">Adjustment</option>
                </select>
              </div>
            </div>
          </div>

          {filteredTransactions.length > 0 ? (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[950px] text-left text-sm">
                <thead className="border-b border-slate-100 bg-slate-50/80">
                  <tr className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                    <th className="px-5 py-4">Transaction</th>
                    <th className="px-5 py-4">Item Details</th>
                    <th className="px-5 py-4">Movement</th>
                    <th className="px-5 py-4">Quantity</th>
                    <th className="px-5 py-4">Reference</th>
                    <th className="px-5 py-4">Date & Time</th>
                    <th className="px-5 py-4">Recorded By</th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-slate-100">
                  {filteredTransactions.map((transaction) => (
                    <tr
                      key={transaction.id}
                      className="transition hover:bg-slate-50/80"
                    >
                      <td className="px-5 py-4">
                        <span className="font-semibold text-slate-800">
                          {transaction.id}
                        </span>
                      </td>

                      <td className="px-5 py-4">
                        <div className="flex items-center gap-3">
                          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-slate-100 bg-slate-50 text-slate-600">
                            <Package size={18} />
                          </div>
                          <div>
                            <p className="font-semibold text-slate-800">
                              {transaction.item}
                            </p>
                            <p className="mt-0.5 text-xs text-slate-500">
                              Inventory item
                            </p>
                          </div>
                        </div>
                      </td>

                      <td className="px-5 py-4">
                        <span
                          className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-semibold ${typeStyles[transaction.type]}`}
                        >
                          <TransactionIcon type={transaction.type} />
                          {transaction.type.replaceAll("_", " ")}
                        </span>
                      </td>

                      <td className="px-5 py-4">
                        <span
                          className={`font-bold tabular-nums ${
                            transaction.type === "STOCK_IN"
                              ? "text-emerald-700"
                              : transaction.type === "STOCK_OUT"
                                ? "text-rose-700"
                                : "text-amber-700"
                          }`}
                        >
                          {transaction.type === "STOCK_IN"
                            ? "+"
                            : transaction.type === "STOCK_OUT"
                              ? "−"
                              : ""}
                          {transaction.quantity.toLocaleString()}
                        </span>
                      </td>

                      <td className="px-5 py-4">
                        <span className="inline-flex items-center gap-1 font-medium text-slate-700">
                          {transaction.reference}
                          <ArrowRight
                            size={13}
                            className="text-slate-400"
                          />
                        </span>
                      </td>

                      <td className="px-5 py-4 text-slate-600">
                        {transaction.date}
                      </td>

                      <td className="px-5 py-4">
                        <div className="flex items-center gap-2.5">
                          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-100 text-xs font-bold text-slate-600">
                            {transaction.user
                              .split(" ")
                              .map((part) => part[0])
                              .join("")
                              .slice(0, 2)}
                          </div>
                          <span className="font-medium text-slate-700">
                            {transaction.user}
                          </span>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="px-5 py-14 text-center">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-100 text-slate-500">
                <Search size={21} />
              </div>
              <h3 className="mt-4 font-semibold text-slate-900">
                No transactions found
              </h3>
              <p className="mt-1 text-sm text-slate-500">
                Try another search term or transaction type.
              </p>
              <Button
                variant="outline"
                className="mt-4"
                onClick={() => {
                  setSearch("");
                  setTypeFilter("ALL");
                }}
              >
                Clear filters
              </Button>
            </div>
          )}

          <div className="flex flex-col gap-2 border-t border-slate-100 bg-slate-50/70 px-5 py-3 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between">
            <span>
              Showing {filteredTransactions.length} of {transactions.length} records
            </span>
            <span className="inline-flex items-center gap-1.5">
              <ClipboardList size={14} />
              Stored inventory ledger
            </span>
          </div>
        </section>

        {/* Guidance */}
        <div className="flex items-start gap-3 rounded-2xl border border-slate-200 bg-white p-4">
          <div className="rounded-xl bg-teal-50 p-2 text-teal-700">
            <ClipboardList size={18} />
          </div>
          <div>
            <p className="text-sm font-semibold text-slate-800">
              Inventory audit reminder
            </p>
            <p className="mt-1 text-sm leading-5 text-slate-500">
              In the production system, each transaction should capture the
              item, quantity, unit, batch where applicable, source or
              destination, timestamp, user and reason. Corrections should
              preserve the original record rather than silently overwrite it.
            </p>
          </div>
        </div>
      </div>
    </AppShell>
  );
}