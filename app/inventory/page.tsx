
"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import {
  AlertTriangle,
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  Boxes,
  ClipboardList,
  PackageCheck,
  Search,
  ShoppingCart,
  Truck,
  Warehouse,
} from "lucide-react";

import AppShell from "@/components/layout/app-shell";
import { Button } from "@/components/ui/button";
import InventoryStatCard from "@/components/inventory/inventory-stat-card";
import InventoryTable, {
  InventoryItem,
} from "@/components/inventory/inventory-table";
import { listModuleRecords, type ModuleRecord } from "@/lib/module-records";

type InventoryData = Record<string, unknown>;

function getText(data: InventoryData, key: string, fallback: string): string {
  return typeof data[key] === "string" ? data[key] as string : fallback;
}

function getQuantity(data: InventoryData, key: string): number {
  const value = Number(data[key] ?? 0);
  return Number.isFinite(value) ? value : 0;
}

function mapInventoryItem(record: ModuleRecord<InventoryData>): InventoryItem {
  const data = record.data;
  const currentStock = getQuantity(data, "currentStock");
  const reorderLevel = getQuantity(data, "reorderLevel");
  const requestedStatus = getText(data, "status", "").toUpperCase();
  const status: InventoryItem["status"] = ["IN_STOCK", "LOW_STOCK", "OUT_OF_STOCK"].includes(requestedStatus)
    ? requestedStatus as InventoryItem["status"]
    : currentStock <= 0
      ? "OUT_OF_STOCK"
      : currentStock <= reorderLevel
        ? "LOW_STOCK"
        : "IN_STOCK";

  return {
    id: record.id,
    itemCode: getText(data, "itemCode", record.title),
    name: getText(data, "name", record.title),
    category: getText(data, "category", "Other"),
    unit: getText(data, "unit", "Units"),
    currentStock,
    reorderLevel,
    supplier: getText(data, "supplier", "Not assigned"),
    location: getText(data, "location", "Main Store"),
    status,
  };
}

export default function InventoryPage() {
  const router = useRouter();
  const [inventory, setInventory] = useState<InventoryItem[]>([]);
  const [pendingPurchaseCount, setPendingPurchaseCount] = useState(0);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All categories");
  const [stockFilter, setStockFilter] = useState("All stock");

  useEffect(() => {
    let isCurrent = true;
    void listModuleRecords<InventoryData>("inventory")
      .then((records) => {
        if (!isCurrent) return;
        setInventory(
          records
            .filter((record) => !["purchase", "transaction"].includes(getText(record.data, "recordType", "item")))
            .map(mapInventoryItem),
        );
        setPendingPurchaseCount(
          records.filter((record) =>
            getText(record.data, "recordType", "") === "purchase" &&
            !["RECEIVED", "CANCELLED"].includes(record.status),
          ).length,
        );
      })
      .catch((error: unknown) => {
        console.error("Loading inventory records failed:", error);
      });
    return () => {
      isCurrent = false;
    };
  }, []);

  const filteredInventory = useMemo(() => {
    return inventory.filter((item) => {
      const matchesSearch = [
        item.name,
        item.itemCode,
        item.category,
        item.supplier,
        item.location,
      ]
        .join(" ")
        .toLowerCase()
        .includes(search.toLowerCase());

      const matchesCategory =
        category === "All categories" || item.category === category;

      const matchesStock =
        stockFilter === "All stock" ||
        (stockFilter === "In stock" && item.status === "IN_STOCK") ||
        (stockFilter === "Low stock" && item.status === "LOW_STOCK") ||
        (stockFilter === "Out of stock" &&
          item.status === "OUT_OF_STOCK");

      return matchesSearch && matchesCategory && matchesStock;
    });
  }, [inventory, search, category, stockFilter]);

  const lowStockItems = inventory.filter(
    (item) => item.status === "LOW_STOCK",
  );
  const outOfStockItems = inventory.filter(
    (item) => item.status === "OUT_OF_STOCK",
  );
  const healthyItems = inventory.filter(
    (item) => item.status === "IN_STOCK",
  );
  const inventoryTotal = Math.max(inventory.length, 1);

  return (
    <AppShell>
      <div className="space-y-7">
        {/* Hero */}
        <section className="relative isolate overflow-hidden rounded-3xl bg-gradient-to-br from-[#10243B] via-[#153D54] to-[#116B70] p-6 text-white shadow-lg shadow-slate-900/10 sm:p-8">
          <div className="pointer-events-none absolute -right-16 -top-24 -z-10 h-72 w-72 rounded-full border border-white/10" />
          <div className="pointer-events-none absolute -right-2 -top-12 -z-10 h-52 w-52 rounded-full border border-white/10" />
          <div className="pointer-events-none absolute bottom-0 right-1/4 -z-10 h-36 w-36 rounded-full bg-teal-300/10 blur-3xl" />

          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <div className="mb-4 flex w-fit items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-xs font-medium text-teal-100">
                <Warehouse size={14} />
                HOSPITAL OPERATIONS
              </div>

              <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
                Inventory Management
              </h1>

              <p className="mt-3 max-w-xl text-sm leading-6 text-slate-200 sm:text-base">
                Track medicines, medical consumables and laboratory
                supplies across hospital stores. Identify shortages
                before they interrupt patient care.
              </p>

              <div className="mt-5 flex flex-wrap items-center gap-3 text-sm text-slate-200">
                <span className="inline-flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-emerald-400" />
                  {healthyItems.length} items in stock
                </span>
                <span className="hidden text-white/30 sm:inline">•</span>
                <span>{lowStockItems.length} low-stock items</span>
                <span className="hidden text-white/30 sm:inline">•</span>
                <span>{outOfStockItems.length} out of stock</span>
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              <Button
                variant="outline"
                className="border-white/25 bg-white/10 text-white hover:bg-white/20 hover:text-white"
                onClick={() => router.push("/inventory/transactions")}
              >
                <ClipboardList size={16} />
                Transactions
              </Button>

              <Button
                className="bg-white text-[#10243B] hover:bg-slate-100"
                onClick={() => router.push("/inventory/purchases/new")}
              >
                <ShoppingCart size={16} />
                New Purchase
              </Button>
            </div>
          </div>
        </section>

        {/* Summary cards */}
        <section>
          <div className="mb-4 flex items-center justify-between gap-3">
            <div>
              <h2 className="text-lg font-bold text-slate-900">
                Stock Summary
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                Monitor stock health and purchasing activity.
              </p>
            </div>
            <span className="hidden rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-500 sm:inline-flex">
              {inventory.length} stored items
            </span>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <InventoryStatCard
              title="Total Items"
              value={String(inventory.length)}
              description="Across hospital stores"
              icon={Boxes}
            />
            <InventoryStatCard
              title="Low Stock"
              value={String(lowStockItems.length)}
              description="Need replenishment"
              icon={AlertTriangle}
            />
            <InventoryStatCard
              title="Out of Stock"
              value={String(outOfStockItems.length)}
              description="Immediate attention required"
              icon={PackageCheck}
            />
            <InventoryStatCard
              title="Pending Purchases"
              value={String(pendingPurchaseCount)}
              description="Purchase orders pending"
              icon={Truck}
            />
          </div>
        </section>

        {/* Stock health */}
        <section className="grid gap-5 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2 className="font-bold text-slate-900">
                  Stock Health
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                  Status breakdown for stored inventory records.
                </p>
              </div>
              <div className="rounded-xl bg-teal-50 p-2.5 text-teal-700">
                <PackageCheck size={20} />
              </div>
            </div>

            <div className="mt-6 flex h-3 overflow-hidden rounded-full bg-slate-100">
              <div
                className="bg-emerald-500"
                style={{
                  width: `${(healthyItems.length / inventoryTotal) * 100}%`,
                }}
              />
              <div
                className="bg-amber-400"
                style={{
                  width: `${(lowStockItems.length / inventoryTotal) * 100}%`,
                }}
              />
              <div
                className="bg-rose-500"
                style={{
                  width: `${(outOfStockItems.length / inventoryTotal) * 100}%`,
                }}
              />
            </div>

            <div className="mt-5 grid grid-cols-3 gap-3">
              <div className="rounded-xl bg-emerald-50/80 p-3">
                <div className="flex items-center gap-2 text-xs font-medium text-emerald-700">
                  <span className="h-2 w-2 rounded-full bg-emerald-500" />
                  In stock
                </div>
                <p className="mt-2 text-2xl font-bold text-emerald-800">
                  {healthyItems.length}
                </p>
                <p className="mt-1 text-xs text-emerald-700">Healthy level</p>
              </div>

              <div className="rounded-xl bg-amber-50/80 p-3">
                <div className="flex items-center gap-2 text-xs font-medium text-amber-700">
                  <span className="h-2 w-2 rounded-full bg-amber-400" />
                  Low stock
                </div>
                <p className="mt-2 text-2xl font-bold text-amber-800">
                  {lowStockItems.length}
                </p>
                <p className="mt-1 text-xs text-amber-700">Reorder soon</p>
              </div>

              <div className="rounded-xl bg-rose-50/80 p-3">
                <div className="flex items-center gap-2 text-xs font-medium text-rose-700">
                  <span className="h-2 w-2 rounded-full bg-rose-500" />
                  Out of stock
                </div>
                <p className="mt-2 text-2xl font-bold text-rose-800">
                  {outOfStockItems.length}
                </p>
                <p className="mt-1 text-xs text-rose-700">Restock needed</p>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-amber-200 bg-gradient-to-br from-amber-50 to-white p-5 shadow-sm sm:p-6">
            <div className="flex items-start gap-3">
              <div className="rounded-xl bg-amber-100 p-2.5 text-amber-700">
                <AlertTriangle size={21} />
              </div>
              <div>
                <h2 className="font-bold text-slate-900">
                  Inventory Attention
                </h2>
                <p className="mt-1 text-sm leading-5 text-slate-600">
                  Shortages may affect pharmacy, laboratory and
                  operation theatre workflows.
                </p>
              </div>
            </div>

            <div className="mt-5 space-y-3">
              {[
                ...outOfStockItems,
                ...lowStockItems,
              ].map((item) => {
                const isOut = item.status === "OUT_OF_STOCK";

                return (
                  <div
                    key={item.id}
                    className="flex items-center justify-between gap-3 rounded-xl border border-white bg-white/80 p-3"
                  >
                    <div className="flex min-w-0 items-center gap-3">
                      <div
                        className={`rounded-lg p-2 ${
                          isOut
                            ? "bg-rose-50 text-rose-600"
                            : "bg-amber-50 text-amber-600"
                        }`}
                      >
                        {isOut ? (
                          <ArrowDownRight size={17} />
                        ) : (
                          <ArrowUpRight size={17} />
                        )}
                      </div>
                      <div className="min-w-0">
                        <p className="truncate text-sm font-semibold text-slate-800">
                          {item.name}
                        </p>
                        <p className="mt-0.5 text-xs text-slate-500">
                          {item.location}
                        </p>
                      </div>
                    </div>

                    <div className="shrink-0 text-right">
                      <p
                        className={`text-sm font-bold ${
                          isOut ? "text-rose-700" : "text-amber-700"
                        }`}
                      >
                        {item.currentStock} {item.unit.toLowerCase()}
                      </p>
                      <p className="text-xs text-slate-500">
                        Reorder: {item.reorderLevel}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            <Button
              variant="outline"
              className="mt-4 w-full justify-between border-amber-200 bg-white hover:bg-amber-50"
              onClick={() => router.push("/inventory/purchases/new")}
            >
              Create purchase request
              <ArrowRight size={16} />
            </Button>
          </div>
        </section>

        {/* Inventory directory */}
        <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="border-b border-slate-100 p-5 sm:p-6">
            <div className="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
              <div>
                <h2 className="text-lg font-bold text-slate-900">
                  Inventory Directory
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                  Search and review stock across your hospital stores.
                </p>
              </div>

              <div className="flex flex-wrap gap-2">
                <Button
                  variant="outline"
                  onClick={() => router.push("/inventory/items")}
                >
                  <Boxes size={16} />
                  All Items
                </Button>
                <Button
                  onClick={() => router.push("/inventory/purchases/new")}
                >
                  <ShoppingCart size={16} />
                  New Purchase
                </Button>
              </div>
            </div>

            <div className="mt-5 grid gap-3 md:grid-cols-[minmax(0,1fr)_190px_190px]">
              <div className="relative">
                <Search
                  size={17}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                />
                <input
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                  placeholder="Search item, code, supplier or store..."
                  className="h-11 w-full rounded-xl border border-slate-200 bg-slate-50 pl-10 pr-3 text-sm outline-none transition placeholder:text-slate-400 focus:border-teal-500 focus:bg-white focus:ring-4 focus:ring-teal-500/10"
                />
              </div>

              <select
                value={category}
                onChange={(event) => setCategory(event.target.value)}
                className="h-11 rounded-xl border border-slate-200 bg-slate-50 px-3 text-sm text-slate-700 outline-none focus:border-teal-500 focus:ring-4 focus:ring-teal-500/10"
              >
                <option>All categories</option>
                <option>Medicine</option>
                <option>Consumable</option>
                <option>Laboratory</option>
              </select>

              <select
                value={stockFilter}
                onChange={(event) => setStockFilter(event.target.value)}
                className="h-11 rounded-xl border border-slate-200 bg-slate-50 px-3 text-sm text-slate-700 outline-none focus:border-teal-500 focus:ring-4 focus:ring-teal-500/10"
              >
                <option>All stock</option>
                <option>In stock</option>
                <option>Low stock</option>
                <option>Out of stock</option>
              </select>
            </div>
          </div>

          <div className="p-3 sm:p-5">
            <div className="mb-4 flex items-center justify-between gap-3 px-1">
              <p className="text-sm text-slate-500">
                Showing{" "}
                <span className="font-semibold text-slate-800">
                  {filteredInventory.length}
                </span>{" "}
                of {inventory.length} stored items
              </p>
              {(search ||
                category !== "All categories" ||
                stockFilter !== "All stock") && (
                <button
                  type="button"
                  onClick={() => {
                    setSearch("");
                    setCategory("All categories");
                    setStockFilter("All stock");
                  }}
                  className="text-sm font-semibold text-teal-700 hover:text-teal-800"
                >
                  Clear filters
                </button>
              )}
            </div>

            {filteredInventory.length > 0 ? (
              <InventoryTable items={filteredInventory} />
            ) : (
              <div className="rounded-2xl border border-dashed border-slate-300 px-5 py-12 text-center">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-100 text-slate-500">
                  <Search size={21} />
                </div>
                <h3 className="mt-4 font-semibold text-slate-900">
                  No inventory items found
                </h3>
                <p className="mt-1 text-sm text-slate-500">
                  Try a different search term or change your filters.
                </p>
                <Button
                  variant="outline"
                  className="mt-4"
                  onClick={() => {
                    setSearch("");
                    setCategory("All categories");
                    setStockFilter("All stock");
                  }}
                >
                  Reset filters
                </Button>
              </div>
            )}
          </div>

          <div className="flex flex-col gap-2 border-t border-slate-100 bg-slate-50/70 px-5 py-3 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between">
            <span>
              Stock levels shown are loaded from inventory records.
            </span>
            <span className="inline-flex items-center gap-1.5">
              <PackageCheck size={14} />
              Inventory overview
            </span>
          </div>
        </section>

        {/* Footer note */}
        <div className="flex items-start gap-3 rounded-2xl border border-slate-200 bg-white p-4">
          <div className="rounded-xl bg-teal-50 p-2 text-teal-700">
            <PackageCheck size={18} />
          </div>
          <div>
            <p className="text-sm font-semibold text-slate-800">
              Inventory control reminder
            </p>
            <p className="mt-1 text-sm leading-5 text-slate-500">
              Verify batch numbers, expiry dates, storage conditions and
              physical quantities before issuing supplies or approving
              a purchase. Stock values reflect records in the inventory module.
            </p>
          </div>
        </div>
      </div>
    </AppShell>
  );
}