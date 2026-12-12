"use client";

import {
  AlertTriangle,
  ArrowDownRight,
  ArrowLeft,
  CheckCircle2,
  ClipboardList,
  Package,
  Pill,
  Plus,
  Search,
  ShieldCheck,
  TrendingUp,
} from "lucide-react";
import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";

import AppShell from "@/components/layout/app-shell";
import MedicineTable, {
  type Medicine,
} from "@/components/pharmacy/medicine-table";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import PageHeading from "@/components/layout/page-heading";

const medicines: Medicine[] = [
  {
    id: "MED-001",
    name: "Aspirin",
    genericName: "Acetylsalicylic Acid",
    category: "Antiplatelet",
    strength: "75 mg",
    unit: "tablets",
    stock: 850,
    reorderLevel: 200,
    status: "IN_STOCK",
  },
  {
    id: "MED-002",
    name: "Atorvastatin",
    genericName: "Atorvastatin",
    category: "Statin",
    strength: "20 mg",
    unit: "tablets",
    stock: 420,
    reorderLevel: 150,
    status: "IN_STOCK",
  },
  {
    id: "MED-003",
    name: "Ceftriaxone",
    genericName: "Ceftriaxone",
    category: "Antibiotic",
    strength: "1 g",
    unit: "vials",
    stock: 48,
    reorderLevel: 50,
    status: "LOW_STOCK",
  },
  {
    id: "MED-004",
    name: "Pantoprazole",
    genericName: "Pantoprazole",
    category: "Gastrointestinal",
    strength: "40 mg",
    unit: "tablets",
    stock: 32,
    reorderLevel: 100,
    status: "LOW_STOCK",
  },
  {
    id: "MED-005",
    name: "Paracetamol",
    genericName: "Paracetamol",
    category: "Analgesic",
    strength: "500 mg",
    unit: "tablets",
    stock: 1200,
    reorderLevel: 300,
    status: "IN_STOCK",
  },
];

export default function MedicinesPage() {
  const router = useRouter();
  const [search, setSearch] = useState("");
  const [stockFilter, setStockFilter] = useState<
    "ALL" | "IN_STOCK" | "LOW_STOCK"
  >("ALL");

  const totalUnits = medicines.reduce(
    (total, medicine) => total + medicine.stock,
    0,
  );

  const lowStockMedicines = medicines.filter(
    (medicine) => medicine.stock <= medicine.reorderLevel,
  );

  const inStockCount = medicines.length - lowStockMedicines.length;

  const filteredMedicines = useMemo(() => {
    const query = search.trim().toLowerCase();

    return medicines.filter((medicine) => {
      const matchesSearch = `${medicine.id} ${medicine.name} ${medicine.genericName} ${medicine.category} ${medicine.strength}`
        .toLowerCase()
        .includes(query);

      const matchesStock =
        stockFilter === "ALL" || medicine.status === stockFilter;

      return matchesSearch && matchesStock;
    });
  }, [search, stockFilter]);

  return (
    <AppShell>
      <div className="space-y-6">
        <Button
          onClick={() => router.push("/pharmacy")}
          variant="ghost"
          className="h-9 gap-2 px-0 text-sm font-medium text-slate-500 hover:bg-transparent hover:text-[#116B70]"
        >
          <ArrowLeft size={17} />
          Back to Pharmacy
        </Button>

        {/* Page heading */}
        <PageHeading
          eyebrow="Pharmacy / Inventory"
          title="Medicine Catalog"
          description="Monitor medicine availability, stock levels, and replenishment needs."
          icon={<Pill size={21} />}
        >
          <Button
            onClick={() =>
              alert("Medicine creation will be connected to the API later.")
            }
            className="h-10 gap-2 rounded-xl bg-[#116B70] px-4 text-sm font-semibold text-white shadow-sm hover:bg-[#0D565B]"
          >
            <Plus size={17} />
            Add Medicine
          </Button>
        </PageHeading>

        {/* Inventory overview */}
        <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <InventoryStat
            title="Medicine Types"
            value={medicines.length.toString()}
            detail="Listed in the catalog"
            icon={<Pill size={20} />}
            tone="teal"
          />

          <InventoryStat
            title="Total Stock Units"
            value={totalUnits.toLocaleString("en-IN")}
            detail="Across all listed medicines"
            icon={<Package size={20} />}
            tone="blue"
          />

          <InventoryStat
            title="In Stock"
            value={inStockCount.toString()}
            detail="Above reorder threshold"
            icon={<CheckCircle2 size={20} />}
            tone="green"
          />

          <InventoryStat
            title="Low Stock"
            value={lowStockMedicines.length.toString()}
            detail="Requires replenishment review"
            icon={<AlertTriangle size={20} />}
            tone="amber"
          />
        </section>

        {/* Low stock alert */}
        {lowStockMedicines.length > 0 && (
          <section className="rounded-2xl border border-amber-200 bg-amber-50/80 p-4 sm:p-5">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
              <div className="flex items-start gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-100 text-amber-700">
                  <AlertTriangle size={20} />
                </div>

                <div>
                  <h2 className="text-sm font-bold text-amber-950">
                    Replenishment attention required
                  </h2>
                  <p className="mt-1 text-sm leading-6 text-amber-900/80">
                    {lowStockMedicines.length} medicine types are at or below
                    their configured reorder level. Review stock and arrange
                    replenishment according to pharmacy policy.
                  </p>

                  <div className="mt-3 flex flex-wrap gap-2">
                    {lowStockMedicines.map((medicine) => (
                      <span
                        key={medicine.id}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-amber-200 bg-white/80 px-2.5 py-1.5 text-xs font-semibold text-amber-900"
                      >
                        <ArrowDownRight size={13} />
                        {medicine.name}: {medicine.stock} {medicine.unit}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <Button
                variant="outline"
                onClick={() => setStockFilter("LOW_STOCK")}
                className="h-9 shrink-0 rounded-xl border-amber-300 bg-white px-3 text-sm font-semibold text-amber-900 hover:bg-amber-100"
              >
                View low stock
              </Button>
            </div>
          </section>
        )}

        {/* Search and filters */}
        <section className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm">
          <div className="border-b border-slate-100 p-5 sm:p-6">
            <div className="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
              <div>
                <h2 className="text-base font-bold text-slate-900">
                  Inventory Directory
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                  Search and review medicine stock information.
                </p>
              </div>

              <div className="relative w-full xl:max-w-sm">
                <Search
                  size={18}
                  className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
                />
                <Input
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                  placeholder="Search name, generic, category..."
                  aria-label="Search medicines"
                  className="h-11 rounded-xl border-slate-200 pl-10 text-sm focus-visible:border-teal-600 focus-visible:ring-teal-600/20"
                />
              </div>
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-2">
              <span className="mr-1 text-xs font-semibold uppercase tracking-wider text-slate-400">
                Stock status
              </span>

              <FilterChip
                active={stockFilter === "ALL"}
                onClick={() => setStockFilter("ALL")}
              >
                All medicines
                <span className="ml-1 rounded-md bg-black/5 px-1.5 py-0.5 text-xs">
                  {medicines.length}
                </span>
              </FilterChip>

              <FilterChip
                active={stockFilter === "IN_STOCK"}
                onClick={() => setStockFilter("IN_STOCK")}
              >
                <CheckCircle2 size={14} />
                In stock
              </FilterChip>

              <FilterChip
                active={stockFilter === "LOW_STOCK"}
                onClick={() => setStockFilter("LOW_STOCK")}
              >
                <AlertTriangle size={14} />
                Low stock
                <span className="ml-1 rounded-md bg-amber-100 px-1.5 py-0.5 text-xs text-amber-800">
                  {lowStockMedicines.length}
                </span>
              </FilterChip>

              {(search || stockFilter !== "ALL") && (
                <Button
                  variant="ghost"
                  onClick={() => {
                    setSearch("");
                    setStockFilter("ALL");
                  }}
                  className="h-8 rounded-lg px-2 text-xs font-semibold text-slate-500 hover:text-[#116B70]"
                >
                  Clear filters
                </Button>
              )}
            </div>
          </div>

          <div className="flex flex-col gap-2 px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
            <div className="flex items-center gap-2 text-sm text-slate-500">
              <ClipboardList size={16} />
              Showing{" "}
              <span className="font-semibold text-slate-800">
                {filteredMedicines.length}
              </span>{" "}
              of {medicines.length} medicine types
            </div>

            <div className="flex items-center gap-2 text-xs text-slate-400">
              <TrendingUp size={14} />
              Stock status is based on configured reorder levels
            </div>
          </div>

          <div className="border-t border-slate-100">
            {filteredMedicines.length > 0 ? (
              <MedicineTable medicines={filteredMedicines} />
            ) : (
              <div className="flex flex-col items-center justify-center px-5 py-14 text-center">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-100 text-slate-400">
                  <Search size={24} />
                </div>
                <h3 className="mt-4 text-sm font-bold text-slate-800">
                  No medicines found
                </h3>
                <p className="mt-1 max-w-sm text-sm leading-6 text-slate-500">
                  Try another search term or change the stock status filter.
                </p>
                <Button
                  variant="outline"
                  onClick={() => {
                    setSearch("");
                    setStockFilter("ALL");
                  }}
                  className="mt-4 h-9 rounded-xl"
                >
                  Reset filters
                </Button>
              </div>
            )}
          </div>
        </section>

        {/* Footer note */}
        <div className="flex items-start gap-2 px-1 text-xs leading-5 text-slate-400">
          <ShieldCheck size={15} className="mt-0.5 shrink-0 text-teal-700" />
          <p>
            Demonstration inventory data. Connect the catalog to live stock,
            batch, expiry, and purchase records before operational use.
          </p>
        </div>
      </div>
    </AppShell>
  );
}

function InventoryStat({
  title,
  value,
  detail,
  icon,
  tone,
}: {
  title: string;
  value: string;
  detail: string;
  icon: React.ReactNode;
  tone: "teal" | "blue" | "green" | "amber";
}) {
  const styles = {
    teal: {
      icon: "bg-teal-50 text-teal-700",
      accent: "bg-teal-500",
    },
    blue: {
      icon: "bg-blue-50 text-blue-700",
      accent: "bg-blue-500",
    },
    green: {
      icon: "bg-emerald-50 text-emerald-700",
      accent: "bg-emerald-500",
    },
    amber: {
      icon: "bg-amber-50 text-amber-700",
      accent: "bg-amber-500",
    },
  };

  return (
    <div className="relative overflow-hidden rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm transition-shadow hover:shadow-md">
      <div
        className={`absolute inset-x-0 top-0 h-1 ${styles[tone].accent}`}
      />

      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-sm font-medium text-slate-500">{title}</p>
          <p className="mt-3 text-3xl font-bold tracking-tight text-slate-900">
            {value}
          </p>
        </div>

        <div
          className={`flex h-11 w-11 items-center justify-center rounded-xl ${styles[tone].icon}`}
        >
          {icon}
        </div>
      </div>

      <p className="mt-3 text-xs leading-5 text-slate-500">{detail}</p>
    </div>
  );
}

function FilterChip({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={`inline-flex h-9 items-center gap-1.5 rounded-xl border px-3 text-sm font-medium transition-colors ${
        active
          ? "border-[#116B70] bg-[#116B70] text-white shadow-sm"
          : "border-slate-200 bg-white text-slate-600 hover:border-teal-200 hover:bg-teal-50 hover:text-[#116B70]"
      }`}
    >
      {children}
    </button>
  );
}