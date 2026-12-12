
"use client";
import { ArrowLeft, ClipboardCheck, Package, ShieldCheck, Truck } from "lucide-react";
import { useRouter } from "next/navigation";

import AppShell from "@/components/layout/app-shell";
import PurchaseForm from "@/components/inventory/purchase-form";

export default function NewPurchasePage() {
  const router = useRouter();

  return (
    <AppShell>
      <div className="space-y-7">
        {/* Hero */}
        <section className="relative isolate overflow-hidden rounded-3xl bg-gradient-to-br from-[#10243B] via-[#153D54] to-[#116B70] p-6 text-white shadow-lg shadow-slate-900/10 sm:p-8">
          <div className="pointer-events-none absolute -right-16 -top-24 -z-10 h-72 w-72 rounded-full border border-white/10" />
          <div className="pointer-events-none absolute -right-2 -top-12 -z-10 h-52 w-52 rounded-full border border-white/10" />

          <button
            type="button"
            onClick={() => router.push("/inventory")}
            className="mb-5 inline-flex items-center gap-2 text-sm text-teal-100 transition hover:text-white"
          >
            <ArrowLeft size={16} />
            Back to Inventory
          </button>

          <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <div className="mb-3 flex w-fit items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-xs font-medium text-teal-100">
                <Truck size={14} />
                PROCUREMENT & SUPPLY
              </div>

              <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
                New Purchase Order
              </h1>

              <p className="mt-3 text-sm leading-6 text-slate-200 sm:text-base">
                Create and review purchase requests for medicines,
                consumables, laboratory supplies and other hospital
                inventory.
              </p>
            </div>

            <div className="rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur-sm">
              <div className="flex items-center gap-3">
                <div className="rounded-xl bg-white/10 p-2.5 text-teal-100">
                  <ClipboardCheck size={22} />
                </div>
                <div>
                  <p className="text-sm font-semibold">Purchase workflow</p>
                  <p className="mt-1 text-xs text-slate-200">
                    Request · Review · Receive
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Workflow */}
        <section>
          <div className="mb-4">
            <h2 className="text-lg font-bold text-slate-900">
              Procurement Workflow
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Follow the key stages for a controlled inventory purchase.
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            <WorkflowCard
              step="01"
              title="Purchase Request"
              description="Select the items, quantities and supplier details."
              icon={<Package size={20} />}
              active
            />
            <WorkflowCard
              step="02"
              title="Review & Approval"
              description="Validate pricing, budget and approval requirements."
              icon={<ShieldCheck size={20} />}
            />
            <WorkflowCard
              step="03"
              title="Receive Stock"
              description="Verify delivered quantities before updating inventory."
              icon={<Truck size={20} />}
            />
          </div>
        </section>

        {/* Form */}
        <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="flex items-start gap-3 border-b border-slate-100 p-5 sm:p-6">
            <div className="rounded-xl bg-teal-50 p-2.5 text-teal-700">
              <ClipboardCheck size={21} />
            </div>
            <div>
              <h2 className="font-bold text-slate-900">
                Purchase Order Details
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                Enter the purchase information below.
              </p>
            </div>
          </div>

          <div className="p-4 sm:p-6">
            <PurchaseForm />
          </div>
        </section>

        {/* Safety notice */}
        <div className="flex items-start gap-3 rounded-2xl border border-amber-200 bg-amber-50 p-4 sm:p-5">
          <div className="rounded-xl bg-amber-100 p-2 text-amber-700">
            <ShieldCheck size={19} />
          </div>
          <div>
            <p className="text-sm font-semibold text-amber-900">
              Before submitting a purchase
            </p>
            <p className="mt-1 text-sm leading-5 text-amber-800">
              Confirm supplier details, item specifications, quantity,
              unit price and expected delivery date. For medicines and
              clinical supplies, verify applicable quality and expiry
              requirements when goods are received.
            </p>
          </div>
        </div>
      </div>
    </AppShell>
  );
}

function WorkflowCard({
  step,
  title,
  description,
  icon,
  active = false,
}: {
  step: string;
  title: string;
  description: string;
  icon: React.ReactNode;
  active?: boolean;
}) {
  return (
    <div
      className={`rounded-2xl border p-5 transition ${
        active
          ? "border-teal-200 bg-teal-50/60 shadow-sm"
          : "border-slate-200 bg-white hover:border-slate-300"
      }`}
    >
      <div className="flex items-start justify-between gap-3">
        <div
          className={`rounded-xl p-2.5 ${
            active
              ? "bg-teal-100 text-teal-800"
              : "bg-slate-100 text-slate-600"
          }`}
        >
          {icon}
        </div>
        <span className="text-xs font-bold tracking-wider text-slate-400">
          STEP {step}
        </span>
      </div>

      <h3 className="mt-4 font-semibold text-slate-900">{title}</h3>
      <p className="mt-1 text-sm leading-5 text-slate-500">{description}</p>
    </div>
  );
}