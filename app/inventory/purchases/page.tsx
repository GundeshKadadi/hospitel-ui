"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import {
  ArrowDownToLine,
  ArrowRight,
  CalendarClock,
  CheckCircle2,
  Clock3,
  PackageCheck,
  Plus,
  Search,
  ShoppingCart,
  Truck,
  Wallet,
} from "lucide-react";

import AppShell from "@/components/layout/app-shell";
import InventoryStatCard from "@/components/inventory/inventory-stat-card";
import PurchaseTable, {
  PurchaseOrder,
} from "@/components/inventory/purchase-table";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { listModuleRecords, type ModuleRecord } from "@/lib/module-records";

const demoPurchases: PurchaseOrder[] = [
  {
    id: "PO-001",
    purchaseNumber: "PO-2026-0042",
    supplier: "ABC Pharma",
    orderDate: "08 Oct 2026",
    expectedDate: "10 Oct 2026",
    items: 8,
    totalAmount: 185000,
    status: "ORDERED",
  },
  {
    id: "PO-002",
    purchaseNumber: "PO-2026-0041",
    supplier: "HealthCare Supplies",
    orderDate: "07 Oct 2026",
    expectedDate: "09 Oct 2026",
    items: 12,
    totalAmount: 92000,
    status: "PARTIALLY_RECEIVED",
  },
  {
    id: "PO-003",
    purchaseNumber: "PO-2026-0040",
    supplier: "LabTech India",
    orderDate: "06 Oct 2026",
    expectedDate: "08 Oct 2026",
    items: 6,
    totalAmount: 74000,
    status: "RECEIVED",
  },
  {
    id: "PO-004",
    purchaseNumber: "PO-2026-0039",
    supplier: "MedSupply India",
    orderDate: "05 Oct 2026",
    expectedDate: "12 Oct 2026",
    items: 15,
    totalAmount: 245000,
    status: "ORDERED",
  },
  {
    id: "PO-005",
    purchaseNumber: "PO-2026-0038",
    supplier: "OT Medical Supplies",
    orderDate: "04 Oct 2026",
    expectedDate: "07 Oct 2026",
    items: 9,
    totalAmount: 56000,
    status: "RECEIVED",
  },
];

type PurchaseData = Record<string, unknown>;

function getText(data: PurchaseData, key: string, fallback: string): string {
  return typeof data[key] === "string" ? data[key] as string : fallback;
}

function mapPurchase(record: ModuleRecord<PurchaseData>): PurchaseOrder {
  const data = record.data;
  const allowedStatuses: PurchaseOrder["status"][] = [
    "DRAFT", "ORDERED", "PARTIALLY_RECEIVED", "RECEIVED", "CANCELLED",
  ];
  const status = allowedStatuses.includes(record.status as PurchaseOrder["status"])
    ? record.status as PurchaseOrder["status"]
    : "ORDERED";
  const items = Array.isArray(data.items) ? data.items : [];
  const orderDate = getText(data, "orderDate", record.createdAt);
  const expectedDate = getText(data, "expectedDate", "Not scheduled");

  return {
    id: record.id,
    purchaseNumber: getText(data, "purchaseNumber", record.title),
    supplier: getText(data, "supplier", "Not assigned"),
    orderDate: new Date(orderDate).toLocaleDateString("en-IN", {
      day: "2-digit", month: "short", year: "numeric",
    }),
    expectedDate: new Date(expectedDate).toLocaleDateString("en-IN", {
      day: "2-digit", month: "short", year: "numeric",
    }),
    items: Number(data.itemCount ?? items.length),
    totalAmount: Number(data.totalAmount ?? 0),
    status,
  };
}

const formatCurrency = (amount: number) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);

function statusLabel(status: PurchaseOrder["status"]) {
  return status.replaceAll("_", " ");
}

function statusStyle(status: PurchaseOrder["status"]) {
  switch (status) {
    case "RECEIVED":
      return "border-emerald-200 bg-emerald-50 text-emerald-700";
    case "PARTIALLY_RECEIVED":
      return "border-amber-200 bg-amber-50 text-amber-700";
    default:
      return "border-sky-200 bg-sky-50 text-sky-700";
  }
}

export default function PurchasesPage() {
  const router = useRouter();
  const [purchases, setPurchases] = useState<PurchaseOrder[]>(demoPurchases);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("ALL");

  useEffect(() => {
    let isCurrent = true;
    void listModuleRecords<PurchaseData>("inventory")
      .then((records) => {
        if (isCurrent) {
          setPurchases(
            records
              .filter((record) => record.data.recordType === "purchase")
              .map(mapPurchase),
          );
        }
      })
      .catch((error: unknown) => {
        console.error("Loading purchase orders failed:", error);
      });
    return () => {
      isCurrent = false;
    };
  }, []);

  const filteredPurchases = useMemo(() => {
    const query = search.trim().toLowerCase();

    return purchases.filter((purchase) => {
      const matchesSearch = [
        purchase.purchaseNumber,
        purchase.supplier,
        purchase.orderDate,
        purchase.expectedDate,
      ]
        .join(" ")
        .toLowerCase()
        .includes(query);

      const matchesStatus =
        statusFilter === "ALL" || purchase.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [purchases, search, statusFilter]);

  const pendingOrders = purchases.filter(
    (purchase) => purchase.status === "ORDERED",
  );
  const partiallyReceived = purchases.filter(
    (purchase) => purchase.status === "PARTIALLY_RECEIVED",
  );
  const receivedOrders = purchases.filter(
    (purchase) => purchase.status === "RECEIVED",
  );

  const totalCommitted = purchases.reduce(
    (sum, purchase) => sum + purchase.totalAmount,
    0,
  );

  return (
    <AppShell>
      <div className="space-y-7">
        {/* Hero */}
        <section className="relative isolate overflow-hidden rounded-3xl bg-gradient-to-br from-[#10243B] via-[#153D54] to-[#116B70] p-6 text-white shadow-lg shadow-slate-900/10 sm:p-8">
          <div className="pointer-events-none absolute -right-16 -top-24 -z-10 h-72 w-72 rounded-full border border-white/10" />
          <div className="pointer-events-none absolute -right-2 -top-12 -z-10 h-52 w-52 rounded-full border border-white/10" />

          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <div className="mb-4 flex w-fit items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-xs font-medium text-teal-100">
                <Truck size={14} />
                PROCUREMENT & SUPPLY
              </div>

              <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
                Purchase Orders
              </h1>

              <p className="mt-3 max-w-xl text-sm leading-6 text-slate-200 sm:text-base">
                Coordinate supplier orders, monitor deliveries and
                maintain reliable stock availability across hospital
                departments.
              </p>

              <div className="mt-5 flex flex-wrap items-center gap-3 text-sm text-slate-200">
                <span className="inline-flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-sky-300" />
                  {pendingOrders.length} awaiting delivery
                </span>
                <span className="text-white/30">•</span>
                <span>{partiallyReceived.length} partially received</span>
                <span className="text-white/30">•</span>
                <span>{receivedOrders.length} received</span>
              </div>
            </div>

            <Button
              className="bg-white text-[#10243B] hover:bg-slate-100"
              onClick={() => router.push("/inventory/purchases/new")}
            >
              <Plus size={17} />
              New Purchase Order
            </Button>
          </div>
        </section>

        {/* Metrics */}
        <section>
          <div className="mb-4">
            <h2 className="text-lg font-bold text-slate-900">
              Procurement Overview
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              A quick look at purchase activity and incoming supplies.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <InventoryStatCard
              title="Purchase Orders"
              value="24"
              description="This month"
              icon={ShoppingCart}
            />
            <InventoryStatCard
              title="Pending Orders"
              value="12"
              description="Awaiting delivery"
              icon={Clock3}
            />
            <InventoryStatCard
              title="Partially Received"
              value="4"
              description="Need remaining items"
              icon={Truck}
            />
            <InventoryStatCard
              title="Received"
              value="18"
              description="Successfully received"
              icon={PackageCheck}
            />
          </div>
        </section>

        {/* Procurement value and alerts */}
        <section className="grid gap-5 lg:grid-cols-[1fr_1fr]">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-sm font-medium text-slate-500">
                  Value of displayed orders
                </p>
                <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900">
                  {formatCurrency(totalCommitted)}
                </h2>
                <p className="mt-2 text-sm text-slate-500">
                  Combined value of stored purchase orders.
                </p>
              </div>
              <div className="rounded-xl bg-teal-50 p-3 text-teal-700">
                <Wallet size={22} />
              </div>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-3">
              <div className="rounded-xl bg-slate-50 p-4">
                <p className="text-xs font-medium text-slate-500">
                  Orders displayed
                </p>
                <p className="mt-1 text-xl font-bold text-slate-900">
                  {purchases.length}
                </p>
              </div>
              <div className="rounded-xl bg-slate-50 p-4">
                <p className="text-xs font-medium text-slate-500">
                  Total line items
                </p>
                <p className="mt-1 text-xl font-bold text-slate-900">
                  {purchases.reduce((sum, purchase) => sum + purchase.items, 0)}
                </p>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-amber-200 bg-gradient-to-br from-amber-50 to-white p-5 shadow-sm sm:p-6">
            <div className="flex items-start gap-3">
              <div className="rounded-xl bg-amber-100 p-2.5 text-amber-700">
                <CalendarClock size={21} />
              </div>
              <div>
                <h2 className="font-bold text-slate-900">
                  Delivery Follow-up
                </h2>
                <p className="mt-1 text-sm leading-5 text-slate-600">
                  Keep track of expected deliveries and outstanding
                  quantities before departments run short of supplies.
                </p>
              </div>
            </div>

            <div className="mt-5 space-y-3">
              {purchases
                .filter((purchase) => purchase.status !== "RECEIVED")
                .map((purchase) => (
                  <div
                    key={purchase.id}
                    className="flex items-center justify-between gap-3 rounded-xl border border-white bg-white/80 p-3"
                  >
                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold text-slate-800">
                        {purchase.supplier}
                      </p>
                      <p className="mt-1 text-xs text-slate-500">
                        {purchase.purchaseNumber} · Expected{" "}
                        {purchase.expectedDate}
                      </p>
                    </div>
                    <Badge
                      variant="outline"
                      className={`shrink-0 text-[10px] ${statusStyle(purchase.status)}`}
                    >
                      {statusLabel(purchase.status)}
                    </Badge>
                  </div>
                ))}

              {purchases.every(
                (purchase) => purchase.status === "RECEIVED",
              ) && (
                <p className="text-sm text-slate-500">
                  No pending deliveries.
                </p>
              )}
            </div>
          </div>
        </section>

        {/* Purchase order table */}
        <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="border-b border-slate-100 p-5 sm:p-6">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <h2 className="text-lg font-bold text-slate-900">
                  Purchase Order Register
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                  Track supplier orders, order values and delivery status.
                </p>
              </div>

              <Button
                variant="outline"
                onClick={() => router.push("/inventory")}
              >
                <ArrowDownToLine size={16} />
                Inventory Overview
              </Button>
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
                  placeholder="Search order number or supplier..."
                  className="h-11 w-full rounded-xl border border-slate-200 bg-slate-50 pl-10 pr-3 text-sm outline-none transition placeholder:text-slate-400 focus:border-teal-500 focus:bg-white focus:ring-4 focus:ring-teal-500/10"
                />
              </div>

              <select
                value={statusFilter}
                onChange={(event) => setStatusFilter(event.target.value)}
                className="h-11 rounded-xl border border-slate-200 bg-slate-50 px-3 text-sm text-slate-700 outline-none focus:border-teal-500 focus:ring-4 focus:ring-teal-500/10"
              >
                <option value="ALL">All statuses</option>
                <option value="ORDERED">Ordered</option>
                <option value="PARTIALLY_RECEIVED">
                  Partially received
                </option>
                <option value="RECEIVED">Received</option>
              </select>
            </div>
          </div>

          <div className="p-3 sm:p-5">
            <div className="mb-4 flex items-center justify-between gap-3 px-1">
              <p className="text-sm text-slate-500">
                Showing{" "}
                <span className="font-semibold text-slate-800">
                  {filteredPurchases.length}
                </span>{" "}
                of {purchases.length} stored orders
              </p>

              {(search || statusFilter !== "ALL") && (
                <button
                  type="button"
                  onClick={() => {
                    setSearch("");
                    setStatusFilter("ALL");
                  }}
                  className="text-sm font-semibold text-teal-700 hover:text-teal-800"
                >
                  Clear filters
                </button>
              )}
            </div>

            {filteredPurchases.length > 0 ? (
              <PurchaseTable purchases={filteredPurchases} />
            ) : (
              <div className="rounded-2xl border border-dashed border-slate-300 px-5 py-12 text-center">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-100 text-slate-500">
                  <Search size={21} />
                </div>
                <h3 className="mt-4 font-semibold text-slate-900">
                  No purchase orders found
                </h3>
                <p className="mt-1 text-sm text-slate-500">
                  Try another search term or select a different status.
                </p>
                <Button
                  variant="outline"
                  className="mt-4"
                  onClick={() => {
                    setSearch("");
                    setStatusFilter("ALL");
                  }}
                >
                  Reset filters
                </Button>
              </div>
            )}
          </div>

          <div className="flex flex-col gap-2 border-t border-slate-100 bg-slate-50/70 px-5 py-3 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between">
            <span>Purchase orders are synchronized with inventory records.</span>
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 size={14} />
              Procurement overview
              <ArrowRight size={13} />
            </span>
          </div>
        </section>
      </div>
    </AppShell>
  );
}