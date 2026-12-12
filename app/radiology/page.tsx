"use client";

import {
  Activity,
  AlertTriangle,
  ArrowRight,
  ArrowUpRight,
  ClipboardList,
  Clock3,
  FileCheck2,
  Plus,
  ScanLine,
  ShieldCheck,
  Stethoscope,
} from "lucide-react";
import { useRouter } from "next/navigation";

import AppShell from "@/components/layout/app-shell";
import RadiologyStatCard from "@/components/radiology/radiology-stat-card";
import RadiologyOrderTable, {
  type RadiologyOrder,
} from "@/components/radiology/radiology-order-table";
import { Button } from "@/components/ui/button";
import { recordText } from "@/lib/module-records";
import { useModuleRecords } from "@/lib/use-module-records";

type RadiologyData = Record<string, unknown>;

export default function RadiologyPage() {
  const router = useRouter();
  const { records } = useModuleRecords<RadiologyData>("radiology");
  const allowedStatuses: RadiologyOrder["status"][] = [
    "ORDERED", "SCHEDULED", "IN_PROGRESS", "REPORT_PENDING", "COMPLETED",
  ];
  const orders: RadiologyOrder[] = records.map((record) => {
    const data = record.data;
    const rawStatus = recordText(data, "status", record.status).toUpperCase();
    return {
      id: record.id,
      orderNumber: recordText(data, "orderNumber", record.title),
      patientId: recordText(data, "patientId", "Not linked"),
      patientName: recordText(data, "patientName", "Patient not specified"),
      doctor: recordText(data, "doctor", "Not assigned"),
      department: recordText(data, "department", "Unassigned"),
      study: recordText(data, "study", record.title),
      modality: recordText(data, "modality", "Not specified"),
      orderedAt: recordText(data, "orderedAt", record.createdAt),
      status: allowedStatuses.includes(rawStatus as RadiologyOrder["status"])
        ? rawStatus as RadiologyOrder["status"]
        : "ORDERED",
      priority: recordText(data, "priority", "NORMAL").toUpperCase() === "URGENT" ? "URGENT" : "NORMAL",
    };
  });
  const workflowStages = [
    { title: "Scheduled", description: "Awaiting imaging", count: String(orders.filter((order) => order.status === "SCHEDULED").length), icon: Clock3, iconBg: "bg-blue-50", iconColor: "text-blue-700", dot: "bg-blue-500" },
    { title: "In progress", description: "Imaging underway", count: String(orders.filter((order) => order.status === "IN_PROGRESS").length), icon: Activity, iconBg: "bg-violet-50", iconColor: "text-violet-700", dot: "bg-violet-500" },
    { title: "Reports pending", description: "Awaiting final report", count: String(orders.filter((order) => order.status === "REPORT_PENDING").length), icon: FileCheck2, iconBg: "bg-amber-50", iconColor: "text-amber-700", dot: "bg-amber-500" },
  ];

  return (
    <AppShell>
      <div className="space-y-6">
        {/* Hero header */}
        <section className="relative isolate overflow-hidden rounded-3xl bg-gradient-to-br from-[#10243B] via-[#15384B] to-[#116B70] px-5 py-7 text-white shadow-lg sm:px-8 sm:py-8">
          <div className="pointer-events-none absolute -right-12 -top-20 -z-10 h-64 w-64 rounded-full border border-white/10" />
          <div className="pointer-events-none absolute right-12 top-0 -z-10 h-40 w-40 rounded-full border border-white/10" />
          <div className="pointer-events-none absolute bottom-[-100px] left-1/2 -z-10 h-52 w-52 rounded-full bg-teal-300/10 blur-3xl" />

          <div className="relative flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-teal-300/25 bg-white/10 px-3 py-1.5 text-xs font-medium text-teal-100">
                <span className="h-2 w-2 rounded-full bg-teal-300" />
                Clinical services / Radiology
              </div>

              <div className="flex items-start gap-4">
                <div className="hidden h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-white/15 bg-white/10 sm:flex">
                  <ScanLine size={27} className="text-teal-200" />
                </div>

                <div>
                  <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
                    Radiology & Imaging
                  </h1>

                  <p className="mt-2 max-w-xl text-sm leading-6 text-slate-300 sm:text-base">
                    Coordinate diagnostic imaging, manage scan schedules,
                    and follow reports from imaging request through
                    clinical review.
                  </p>
                </div>
              </div>

              <div className="mt-5 flex flex-wrap items-center gap-3 text-xs text-slate-300 sm:text-sm">
                <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-2">
                  <Activity size={14} className="text-teal-200" />
                  Imaging operations
                </span>

                <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-2">
                  <FileCheck2 size={14} className="text-teal-200" />
                  Report tracking
                </span>
              </div>
            </div>

            <Button
              onClick={() => router.push("/radiology/orders/new")}
              className="h-11 shrink-0 gap-2 bg-white px-5 font-semibold text-[#10243B] hover:bg-teal-50"
            >
              <Plus size={17} />
              New Imaging Order
              <ArrowRight size={15} />
            </Button>
          </div>
        </section>

        {/* Statistics */}
        <section>
          <div className="mb-4">
            <h2 className="text-base font-semibold text-slate-900">
              Radiology overview
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Imaging workload and reporting indicators
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <RadiologyStatCard
              title="Today's Orders"
              value="29"
              description="6 urgent studies"
              icon={Stethoscope}
            />

            <RadiologyStatCard
              title="Scheduled"
              value="8"
              description="Next scan at 12:30 PM"
              icon={Clock3}
            />

            <RadiologyStatCard
              title="In Progress"
              value="5"
              description="2 CT, 2 X-Ray, 1 MRI"
              icon={Activity}
            />

            <RadiologyStatCard
              title="Reports Pending"
              value="4"
              description="2 reports delayed"
              icon={FileCheck2}
            />
          </div>
        </section>

        {/* Operational alert */}
        <section className="overflow-hidden rounded-2xl border border-amber-200 bg-white shadow-sm">
          <div className="flex flex-col gap-4 p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5">
            <div className="flex items-start gap-3">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-amber-50 text-amber-700">
                <AlertTriangle size={21} />
              </div>

              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h2 className="text-sm font-semibold text-slate-900">
                    Delayed radiology reports
                  </h2>

                  <span className="rounded-full bg-amber-100 px-2.5 py-1 text-xs font-semibold text-amber-800">
                    2 delayed
                  </span>
                </div>

                <p className="mt-1 max-w-2xl text-sm leading-5 text-slate-500">
                  Pending reports may delay clinical decisions and
                  discharge planning. Prioritize review according to
                  clinical urgency and hospital protocol.
                </p>
              </div>
            </div>

            <div className="flex shrink-0 items-center gap-2 rounded-xl bg-amber-50 px-3 py-2 text-sm font-medium text-amber-800">
              <Clock3 size={16} />
              Follow-up required
            </div>
          </div>

          <div className="h-1 bg-gradient-to-r from-amber-400 via-amber-200 to-transparent" />
        </section>

        {/* Workflow overview */}
        <section className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm sm:p-6">
          <div className="mb-5 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-base font-semibold text-slate-900">
                Imaging workflow
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                Follow imaging orders through key operational stages
              </p>
            </div>

            <span className="inline-flex w-fit items-center gap-2 rounded-full bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-500">
              <ScanLine size={14} />
              Workflow overview
            </span>
          </div>

          <div className="grid gap-3 md:grid-cols-3">
            {workflowStages.map((stage) => {
              const Icon = stage.icon;

              return (
                <div
                  key={stage.title}
                  className="group rounded-xl border border-slate-200 p-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-teal-200 hover:shadow-md"
                >
                  <div className="flex items-center justify-between">
                    <div
                      className={`flex h-10 w-10 items-center justify-center rounded-xl ${stage.iconBg} ${stage.iconColor}`}
                    >
                      <Icon size={20} />
                    </div>

                    <span className={`h-2.5 w-2.5 rounded-full ${stage.dot}`} />
                  </div>

                  <div className="mt-4 flex items-end justify-between gap-3">
                    <div>
                      <h3 className="text-sm font-semibold text-slate-800">
                        {stage.title}
                      </h3>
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
            These are illustrative dashboard values and are not calculated
            from the sample order records.
          </p>
        </section>

        {/* Radiology queue */}
        <section className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm">
          <div className="flex flex-col gap-3 border-b border-slate-100 px-5 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-6">
            <div className="flex items-start gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-teal-50 text-teal-700">
                <ClipboardList size={20} />
              </div>

              <div>
                <h2 className="text-base font-semibold text-slate-900">
                  Radiology order queue
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                  Review imaging requests, priorities, and report status
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-600">
                <span className="h-2 w-2 rounded-full bg-teal-500" />
                {orders.length} sample orders
              </span>

              <Button
                variant="outline"
                onClick={() => router.push("/radiology/orders/new")}
                className="h-9 gap-2"
              >
                <Plus size={15} />
                Create order
              </Button>
            </div>
          </div>

          <div className="p-3 sm:p-5">
            <RadiologyOrderTable orders={orders} />
          </div>
        </section>

        {/* Clinical reminder */}
        <div className="flex items-start gap-3 rounded-xl border border-slate-200 bg-slate-50/80 p-4">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white text-slate-500 shadow-sm">
            <ShieldCheck size={18} />
          </div>

          <div>
            <p className="text-sm font-medium text-slate-700">
              Imaging quality and reporting
            </p>
            <p className="mt-1 text-xs leading-5 text-slate-500">
              Confirm patient identity, imaging request details, and
              required safety checks. Reports should be validated by
              authorized professionals and escalated according to clinical
              urgency.
            </p>
          </div>
        </div>

        {/* Inventory of next actions */}
        <button
          type="button"
          onClick={() => router.push("/radiology/orders/new")}
          className="group flex w-full items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-5 text-left shadow-sm transition-all hover:border-teal-200 hover:shadow-md sm:p-6"
        >
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-teal-50 text-teal-700">
              <Plus size={21} />
            </div>

            <div>
              <p className="text-sm font-semibold text-slate-900">
                Create an imaging request
              </p>
              <p className="mt-1 text-sm text-slate-500">
                Start a new radiology order for a patient.
              </p>
            </div>
          </div>

          <ArrowUpRight
            size={20}
            className="shrink-0 text-slate-400 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-teal-700"
          />
        </button>
      </div>
    </AppShell>
  );
}