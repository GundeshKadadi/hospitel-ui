import AppShell from "@/components/layout/app-shell";

export default function MedicinesPage() {
  return (
    <AppShell>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-[#10243B]">
            Medicines
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Manage medicine records and pharmacy stock.
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <p className="text-sm text-slate-600">
            Medicine inventory management will appear here.
          </p>
        </div>
      </div>
    </AppShell>
  );
}