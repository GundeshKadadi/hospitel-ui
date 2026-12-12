"use client";

import {
  AlertCircle,
  ArrowDownRight,
  ArrowRight,
  Beaker,
  CheckCircle2,
  Clock3,
  FlaskConical,
  Plus,
  TestTube,
  Timer,
} from "lucide-react";
import { useRouter } from "next/navigation";

import AppShell from "@/components/layout/app-shell";
import LabStatCard from "@/components/laboratory/lab-stat-card";
import LabOrderTable, {
  type LabOrder,
} from "@/components/laboratory/lab-order-table";
import { Button } from "@/components/ui/button";
import { recordText, recordTextList } from "@/lib/module-records";
import { useModuleRecords } from "@/lib/use-module-records";

type LabData = Record<string, unknown>;

export default function LaboratoryPage() {
  const router = useRouter();
  const { records } = useModuleRecords<LabData>("laboratory");
  const allowedStatuses: LabOrder["status"][] = [
    "ORDERED", "SAMPLE_COLLECTED", "PROCESSING", "RESULT_READY", "COMPLETED",
  ];
  const orders: LabOrder[] = records
    .filter((record) => record.data.recordType !== "result")
    .map((record) => {
      const data = record.data;
      const rawStatus = recordText(data, "status", record.status).toUpperCase();
      return {
        id: record.id,
        orderNumber: recordText(data, "orderNumber", record.title),
        patientId: recordText(data, "patientId", "Not linked"),
        patientName: recordText(data, "patientName", "Patient not specified"),
        doctor: recordText(data, "doctor", "Not assigned"),
        department: recordText(data, "department", "Unassigned"),
        tests: recordTextList(data, "tests"),
        orderedAt: recordText(data, "orderedAt", record.createdAt),
        status: allowedStatuses.includes(rawStatus as LabOrder["status"])
          ? rawStatus as LabOrder["status"]
          : "ORDERED",
        priority: recordText(data, "priority", "NORMAL").toUpperCase() === "URGENT" ? "URGENT" : "NORMAL",
      };
    });
  const workflow = [
    { label: "Ordered", description: "Awaiting collection", count: String(orders.filter((order) => order.status === "ORDERED").length), icon: TestTube, color: "text-amber-600", background: "bg-amber-50", indicator: "bg-amber-400" },
    { label: "Processing", description: "Tests in progress", count: String(orders.filter((order) => ["SAMPLE_COLLECTED", "PROCESSING"].includes(order.status)).length), icon: FlaskConical, color: "text-blue-600", background: "bg-blue-50", indicator: "bg-blue-500" },
    { label: "Results ready", description: "Ready for review", count: String(orders.filter((order) => ["RESULT_READY", "COMPLETED"].includes(order.status)).length), icon: CheckCircle2, color: "text-emerald-600", background: "bg-emerald-50", indicator: "bg-emerald-500" },
  ];

  return (
    <AppShell>
      <div className="space-y-6">
        {/* Hero header */}
        <section className="relative isolate overflow-hidden rounded-3xl bg-gradient-to-br from-[#10243B] via-[#15384B] to-[#116B70] px-5 py-7 text-white shadow-lg sm:px-8 sm:py-8">
          <div className="pointer-events-none absolute -right-12 -top-24 -z-10 h-72 w-72 rounded-full border border-white/10" />
          <div className="pointer-events-none absolute -right-2 -top-12 -z-10 h-52 w-52 rounded-full border border-white/10" />
          <div className="pointer-events-none absolute bottom-[-100px] right-1/3 -z-10 h-48 w-48 rounded-full bg-teal-400/10 blur-3xl" />

          <div className="relative flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-teal-300/25 bg-white/10 px-3 py-1.5 text-xs font-medium text-teal-100">
                <span className="h-2 w-2 rounded-full bg-teal-300" />
                Clinical services / Laboratory
              </div>

              <div className="flex items-start gap-4">
                <div className="hidden h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-white/15 bg-white/10 sm:flex">
                  <Beaker size={27} className="text-teal-200" />
                </div>

                <div>
                  <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
                    Laboratory
                  </h1>
                  <p className="mt-2 max-w-xl text-sm leading-6 text-slate-300 sm:text-base">
                    Manage investigations, track sample processing, and
                    monitor diagnostic results across hospital departments.
                  </p>
                </div>
              </div>

              <div className="mt-5 flex flex-wrap items-center gap-3 text-xs text-slate-300 sm:text-sm">
                <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-2">
                  <Clock3 size={14} className="text-teal-200" />
                  Daily lab operations
                </span>
                <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-2">
                  <TestTube size={14} className="text-teal-200" />
                  Sample-to-result workflow
                </span>
              </div>
            </div>

            <div className="flex shrink-0 flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
              <Button
                variant="outline"
                onClick={() => router.push("/laboratory/orders/new")}
                className="h-11 gap-2 border-white/25 bg-white/10 px-5 text-white hover:bg-white/20 hover:text-white"
              >
                <Plus size={17} />
                New Lab Order
              </Button>

              <Button
                onClick={() => router.push("/laboratory/orders/new")}
                className="h-11 gap-2 bg-white px-5 font-semibold text-[#10243B] hover:bg-teal-50"
              >
                <FlaskConical size={17} />
                Order Investigation
                <ArrowRight size={15} />
              </Button>
            </div>
          </div>
        </section>

        {/* Stats */}
        <section>
          <div className="mb-4 flex items-center justify-between gap-3">
            <div>
              <h2 className="text-base font-semibold text-slate-900">
                Laboratory overview
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                Key indicators for today&apos;s operations
              </p>
            </div>

            <span className="hidden items-center gap-2 rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-500 sm:inline-flex">
              <Clock3 size={13} />
              Today&apos;s snapshot
            </span>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <LabStatCard
              title="Today's Orders"
              value="48"
              description="Lab orders today"
              icon={Beaker}
            />

            <LabStatCard
              title="Samples Pending"
              value="9"
              description="Awaiting collection"
              icon={TestTube}
            />

            <LabStatCard
              title="Processing"
              value="14"
              description="Tests currently processing"
              icon={Clock3}
            />

            <LabStatCard
              title="Delayed Results"
              value="3"
              description="Beyond expected turnaround"
              icon={AlertCircle}
            />
          </div>
        </section>

        {/* Delayed results alert */}
        <section className="overflow-hidden rounded-2xl border border-red-200 bg-white shadow-sm">
          <div className="flex flex-col gap-4 p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5">
            <div className="flex items-start gap-3">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-red-50 text-red-600">
                <AlertCircle size={21} />
              </div>

              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h2 className="text-sm font-semibold text-slate-900">
                    Delayed laboratory results
                  </h2>
                  <span className="rounded-full bg-red-100 px-2.5 py-1 text-xs font-semibold text-red-700">
                    3 delayed
                  </span>
                </div>

                <p className="mt-1 max-w-2xl text-sm leading-5 text-slate-500">
                  Some results have exceeded their expected turnaround time
                  and may affect clinical review or discharge planning.
                </p>
              </div>
            </div>

            <div className="flex shrink-0 items-center gap-2 rounded-xl bg-red-50 px-3 py-2 text-sm font-medium text-red-700">
              <ArrowDownRight size={16} />
              Requires review
            </div>
          </div>
          <div className="h-1 bg-gradient-to-r from-red-500 via-red-300 to-transparent" />
        </section>

        {/* Workflow overview */}
        <section className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm sm:p-6">
          <div className="mb-5 flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-base font-semibold text-slate-900">
                Investigation workflow
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                Track investigations through their main stages
              </p>
            </div>

            <div className="mt-2 inline-flex w-fit items-center gap-2 rounded-full bg-slate-50 px-3 py-1.5 text-xs text-slate-500 sm:mt-0">
              <Timer size={14} />
              Turnaround monitoring
            </div>
          </div>

          <div className="grid gap-3 md:grid-cols-3">
            {workflow.map((stage) => {
              const Icon = stage.icon;

              return (
                <div
                  key={stage.label}
                  className="group rounded-xl border border-slate-200 p-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-teal-200 hover:shadow-md"
                >
                  <div className="flex items-center justify-between gap-3">
                    <div
                      className={`flex h-10 w-10 items-center justify-center rounded-xl ${stage.background} ${stage.color}`}
                    >
                      <Icon size={20} />
                    </div>

                    <span
                      className={`h-2.5 w-2.5 rounded-full ${stage.indicator}`}
                    />
                  </div>

                  <div className="mt-4 flex items-end justify-between gap-3">
                    <div>
                      <p className="text-sm font-semibold text-slate-800">
                        {stage.label}
                      </p>
                      <p className="mt-1 text-xs text-slate-500">
                        {stage.description}
                      </p>
                    </div>

                    <span className="text-2xl font-bold tracking-tight text-slate-900">
                      {stage.count}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>

          <p className="mt-4 text-xs leading-5 text-slate-400">
            Workflow totals are illustrative demo values and may not equal
            the summary totals above.
          </p>
        </section>

        {/* Lab orders */}
        <section className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm">
          <div className="flex flex-col gap-3 border-b border-slate-100 px-5 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-6">
            <div className="flex items-start gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-teal-50 text-teal-700">
                <FlaskConical size={20} />
              </div>

              <div>
                <h2 className="text-base font-semibold text-slate-900">
                  Recent lab orders
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                  Review investigation details, priority, and current status
                </p>
              </div>
            </div>

            <div className="inline-flex w-fit items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-600">
              <span className="h-2 w-2 rounded-full bg-teal-500" />
              {orders.length} sample orders
            </div>
          </div>

          <div className="p-3 sm:p-5">
            <LabOrderTable orders={orders} />
          </div>
        </section>

        {/* Footer reminder */}
        <div className="flex items-start gap-3 rounded-xl border border-slate-200 bg-slate-50/80 p-4">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white text-slate-500 shadow-sm">
            <CheckCircle2 size={18} />
          </div>
          <div>
            <p className="text-sm font-medium text-slate-700">
              Diagnostic quality and timely reporting
            </p>
            <p className="mt-1 text-xs leading-5 text-slate-500">
              Verify patient identity, specimen labeling, and result validation
              according to your hospital&apos;s clinical protocols.
            </p>
          </div>
        </div>
      </div>
    </AppShell>
  );
}