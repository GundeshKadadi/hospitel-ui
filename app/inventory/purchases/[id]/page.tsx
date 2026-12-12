"use client";

import { Suspense, useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import {
  ArrowLeft,
  CheckCircle2,
  Clock3,
  Package,
  PackageCheck,
  ShieldCheck,
  Truck,
  CalendarDays,
  ClipboardCheck,
  CircleDot,
  AlertCircle,
} from "lucide-react";

import AppShell from "@/components/layout/app-shell";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { apiRequest } from "@/lib/api";

type PurchaseItem = {
  name: string;
  quantity: number;
  unit: string;
  rate: number;
};

type PurchaseRecord = {
  id: string;
  title: string;
  status: string;
  createdAt: string;
  data: Record<string, unknown>;
};

type PurchaseResponse = {
  success: boolean;
  data: PurchaseRecord;
};

function formatDate(value: string): string {
  const date = new Date(value);
  return Number.isNaN(date.getTime())
    ? value || "Not recorded"
    : date.toLocaleDateString("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      });
}

function PurchaseDetailsContent() {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const [purchase, setPurchase] = useState<PurchaseRecord | null>(null);
  const [receiving, setReceiving] = useState(false);

  useEffect(() => {
    let isCurrent = true;
    void apiRequest<PurchaseResponse>(`/inventory/${encodeURIComponent(params.id)}`)
      .then((response) => {
        if (isCurrent) setPurchase(response.data);
      })
      .catch((error: unknown) => {
        console.error("Loading purchase order failed:", error);
      });
    return () => {
      isCurrent = false;
    };
  }, [params.id]);

  const data = purchase?.data;
  const purchaseStatus = purchase?.status ?? "ORDERED";
  const items = Array.isArray(data?.items)
    ? (data.items as PurchaseItem[]).map((item) => ({
        ...item,
        received: purchaseStatus === "RECEIVED" ? item.quantity : 0,
      }))
    : [];
  const supplier = typeof data?.supplier === "string" ? data.supplier : "Not assigned";
  const purchaseNumber = typeof data?.purchaseNumber === "string" ? data.purchaseNumber : purchase?.title ?? "Loading purchase...";
  const expectedDate = typeof data?.expectedDate === "string" ? data.expectedDate : "Not scheduled";
  const orderDate = typeof data?.orderDate === "string" ? data.orderDate : purchase?.createdAt ?? "";
  const total = Number(data?.totalAmount ?? items.reduce((sum, item) => sum + item.quantity * item.rate, 0));
  const orderedQuantity = items.reduce((sum, item) => sum + item.quantity, 0);
  const receivedQuantity = purchaseStatus === "RECEIVED" ? orderedQuantity : 0;
  const pendingQuantity = Math.max(0, orderedQuantity - receivedQuantity);
  const receivedPercentage = orderedQuantity ? Math.round((receivedQuantity / orderedQuantity) * 100) : 0;
  const workflow = [
    { title: "Purchase created", description: "Purchase order generated", completed: Boolean(purchase) },
    { title: "Order sent", description: "Supplier order confirmed", completed: purchaseStatus !== "DRAFT" },
    { title: "Goods received", description: "Delivery recorded", completed: purchaseStatus === "RECEIVED" },
    { title: "Stock updated", description: "Inventory records synchronized", completed: purchaseStatus === "RECEIVED" },
  ];

  async function receiveStock() {
    if (!purchase) return;
    setReceiving(true);
    try {
      const response = await apiRequest<{ success: boolean; data: { purchase: PurchaseRecord } }>(
        `/inventory/purchases/${encodeURIComponent(purchase.id)}/receive`,
        { method: "POST", body: {} },
      );
      setPurchase(response.data.purchase);
    } catch (error) {
      alert(error instanceof Error ? error.message : "Unable to receive purchase order.");
    } finally {
      setReceiving(false);
    }
  }

  const currency = (amount: number) =>
    `₹${amount.toLocaleString("en-IN", {
      maximumFractionDigits: 2,
    })}`;

  return (
    <AppShell>
      <div className="mx-auto max-w-[1500px] space-y-6">
        {/* Back navigation */}
        <Button
          variant="ghost"
          className="-ml-3 gap-2 text-slate-600 hover:text-slate-950"
          onClick={() => router.push("/inventory/purchases")}
        >
          <ArrowLeft size={16} />
          Back to Purchases
        </Button>

        {/* Hero */}
        <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#10243B] via-[#153D54] to-[#116B70] p-6 text-white shadow-lg sm:p-8">
          <div className="pointer-events-none absolute -right-12 -top-20 h-64 w-64 rounded-full border border-white/10" />
          <div className="pointer-events-none absolute -right-2 -top-8 h-44 w-44 rounded-full border border-white/10" />
          <div className="pointer-events-none absolute bottom-0 right-36 h-24 w-24 rounded-full bg-teal-300/10 blur-2xl" />

          <div className="relative flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
            <div>
              <div className="mb-4 flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-semibold text-teal-100">
                  <Package size={14} />
                  INVENTORY / PURCHASE ORDER
                </span>

                <Badge className="border border-amber-300/30 bg-amber-400/15 text-amber-100 hover:bg-amber-400/15">
                  <Clock3 size={13} className="mr-1" />
                  {purchaseStatus.replaceAll("_", " ")}
                </Badge>
              </div>

              <p className="text-sm font-medium text-slate-300">
                {purchaseNumber}
              </p>

              <h1 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
                Purchase Order Details
              </h1>

              <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-300 sm:text-base">
                Track supplier deliveries, verify received quantities, and
                monitor stock receipt progress for this purchase order.
              </p>

              <div className="mt-5 flex flex-wrap gap-x-5 gap-y-3 text-sm text-slate-200">
                <span className="flex items-center gap-2">
                  <PackageCheck size={16} className="text-teal-300" />
                  {supplier}
                </span>
                <span className="flex items-center gap-2">
                  <CalendarDays size={16} className="text-teal-300" />
                  Ordered {formatDate(orderDate)}
                </span>
                <span className="flex items-center gap-2">
                  <Truck size={16} className="text-teal-300" />
                  Expected {formatDate(expectedDate)}
                </span>
              </div>
            </div>

            <div className="w-full rounded-2xl border border-white/15 bg-white/10 p-5 backdrop-blur-sm lg:max-w-xs">
              <p className="text-sm text-slate-300">Purchase order value</p>
              <p className="mt-2 text-3xl font-bold">
                {currency(total)}
              </p>
              <div className="mt-4 border-t border-white/15 pt-4">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-slate-300">Delivery progress</span>
                  <span className="font-semibold text-teal-200">
                    {receivedPercentage}%
                  </span>
                </div>
                <div className="mt-2 h-2 overflow-hidden rounded-full bg-white/15">
                  <div
                    className="h-full rounded-full bg-teal-300 transition-all"
                    style={{ width: `${receivedPercentage}%` }}
                  />
                </div>
                <p className="mt-2 text-xs text-slate-300">
                  {receivedQuantity.toLocaleString("en-IN")} of{" "}
                  {orderedQuantity.toLocaleString("en-IN")} units received
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Summary cards */}
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <SummaryCard
            icon={ClipboardCheck}
            label="Order Date"
            value={formatDate(orderDate)}
            description="Purchase created"
            iconClass="bg-blue-50 text-blue-700"
          />

          <SummaryCard
            icon={Truck}
            label="Expected Delivery"
            value={formatDate(expectedDate)}
            description="Scheduled delivery date"
            iconClass="bg-violet-50 text-violet-700"
          />

          <SummaryCard
            icon={PackageCheck}
            label="Units Received"
            value={`${receivedQuantity.toLocaleString("en-IN")} / ${orderedQuantity.toLocaleString("en-IN")}`}
            description={`${pendingQuantity} units still pending`}
            iconClass="bg-emerald-50 text-emerald-700"
          />

          <SummaryCard
            icon={ShieldCheck}
            label="Order Value"
            value={currency(total)}
            description="Before any additional charges"
            iconClass="bg-amber-50 text-amber-700"
          />
        </div>

        {/* Items table */}
        <Card className="overflow-hidden rounded-2xl border-slate-200/80 shadow-sm">
          <CardHeader className="border-b border-slate-100 bg-white px-5 py-5 sm:px-6">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <CardTitle className="text-lg font-bold text-slate-900">
                  Purchase Items
                </CardTitle>
                <p className="mt-1 text-sm text-slate-500">
                  Ordered quantities, received stock, and item costs
                </p>
              </div>

              <Badge
                variant="outline"
                className="w-fit rounded-full border-slate-200 bg-slate-50 px-3 py-1 text-slate-600"
              >
                {items.length} items
              </Badge>
            </div>
          </CardHeader>

          <CardContent className="p-0">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[760px] text-sm">
                <thead className="bg-slate-50/80">
                  <tr className="text-left text-xs uppercase tracking-wide text-slate-500">
                    <th className="px-6 py-4 font-semibold">Item</th>
                    <th className="px-4 py-4 font-semibold">Ordered</th>
                    <th className="px-4 py-4 font-semibold">Received</th>
                    <th className="px-4 py-4 font-semibold">Pending</th>
                    <th className="px-4 py-4 font-semibold">Unit rate</th>
                    <th className="px-6 py-4 text-right font-semibold">
                      Total
                    </th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-slate-100">
                  {items.map((item) => {
                    const pending = item.quantity - item.received;
                    const itemTotal = item.quantity * item.rate;

                    return (
                      <tr
                        key={item.name}
                        className="transition-colors hover:bg-slate-50/70"
                      >
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-3">
                            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-teal-50 text-teal-700">
                              <Package size={19} />
                            </div>
                            <div>
                              <p className="font-semibold text-slate-900">
                                {item.name}
                              </p>
                              <p className="mt-1 text-xs text-slate-500">
                                Medical supply
                              </p>
                            </div>
                          </div>
                        </td>

                        <td className="px-4 py-4 font-medium text-slate-700">
                          {item.quantity.toLocaleString("en-IN")}
                          <span className="ml-1 text-xs text-slate-400">
                            {item.unit}
                          </span>
                        </td>

                        <td className="px-4 py-4">
                          <span className="font-semibold text-emerald-700">
                            {item.received.toLocaleString("en-IN")}
                          </span>
                          <div className="mt-1 h-1.5 w-20 overflow-hidden rounded-full bg-slate-100">
                            <div
                              className="h-full rounded-full bg-emerald-500"
                              style={{
                                width: `${(item.received / item.quantity) * 100}%`,
                              }}
                            />
                          </div>
                        </td>

                        <td className="px-4 py-4">
                          {pending === 0 ? (
                            <Badge className="border-0 bg-emerald-50 text-emerald-700 hover:bg-emerald-50">
                              Complete
                            </Badge>
                          ) : (
                            <span className="font-semibold text-amber-700">
                              {pending}{" "}
                              <span className="text-xs font-normal">
                                {item.unit}
                              </span>
                            </span>
                          )}
                        </td>

                        <td className="px-4 py-4 text-slate-600">
                          {currency(item.rate)}
                        </td>

                        <td className="px-6 py-4 text-right font-semibold text-slate-900">
                          {currency(itemTotal)}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>

                <tfoot>
                  <tr className="border-t border-slate-200 bg-slate-50/80">
                    <td
                      colSpan={5}
                      className="px-6 py-4 text-right font-semibold text-slate-600"
                    >
                      Order total
                    </td>
                    <td className="px-6 py-4 text-right text-base font-bold text-slate-900">
                      {currency(total)}
                    </td>
                  </tr>
                </tfoot>
              </table>
            </div>
          </CardContent>
        </Card>

        {/* Workflow */}
        <Card className="rounded-2xl border-slate-200/80 shadow-sm">
          <CardHeader className="px-5 pb-3 pt-5 sm:px-6">
            <CardTitle className="text-lg font-bold text-slate-900">
              Purchase Workflow
            </CardTitle>
            <p className="text-sm text-slate-500">
              Track the order from creation through stock verification
            </p>
          </CardHeader>

          <CardContent className="px-5 pb-6 sm:px-6">
            <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
              {workflow.map((step, index) => (
                <div
                  key={step.title}
                  className={`rounded-2xl border p-4 ${
                    step.completed
                      ? "border-emerald-200 bg-emerald-50/50"
                      : "border-slate-200 bg-white"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div
                      className={`flex h-10 w-10 items-center justify-center rounded-xl ${
                        step.completed
                          ? "bg-emerald-100 text-emerald-700"
                          : "bg-slate-100 text-slate-500"
                      }`}
                    >
                      {step.completed ? (
                        <CheckCircle2 size={20} />
                      ) : index === 2 ? (
                        <Truck size={20} />
                      ) : (
                        <CircleDot size={20} />
                      )}
                    </div>

                    <span className="text-xs font-semibold text-slate-400">
                      STEP 0{index + 1}
                    </span>
                  </div>

                  <p className="mt-4 font-semibold text-slate-900">
                    {step.title}
                  </p>
                  <p className="mt-1 text-xs leading-5 text-slate-500">
                    {step.description}
                  </p>

                  <div className="mt-3">
                    {step.completed ? (
                      <span className="text-xs font-semibold text-emerald-700">
                        Completed
                      </span>
                    ) : (
                      <span className="text-xs font-semibold text-slate-500">
                        Pending
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Pending delivery notice */}
        {pendingQuantity > 0 && (
          <div className="flex flex-col gap-3 rounded-2xl border border-amber-200 bg-amber-50 p-4 sm:flex-row sm:items-start">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-100 text-amber-700">
              <AlertCircle size={20} />
            </div>
            <div>
              <p className="font-semibold text-amber-950">
                Partial delivery pending
              </p>
              <p className="mt-1 text-sm leading-6 text-amber-800">
                {pendingQuantity} units have not yet been received. Verify the
                remaining delivery with ABC Pharma before completing this
                purchase order.
              </p>
            </div>
          </div>
        )}

        {/* Actions */}
        <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
          <Button
            variant="outline"
            className="h-11 rounded-xl border-slate-200 bg-white px-5"
            disabled={receiving || purchaseStatus === "RECEIVED" || !purchase}
            onClick={receiveStock}
          >
            <Truck size={16} className="mr-2" />
            {receiving ? "Receiving Stock..." : purchaseStatus === "RECEIVED" ? "Stock Received" : "Receive Stock"}
          </Button>

          <Button
            className="h-11 rounded-xl bg-[#116B70] px-5 text-white hover:bg-[#0D565A]"
            disabled={receiving || purchaseStatus === "RECEIVED" || !purchase}
            onClick={receiveStock}
          >
            <CheckCircle2 size={16} className="mr-2" />
            {purchaseStatus === "RECEIVED" ? "Purchase Completed" : "Complete Purchase"}
          </Button>
        </div>

        <p className="text-center text-xs text-slate-400">
          Receiving this order updates inventory stock and records each stock-in movement.
        </p>
      </div>
    </AppShell>
  );
}

export default function PurchaseDetailsPage() {
  return (
    <Suspense fallback={null}>
      <PurchaseDetailsContent />
    </Suspense>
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
  value: string;
  description: string;
  iconClass: string;
}) {
  return (
    <Card className="rounded-2xl border-slate-200/80 shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md">
      <CardContent className="p-5">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-sm font-medium text-slate-500">{label}</p>
            <p className="mt-2 text-xl font-bold tracking-tight text-slate-900">
              {value}
            </p>
          </div>

          <div
            className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${iconClass}`}
          >
            <Icon size={21} />
          </div>
        </div>

        <p className="mt-3 text-xs text-slate-500">{description}</p>
      </CardContent>
    </Card>
  );
}