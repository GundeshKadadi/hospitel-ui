"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import {
  ArrowDownToLine,
  ArrowLeft,
  Boxes,
  CircleAlert,
  Package,
  PackagePlus,
  Search,
  ShieldAlert,
  SlidersHorizontal,
  X,
} from "lucide-react";

import AppShell from "@/components/layout/app-shell";
import InventoryTable, {
  InventoryItem,
} from "@/components/inventory/inventory-table";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
} from "@/components/ui/card";
import { listModuleRecords, type ModuleRecord } from "@/lib/module-records";

const initialItems: InventoryItem[] = [
  {
    id: "1",
    itemCode: "MED-001",
    name: "Aspirin 75 mg",
    category: "Medicine",
    unit: "Tablets",
    currentStock: 850,
    reorderLevel: 200,
    supplier: "ABC Pharma",
    location: "Main Pharmacy",
    status: "IN_STOCK",
  },
  {
    id: "2",
    itemCode: "MED-002",
    name: "Ceftriaxone 1 g",
    category: "Medicine",
    unit: "Vials",
    currentStock: 48,
    reorderLevel: 50,
    supplier: "MedSupply India",
    location: "Main Pharmacy",
    status: "LOW_STOCK",
  },
  {
    id: "3",
    itemCode: "CON-001",
    name: "Disposable Syringe 5 ml",
    category: "Consumable",
    unit: "Pieces",
    currentStock: 1200,
    reorderLevel: 500,
    supplier: "HealthCare Supplies",
    location: "Central Store",
    status: "IN_STOCK",
  },
  {
    id: "4",
    itemCode: "CON-002",
    name: "Surgical Gloves",
    category: "Consumable",
    unit: "Boxes",
    currentStock: 18,
    reorderLevel: 25,
    supplier: "HealthCare Supplies",
    location: "OT Store",
    status: "LOW_STOCK",
  },
  {
    id: "5",
    itemCode: "LAB-001",
    name: "CBC Test Kit",
    category: "Laboratory",
    unit: "Kits",
    currentStock: 0,
    reorderLevel: 10,
    supplier: "LabTech India",
    location: "Laboratory Store",
    status: "OUT_OF_STOCK",
  },
];

type StockFilter = "ALL" | "IN_STOCK" | "LOW_STOCK" | "OUT_OF_STOCK";

type InventoryData = Record<string, unknown>;

function getText(data: InventoryData, key: string, fallback: string): string {
  return typeof data[key] === "string" ? data[key] as string : fallback;
}

function mapItem(record: ModuleRecord<InventoryData>): InventoryItem {
  const data = record.data;
  const currentStock = Number(data.currentStock ?? 0);
  const reorderLevel = Number(data.reorderLevel ?? 0);
  const rawStatus = getText(data, "status", "").toUpperCase();
  const status: InventoryItem["status"] = ["IN_STOCK", "LOW_STOCK", "OUT_OF_STOCK"].includes(rawStatus)
    ? rawStatus as InventoryItem["status"]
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

const stockFilters: { label: string; value: StockFilter }[] = [
  { label: "All stock", value: "ALL" },
  { label: "In stock", value: "IN_STOCK" },
  { label: "Low stock", value: "LOW_STOCK" },
  { label: "Out of stock", value: "OUT_OF_STOCK" },
];

export default function InventoryItemsPage() {
  const router = useRouter();
  const [items, setItems] = useState<InventoryItem[]>(initialItems);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("ALL");
  const [stockFilter, setStockFilter] = useState<StockFilter>("ALL");

  useEffect(() => {
    let isCurrent = true;
    void listModuleRecords<InventoryData>("inventory")
      .then((records) => {
        if (isCurrent) {
          setItems(
            records
              .filter((record) => !["purchase", "transaction"].includes(getText(record.data, "recordType", "item")))
              .map(mapItem),
          );
        }
      })
      .catch((error: unknown) => {
        console.error("Loading inventory items failed:", error);
      });
    return () => {
      isCurrent = false;
    };
  }, []);

  const categories = useMemo(
    () => Array.from(new Set(items.map((item) => item.category))),
    [items],
  );

  const stats = useMemo(
    () => ({
      total: items.length,
      inStock: items.filter((item) => item.status === "IN_STOCK").length,
      lowStock: items.filter((item) => item.status === "LOW_STOCK").length,
      outOfStock: items.filter((item) => item.status === "OUT_OF_STOCK").length,
    }),
    [items],
  );

  const filteredItems = useMemo(() => {
    const query = search.trim().toLowerCase();

    return items.filter((item) => {
      const matchesSearch = `${item.name} ${item.itemCode} ${item.category} ${item.supplier} ${item.location}`
        .toLowerCase()
        .includes(query);

      const matchesCategory =
        category === "ALL" || item.category === category;

      const matchesStock =
        stockFilter === "ALL" || item.status === stockFilter;

      return matchesSearch && matchesCategory && matchesStock;
    });
  }, [items, search, category, stockFilter]);

  const hasFilters =
    search.trim() !== "" || category !== "ALL" || stockFilter !== "ALL";

  const clearFilters = () => {
    setSearch("");
    setCategory("ALL");
    setStockFilter("ALL");
  };

  const exportCsv = () => {
    const headers = [
      "Item Code",
      "Item Name",
      "Category",
      "Unit",
      "Current Stock",
      "Reorder Level",
      "Supplier",
      "Location",
      "Status",
    ];

    const rows = filteredItems.map((item) => [
      item.itemCode,
      item.name,
      item.category,
      item.unit,
      item.currentStock,
      item.reorderLevel,
      item.supplier,
      item.location,
      item.status,
    ]);

    const csv = [headers, ...rows]
      .map((row) =>
        row
          .map((value) => `"${String(value).replace(/"/g, '""')}"`)
          .join(","),
      )
      .join("\r\n");

    const blob = new Blob(["\uFEFF" + csv], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "hospital-inventory-items.csv";
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <AppShell>
      <div className="mx-auto max-w-[1500px] space-y-6">
        {/* Navigation */}
        <Button
          variant="ghost"
          className="-ml-3 gap-2 text-slate-600 hover:text-slate-950"
          onClick={() => router.push("/inventory")}
        >
          <ArrowLeft size={16} />
          Back to Inventory
        </Button>

        {/* Hero */}
        <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#10243B] via-[#153D54] to-[#116B70] p-6 text-white shadow-lg sm:p-8">
          <div className="pointer-events-none absolute -right-12 -top-16 h-64 w-64 rounded-full border border-white/10" />
          <div className="pointer-events-none absolute right-10 top-8 h-36 w-36 rounded-full border border-white/10" />
          <div className="pointer-events-none absolute bottom-0 right-40 h-28 w-28 rounded-full bg-teal-300/10 blur-2xl" />

          <div className="relative flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <div className="mb-4 flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-semibold text-teal-100">
                  <Boxes size={14} />
                  INVENTORY MANAGEMENT
                </span>
                <Badge className="border border-white/20 bg-white/10 text-white hover:bg-white/10">
                  {items.length} stored items
                </Badge>
              </div>

              <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
                Inventory Items
              </h1>

              <p className="mt-3 max-w-xl text-sm leading-6 text-slate-300 sm:text-base">
                Monitor medicine, consumables, and laboratory supplies across
                hospital storage locations. Identify shortages before they
                affect patient care.
              </p>

              <div className="mt-5 flex flex-wrap gap-3">
                <Button
                  className="h-11 rounded-xl bg-white px-4 font-semibold text-[#10243B] hover:bg-slate-100"
                  onClick={() => router.push("/inventory/purchases/new")}
                >
                  <PackagePlus size={17} className="mr-2" />
                  Create Purchase Order
                </Button>

                <Button
                  variant="outline"
                  className="h-11 rounded-xl border-white/25 bg-white/10 px-4 text-white hover:bg-white/15 hover:text-white"
                  onClick={exportCsv}
                >
                  <ArrowDownToLine size={17} className="mr-2" />
                  Export CSV
                </Button>
              </div>
            </div>

            <div className="relative grid grid-cols-2 gap-3 sm:min-w-[310px]">
              <div className="rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur-sm">
                <Package size={20} className="text-teal-200" />
                <p className="mt-3 text-2xl font-bold">{stats.total}</p>
                <p className="mt-1 text-xs text-slate-300">Total item types</p>
              </div>

              <div className="rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur-sm">
                <ShieldAlert size={20} className="text-amber-200" />
                <p className="mt-3 text-2xl font-bold">
                  {stats.lowStock + stats.outOfStock}
                </p>
                <p className="mt-1 text-xs text-slate-300">
                  Need attention
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Summary */}
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <SummaryCard
            icon={Boxes}
            label="Total Item Types"
            value={stats.total}
            description="Across listed categories"
            iconClass="bg-blue-50 text-blue-700"
          />
          <SummaryCard
            icon={Package}
            label="In Stock"
            value={stats.inStock}
            description="Above reorder threshold"
            iconClass="bg-emerald-50 text-emerald-700"
          />
          <SummaryCard
            icon={CircleAlert}
            label="Low Stock"
            value={stats.lowStock}
            description="Replenishment recommended"
            iconClass="bg-amber-50 text-amber-700"
          />
          <SummaryCard
            icon={ShieldAlert}
            label="Out of Stock"
            value={stats.outOfStock}
            description="Requires immediate review"
            iconClass="bg-rose-50 text-rose-700"
          />
        </div>

        {/* Filters */}
        <Card className="rounded-2xl border-slate-200/80 shadow-sm">
          <CardContent className="space-y-5 p-5 sm:p-6">
            <div className="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
              <div>
                <h2 className="font-bold text-slate-900">
                  Inventory directory
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                  Search and filter items by category or stock condition.
                </p>
              </div>

              {hasFilters && (
                <Button
                  variant="ghost"
                  size="sm"
                  className="w-fit text-slate-600"
                  onClick={clearFilters}
                >
                  <X size={15} className="mr-1.5" />
                  Clear filters
                </Button>
              )}
            </div>

            <div className="grid gap-3 lg:grid-cols-[minmax(250px,1.5fr)_minmax(180px,0.7fr)]">
              <div className="relative">
                <Search
                  size={18}
                  className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
                />
                <Input
                  placeholder="Search item, code, supplier or location..."
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                  className="h-11 rounded-xl border-slate-200 bg-slate-50/70 pl-10 focus-visible:ring-[#116B70]"
                />
              </div>

              <div className="relative">
                <SlidersHorizontal
                  size={16}
                  className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
                />
                <select
                  aria-label="Filter by category"
                  value={category}
                  onChange={(event) => setCategory(event.target.value)}
                  className="h-11 w-full appearance-none rounded-xl border border-slate-200 bg-slate-50/70 pl-10 pr-4 text-sm text-slate-700 outline-none transition focus:border-[#116B70] focus:ring-2 focus:ring-[#116B70]/10"
                >
                  <option value="ALL">All categories</option>
                  {categories.map((itemCategory) => (
                    <option key={itemCategory} value={itemCategory}>
                      {itemCategory}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {stockFilters.map((filter) => {
                const active = stockFilter === filter.value;

                return (
                  <button
                    key={filter.value}
                    type="button"
                    onClick={() => setStockFilter(filter.value)}
                    className={`rounded-full border px-4 py-2 text-sm font-medium transition ${
                      active
                        ? "border-[#116B70] bg-[#116B70] text-white shadow-sm"
                        : "border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:bg-slate-50"
                    }`}
                  >
                    {filter.label}
                    {filter.value === "ALL" && (
                      <span className="ml-2 text-xs opacity-75">
                        {stats.total}
                      </span>
                    )}
                    {filter.value === "IN_STOCK" && (
                      <span className="ml-2 text-xs opacity-75">
                        {stats.inStock}
                      </span>
                    )}
                    {filter.value === "LOW_STOCK" && (
                      <span className="ml-2 text-xs opacity-75">
                        {stats.lowStock}
                      </span>
                    )}
                    {filter.value === "OUT_OF_STOCK" && (
                      <span className="ml-2 text-xs opacity-75">
                        {stats.outOfStock}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </CardContent>
        </Card>

        {/* Results */}
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-lg font-bold text-slate-900">
              Stock records
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Showing {filteredItems.length} of {items.length} item types
            </p>
          </div>
          {hasFilters && (
            <Badge
              variant="outline"
              className="w-fit rounded-full border-teal-200 bg-teal-50 px-3 py-1 text-teal-800"
            >
              Filters applied
            </Badge>
          )}
        </div>

        {filteredItems.length > 0 ? (
          <InventoryTable items={filteredItems} />
        ) : (
          <Card className="rounded-2xl border-dashed border-slate-300 shadow-none">
            <CardContent className="flex flex-col items-center px-6 py-14 text-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-100 text-slate-500">
                <Search size={25} />
              </div>
              <h3 className="mt-4 font-semibold text-slate-900">
                No inventory items found
              </h3>
              <p className="mt-2 max-w-sm text-sm leading-6 text-slate-500">
                Try another search term or remove filters to see more stock
                records.
              </p>
              <Button
                variant="outline"
                className="mt-5 rounded-xl"
                onClick={clearFilters}
              >
                <X size={15} className="mr-2" />
                Clear filters
              </Button>
            </CardContent>
          </Card>
        )}

        <p className="text-center text-xs text-slate-400">
          Export includes the currently filtered inventory records
        </p>
      </div>
    </AppShell>
  );
}

function SummaryCard({
  icon: Icon,
  label,
  value,
  description,
  iconClass,
}: {
  icon: typeof Package;
  label: string;
  value: number;
  description: string;
  iconClass: string;
}) {
  return (
    <Card className="rounded-2xl border-slate-200/80 shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md">
      <CardContent className="p-5">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-sm font-medium text-slate-500">{label}</p>
            <p className="mt-2 text-3xl font-bold tracking-tight text-slate-900">
              {value.toLocaleString("en-IN")}
            </p>
          </div>
          <div
            className={`flex h-11 w-11 items-center justify-center rounded-xl ${iconClass}`}
          >
            <Icon size={21} />
          </div>
        </div>
        <p className="mt-3 text-xs text-slate-500">{description}</p>
      </CardContent>
    </Card>
  );
}