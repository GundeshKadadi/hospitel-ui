"use client";

import {
  AlertTriangle,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  ClipboardList,
  Clock3,
  PackageCheck,
  Pill,
  Plus,
  ShieldCheck,
  ShoppingBasket,
} from "lucide-react";
import { useRouter } from "next/navigation";

import AppShell from "@/components/layout/app-shell";
import PharmacyStatCard from "@/components/pharmacy/pharmacy-stat-card";
import PharmacyOrderTable, {
  type PharmacyOrder,
} from "@/components/pharmacy/pharmacy-order-table";
import { Button } from "@/components/ui/button";
import { recordText, recordTextList } from "@/lib/module-records";
import { useModuleRecords } from "@/lib/use-module-records";

type PharmacyData = Record<string, unknown>;

function SectionHeading({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <div>
      <h2 className="text-base font-semibold tracking-tight text-slate-900">
        {title}
      </h2>
      <p className="mt-1 text-sm text-slate-500">{description}</p>
    </div>
  );
}

export default function PharmacyPage() {
  const router = useRouter();
  const { records } = useModuleRecords<PharmacyData>("pharmacy");
  const allowedStatuses: PharmacyOrder["status"][] = [
    "PENDING", "VERIFIED", "READY", "DISPENSED", "CANCELLED",
  ];
  const orders: PharmacyOrder[] = records
    .filter((record) => record.data.recordType !== "medicine")
    .map((record) => {
      const data = record.data;
      const rawStatus = recordText(data, "status", record.status).toUpperCase();
      return {
        id: record.id,
        prescriptionNumber: recordText(data, "prescriptionNumber", record.title),
        patientId: recordText(data, "patientId", "Not linked"),
        patientName: recordText(data, "patientName", "Patient not specified"),
        doctor: recordText(data, "doctor", "Not assigned"),
        department: recordText(data, "department", "Unassigned"),
        medicines: recordTextList(data, "medicines"),
        orderedAt: recordText(data, "orderedAt", record.createdAt),
        status: allowedStatuses.includes(rawStatus as PharmacyOrder["status"])
          ? rawStatus as PharmacyOrder["status"]
          : "PENDING",
        priority: recordText(data, "priority", "NORMAL").toUpperCase() === "URGENT" ? "URGENT" : "NORMAL",
      };
    });
  const workflowStages = [
    { title: "Pending verification", description: "Prescriptions awaiting review", count: orders.filter((order) => order.status === "PENDING").length, icon: ClipboardList, color: "text-amber-700", iconBg: "bg-amber-50", dot: "bg-amber-500" },
    { title: "Ready for dispensing", description: "Verified and awaiting handover", count: orders.filter((order) => ["VERIFIED", "READY"].includes(order.status)).length, icon: PackageCheck, color: "text-blue-700", iconBg: "bg-blue-50", dot: "bg-blue-500" },
    { title: "Completed", description: "Medicines dispensed", count: orders.filter((order) => order.status === "DISPENSED").length, icon: CheckCircle2, color: "text-emerald-700", iconBg: "bg-emerald-50", dot: "bg-emerald-500" },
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
                Clinical operations / Pharmacy
              </div>

              <div className="flex items-start gap-4">
                <div className="hidden h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-white/15 bg-white/10 sm:flex">
                  <Pill size={27} className="text-teal-200" />
                </div>

                <div>
                  <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
                    Pharmacy Management
                  </h1>
                  <p className="mt-2 max-w-xl text-sm leading-6 text-slate-300 sm:text-base">
                    Coordinate prescriptions, verify medication orders,
                    manage dispensing, and monitor medicine availability
                    across your hospital.
                  </p>
                </div>
              </div>

              <div className="mt-5 flex flex-wrap items-center gap-3 text-xs text-slate-300 sm:text-sm">
                <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-2">
                  <ClipboardList size={14} className="text-teal-200" />
                  Prescription workflow
                </span>

                <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-2">
                  <ShieldCheck size={14} className="text-teal-200" />
                  Medication safety
                </span>
              </div>
            </div>

            <div className="flex shrink-0 flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
              <Button
                variant="outline"
                onClick={() => router.push("/pharmacy/medicines")}
                className="h-11 gap-2 border-white/25 bg-white/10 px-5 text-white hover:bg-white/20 hover:text-white"
              >
                <Pill size={17} />
                Medicine Inventory
              </Button>

              <Button
                onClick={() =>
                  router.push("/pharmacy/prescriptions/new")
                }
                className="h-11 gap-2 bg-white px-5 font-semibold text-[#10243B] hover:bg-teal-50"
              >
                <Plus size={17} />
                New Prescription
                <ArrowRight size={15} />
              </Button>
            </div>
          </div>
        </section>

        {/* Statistics */}
        <section>
          <div className="mb-4">
            <SectionHeading
              title="Pharmacy overview"
              description="Today's prescription and inventory indicators"
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <PharmacyStatCard
              title="Today's Prescriptions"
              value="36"
              description="8 new prescriptions"
              icon={ClipboardList}
            />

            <PharmacyStatCard
              title="Pending Dispensing"
              value="9"
              description="3 urgent prescriptions"
              icon={Clock3}
            />

            <PharmacyStatCard
              title="Ready for Pickup"
              value="6"
              description="Awaiting patient / ward"
              icon={PackageCheck}
            />

            <PharmacyStatCard
              title="Low Stock Medicines"
              value="7"
              description="Requires replenishment"
              icon={AlertTriangle}
            />
          </div>
        </section>

        {/* Priority alert */}
        <section className="overflow-hidden rounded-2xl border border-amber-200 bg-white shadow-sm">
          <div className="flex flex-col gap-4 p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5">
            <div className="flex items-start gap-3">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-amber-50 text-amber-700">
                <AlertTriangle size={21} />
              </div>

              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h2 className="text-sm font-semibold text-slate-900">
                    Pharmacy operational alert
                  </h2>

                  <span className="rounded-full bg-amber-100 px-2.5 py-1 text-xs font-semibold text-amber-800">
                    Priority review
                  </span>
                </div>

                <p className="mt-1 max-w-2xl text-sm leading-5 text-slate-500">
                  Three urgent prescriptions are awaiting dispensing.
                  Medication clearance is also pending for one inpatient
                  discharge in this demo scenario.
                </p>
              </div>
            </div>

            <Button
              variant="outline"
              onClick={() => router.push("/pharmacy/prescriptions/new")}
              className="h-10 shrink-0 gap-2 border-amber-200 text-amber-800 hover:bg-amber-50"
            >
              Review workflow
              <ArrowRight size={15} />
            </Button>
          </div>

          <div className="h-1 bg-gradient-to-r from-amber-400 via-amber-200 to-transparent" />
        </section>

        {/* Prescription workflow */}
        <section className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm sm:p-6">
          <div className="mb-5 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <SectionHeading
              title="Prescription workflow"
              description="An overview of prescriptions across key dispensing stages"
            />

            <span className="inline-flex w-fit items-center gap-2 rounded-full bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-500">
              <Clock3 size={14} />
              Daily snapshot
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
                      className={`flex h-10 w-10 items-center justify-center rounded-xl ${stage.iconBg} ${stage.color}`}
                    >
                      <Icon size={20} />
                    </div>

                    <span
                      className={`h-2.5 w-2.5 rounded-full ${stage.dot}`}
                    />
                  </div>

                  <div className="mt-4 flex items-end justify-between gap-3">
                    <div>
                      <h3 className="text-sm font-semibold text-slate-800">
                        {stage.title}
                      </h3>
                      <p className="mt-1 text-xs leading-5 text-slate-500">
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
            Workflow counts are illustrative and are not calculated from the
            prescription records below.
          </p>
        </section>

        {/* Prescription queue */}
        <section className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm">
          <div className="flex flex-col gap-3 border-b border-slate-100 px-5 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-6">
            <div className="flex items-start gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-teal-50 text-teal-700">
                <ClipboardList size={20} />
              </div>

              <div>
                <h2 className="text-base font-semibold text-slate-900">
                  Prescription queue
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                  Review patient prescriptions, priority, and dispensing status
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
                onClick={() =>
                  router.push("/pharmacy/prescriptions/new")
                }
                className="h-9 gap-2"
              >
                <Plus size={15} />
                Create order
              </Button>
            </div>
          </div>

          <div className="p-3 sm:p-5">
            <PharmacyOrderTable orders={orders} />
          </div>
        </section>

        {/* Inventory shortcut */}
        <section className="rounded-2xl border border-slate-200 bg-gradient-to-r from-white to-slate-50 p-5 shadow-sm sm:p-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-start gap-3">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-teal-50 text-teal-700">
                <ShoppingBasket size={21} />
              </div>

              <div>
                <h2 className="text-sm font-semibold text-slate-900">
                  Medicine inventory
                </h2>
                <p className="mt-1 max-w-xl text-sm leading-5 text-slate-500">
                  Review available medicines and investigate low-stock
                  items before replenishment is needed.
                </p>
              </div>
            </div>

            <Button
              variant="outline"
              onClick={() => router.push("/pharmacy/medicines")}
              className="h-10 shrink-0 gap-2"
            >
              Open medicines
              <ArrowUpRight size={16} />
            </Button>
          </div>
        </section>

        {/* Medication safety reminder */}
        <div className="flex items-start gap-3 rounded-xl border border-slate-200 bg-slate-50/80 p-4">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white text-slate-500 shadow-sm">
            <ShieldCheck size={18} />
          </div>

          <div>
            <p className="text-sm font-medium text-slate-700">
              Medication safety comes first
            </p>
            <p className="mt-1 text-xs leading-5 text-slate-500">
              Confirm patient identity, prescription validity, medicine,
              dosage, and dispensing instructions according to hospital
              policy before completing a medication handover.
            </p>
          </div>
        </div>
      </div>
    </AppShell>
  );
}