"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import {
  AlertCircle,
  ArrowDownRight,
  ArrowRight,
  BedDouble,
  CheckCircle2,
  Clock3,
  FileCheck2,
  Filter,
  Plus,
  Search,
  ShieldAlert,
  Stethoscope,
  TriangleAlert,
  Wallet,
} from "lucide-react";

import AppShell from "@/components/layout/app-shell";
import DischargeStatCard from "@/components/discharge/discharge-stat-card";
import DischargeTable, {
  Discharge,
} from "@/components/discharge/discharge-table";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { apiUrl } from "@/lib/api";

type AdmissionRecord = {
  id: string;
  admissionNumber: string;
  status: string;
  admittedAt: string;
  dischargedAt: string | null;
  updatedAt: string;
  notes: string | null;
  patient: { patientNumber: string; firstName: string; lastName: string };
  doctor: { firstName: string; lastName: string };
  bed: { bedNumber: string; ward: { name: string } };
};

const clearanceOwners: Record<string, { blocker: Discharge["blocker"]; owner: string }> = {
  medical: { blocker: "MEDICAL", owner: "Doctor" },
  summary: { blocker: "MEDICAL", owner: "Doctor" },
  nursing: { blocker: "NURSING", owner: "Nursing" },
  pharmacy: { blocker: "PHARMACY", owner: "Pharmacy" },
  billing: { blocker: "BILLING", owner: "Billing Desk" },
  insurance: { blocker: "INSURANCE", owner: "TPA Desk" },
};

function mapDischarge(admission: AdmissionRecord): Discharge {
  let clearances: Record<string, boolean> = {};
  try {
    const savedNotes = admission.notes ? JSON.parse(admission.notes) : {};
    clearances = savedNotes.clearances ?? {};
  } catch {
    clearances = {};
  }

  const pendingClearance = Object.keys(clearanceOwners).find(
    (key) => clearances[key] !== true,
  );
  const blocker = pendingClearance
    ? clearanceOwners[pendingClearance].blocker
    : "NONE";
  const status: Discharge["status"] = !pendingClearance
    ? "READY"
    : blocker === "BILLING" || blocker === "INSURANCE"
      ? "BLOCKED"
      : blocker === "MEDICAL"
        ? "PENDING"
        : "IN_PROGRESS";
  const requestedAt = new Date(admission.updatedAt);
  const elapsedMinutes = Math.max(0, Math.floor((Date.now() - requestedAt.getTime()) / 60_000));

  return {
    id: admission.id,
    dischargeNumber: `DIS-${admission.admissionNumber}`,
    patientId: admission.patient.patientNumber,
    patientName: `${admission.patient.firstName} ${admission.patient.lastName}`.trim(),
    ward: admission.bed.ward.name,
    bed: admission.bed.bedNumber,
    doctor: `Dr ${admission.doctor.firstName} ${admission.doctor.lastName}`,
    admissionDate: new Date(admission.admittedAt).toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    }),
    requestedAt: requestedAt.toLocaleTimeString("en-IN", {
      hour: "2-digit",
      minute: "2-digit",
    }),
    status,
    blocker,
    waitingTime:
      elapsedMinutes < 60
        ? `${elapsedMinutes} min`
        : `${Math.floor(elapsedMinutes / 60)}h ${elapsedMinutes % 60}m`,
    owner: pendingClearance ? clearanceOwners[pendingClearance].owner : "Care team",
    estimatedBedRelease: "Not estimated",
  };
}

type DischargeFilter =
  | "ALL"
  | "BLOCKED"
  | "IN_PROGRESS"
  | "READY"
  | "PENDING";

const filters: { label: string; value: DischargeFilter }[] = [
  { label: "All discharges", value: "ALL" },
  { label: "Blocked", value: "BLOCKED" },
  { label: "In progress", value: "IN_PROGRESS" },
  { label: "Ready", value: "READY" },
  { label: "Pending", value: "PENDING" },
];

export default function DischargePage() {
  const router = useRouter();
  const [discharges, setDischarges] = useState<Discharge[]>([]);
  const [dischargesToday, setDischargesToday] = useState(0);
  const [search, setSearch] = useState("");
  const [activeFilter, setActiveFilter] =
    useState<DischargeFilter>("ALL");

  useEffect(() => {
    let isCurrent = true;
    void fetch(apiUrl("/admissions"), { cache: "no-store", credentials: "include" })
      .then(async (response) => {
        const result = await response.json();
        if (!response.ok || !result.success) {
          throw new Error(result.message || "Unable to load discharge records.");
        }
        return result.data as AdmissionRecord[];
      })
      .then((admissions) => {
        if (isCurrent) {
          const today = new Date();
          setDischargesToday(
            admissions.filter((admission) => {
              if (admission.status !== "DISCHARGED" || !admission.dischargedAt) {
                return false;
              }
              return new Date(admission.dischargedAt).toDateString() === today.toDateString();
            }).length,
          );
          setDischarges(
            admissions
              .filter((admission) => admission.status === "DISCHARGE_PENDING")
              .map(mapDischarge),
          );
        }
      })
      .catch((error: unknown) => {
        console.error("Loading discharge records failed:", error);
      });

    return () => {
      isCurrent = false;
    };
  }, []);

  const blockedCount = discharges.filter(
    (item) => item.status === "BLOCKED",
  ).length;

  const readyCount = discharges.filter(
    (item) => item.status === "READY",
  ).length;

  const inProgressCount = discharges.filter(
    (item) => item.status === "IN_PROGRESS",
  ).length;

  const filteredDischarges = useMemo(() => {
    const query = search.trim().toLowerCase();

    return discharges.filter((item) => {
      const matchesFilter =
        activeFilter === "ALL" || item.status === activeFilter;

      const matchesSearch = [
        item.patientName,
        item.patientId,
        item.dischargeNumber,
        item.ward,
        item.bed,
        item.doctor,
        item.owner,
        item.blocker,
      ]
        .join(" ")
        .toLowerCase()
        .includes(query);

      return matchesFilter && matchesSearch;
    });
  }, [search, activeFilter, discharges]);

  const blockerSummary = [
    {
      name: "Billing clearance",
      team: "Billing Desk",
      count: discharges.filter(
        (item) => item.status === "BLOCKED" && item.blocker === "BILLING",
      ).length,
      icon: Wallet,
      iconClass: "bg-rose-50 text-rose-700",
    },
    {
      name: "Insurance approval",
      team: "TPA Desk",
      count: discharges.filter(
        (item) => item.status === "BLOCKED" && item.blocker === "INSURANCE",
      ).length,
      icon: ShieldAlert,
      iconClass: "bg-amber-50 text-amber-700",
    },
    {
      name: "Pharmacy completion",
      team: "Pharmacy",
      count: discharges.filter(
        (item) =>
          item.status === "IN_PROGRESS" && item.blocker === "PHARMACY",
      ).length,
      icon: FileCheck2,
      iconClass: "bg-violet-50 text-violet-700",
    },
    {
      name: "Medical clearance",
      team: "Doctor",
      count: discharges.filter(
        (item) => item.status === "PENDING" && item.blocker === "MEDICAL",
      ).length,
      icon: Stethoscope,
      iconClass: "bg-blue-50 text-blue-700",
    },
  ];

  return (
    <AppShell>
      <div className="mx-auto max-w-[1500px] space-y-6">
        {/* Hero */}
        <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#10243B] via-[#153D54] to-[#116B70] p-6 text-white shadow-lg sm:p-8">
          <div className="pointer-events-none absolute -right-12 -top-16 h-64 w-64 rounded-full border border-white/10" />
          <div className="pointer-events-none absolute right-12 top-10 h-36 w-36 rounded-full border border-white/10" />
          <div className="pointer-events-none absolute bottom-0 right-40 h-28 w-28 rounded-full bg-teal-300/10 blur-2xl" />

          <div className="relative flex flex-col gap-6 xl:flex-row xl:items-end xl:justify-between">
            <div className="max-w-3xl">
              <div className="mb-4 flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-semibold text-teal-100">
                  <BedDouble size={14} />
                  HOSPITAL OPERATIONS
                </span>

                <Badge className="border border-rose-200/30 bg-rose-400/15 text-rose-100 hover:bg-rose-400/15">
                  <TriangleAlert size={13} className="mr-1" />
                  {blockedCount} blocked
                </Badge>
              </div>

              <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
                Discharge Management
              </h1>

              <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-300 sm:text-base">
                Coordinate medical clearance, pharmacy, billing, and insurance
                workflows to reduce discharge delays and release beds sooner.
              </p>

              <div className="mt-5 flex flex-wrap gap-3">
                <Button
                  className="h-11 rounded-xl bg-white px-4 font-semibold text-[#10243B] hover:bg-slate-100"
                  onClick={() => router.push("/discharge/new")}
                >
                  <Plus size={17} className="mr-2" />
                  Start Discharge
                </Button>

                <Button
                  variant="outline"
                  className="h-11 rounded-xl border-white/25 bg-white/10 px-4 text-white hover:bg-white/15 hover:text-white"
                  onClick={() => router.push("/capacity")}
                >
                  <BedDouble size={17} className="mr-2" />
                  View Capacity
                  <ArrowRight size={15} className="ml-2" />
                </Button>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 sm:min-w-[320px]">
              <div className="rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur-sm">
                <Clock3 size={20} className="text-amber-200" />
                <p className="mt-3 text-2xl font-bold">{blockedCount}</p>
                <p className="mt-1 text-xs text-slate-300">
                  Blocked discharges
                </p>
              </div>

              <div className="rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur-sm">
                <CheckCircle2 size={20} className="text-teal-200" />
                <p className="mt-3 text-2xl font-bold">{readyCount}</p>
                <p className="mt-1 text-xs text-slate-300">
                  Ready to release
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Summary cards */}
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <DischargeStatCard
            title="Discharges Today"
            value={String(dischargesToday)}
            description="Completed today"
            icon={CheckCircle2}
          />

          <DischargeStatCard
            title="Pending"
            value={String(
              discharges.filter((item) => !["READY", "COMPLETED"].includes(item.status)).length,
            )}
            description="Awaiting completion"
            icon={Clock3}
          />

          <DischargeStatCard
            title="Blocked"
            value={String(blockedCount)}
            description="Require immediate action"
            icon={TriangleAlert}
          />

          <DischargeStatCard
            title="Ready"
            value={String(readyCount)}
            description="Can release bed"
            icon={BedDouble}
          />
        </div>

        {/* Capacity alert */}
        {blockedCount > 0 && (
          <section className="overflow-hidden rounded-2xl border border-rose-200 bg-white shadow-sm">
            <div className="flex flex-col gap-4 p-5 sm:flex-row sm:items-start sm:justify-between sm:p-6">
              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-rose-100 text-rose-700">
                  <AlertCircle size={22} />
                </div>

                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h2 className="font-bold text-slate-900">
                      Discharge Intelligence Alert
                    </h2>
                    <Badge className="border-0 bg-rose-100 text-rose-700 hover:bg-rose-100">
                      Action required
                    </Badge>
                  </div>

                  <p className="mt-2 max-w-3xl text-sm leading-6 text-slate-600">
                    {blockedCount} discharges are blocked by unresolved
                    administrative clearances. Resolving these blockers may
                    help release occupied beds for waiting admissions.
                  </p>

                  <div className="mt-4 flex flex-wrap gap-3">
                    <div className="rounded-xl bg-rose-50 px-3 py-2">
                      <p className="text-xs text-rose-600">Blocked cases</p>
                      <p className="mt-0.5 text-lg font-bold text-rose-800">
                        {blockedCount}
                      </p>
                    </div>

                    <div className="rounded-xl bg-slate-50 px-3 py-2">
                      <p className="text-xs text-slate-500">
                        Potential beds affected
                      </p>
                      <p className="mt-0.5 text-lg font-bold text-slate-900">
                        {blockedCount}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <Button
                variant="outline"
                className="shrink-0 rounded-xl border-rose-200 text-rose-700 hover:bg-rose-50"
                onClick={() => setActiveFilter("BLOCKED")}
              >
                Review blockers
                <ArrowRight size={15} className="ml-2" />
              </Button>
            </div>
          </section>
        )}

        {/* Blocker ownership */}
        <section className="space-y-4">
          <div>
            <h2 className="text-lg font-bold text-slate-900">
              Discharge Bottlenecks
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              See which teams need to complete the next step.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {blockerSummary.map((blocker) => {
              const Icon = blocker.icon;

              return (
                <Card
                  key={blocker.name}
                  className="rounded-2xl border-slate-200/80 shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md"
                >
                  <CardContent className="p-5">
                    <div className="flex items-start justify-between gap-3">
                      <div
                        className={`flex h-11 w-11 items-center justify-center rounded-xl ${blocker.iconClass}`}
                      >
                        <Icon size={21} />
                      </div>

                      <span
                        className={`rounded-full px-2.5 py-1 text-xs font-semibold ${
                          blocker.count > 0
                            ? "bg-amber-50 text-amber-700"
                            : "bg-emerald-50 text-emerald-700"
                        }`}
                      >
                        {blocker.count > 0 ? "Needs attention" : "Clear"}
                      </span>
                    </div>

                    <p className="mt-4 text-sm font-semibold text-slate-800">
                      {blocker.name}
                    </p>

                    <div className="mt-2 flex items-end justify-between">
                      <div>
                        <p className="text-xs text-slate-500">
                          Responsible team
                        </p>
                        <p className="mt-1 text-sm font-medium text-slate-700">
                          {blocker.team}
                        </p>
                      </div>
                      <p className="text-2xl font-bold text-slate-900">
                        {blocker.count}
                      </p>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </section>

        {/* Active discharge list */}
        <Card className="overflow-hidden rounded-2xl border-slate-200/80 shadow-sm">
          <div className="border-b border-slate-100 p-5 sm:p-6">
            <div className="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
              <div className="flex items-start gap-3">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-teal-50 text-teal-700">
                  <FileCheck2 size={21} />
                </div>
                <div>
                  <h2 className="text-lg font-bold text-slate-900">
                    Active Discharges
                  </h2>
                  <p className="mt-1 text-sm text-slate-500">
                    Monitor patient readiness, responsible teams, and blockers.
                  </p>
                </div>
              </div>

              <div className="relative w-full xl:max-w-sm">
                <Search
                  size={17}
                  className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
                />
                <Input
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                  placeholder="Search patient, ward, bed..."
                  className="h-11 rounded-xl border-slate-200 bg-slate-50/70 pl-10 focus-visible:ring-[#116B70]"
                />
              </div>
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-2">
              <span className="mr-1 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-slate-400">
                <Filter size={13} />
                Status
              </span>

              {filters.map((filter) => {
                const active = activeFilter === filter.value;
                const count =
                  filter.value === "ALL"
                    ? discharges.length
                    : discharges.filter(
                        (item) => item.status === filter.value,
                      ).length;

                return (
                  <button
                    key={filter.value}
                    type="button"
                    onClick={() => setActiveFilter(filter.value)}
                    className={`rounded-full border px-3.5 py-2 text-sm font-medium transition ${
                      active
                        ? "border-[#116B70] bg-[#116B70] text-white"
                        : "border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
                    }`}
                  >
                    {filter.label}
                    <span className="ml-2 text-xs opacity-75">{count}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {filteredDischarges.length > 0 ? (
            <DischargeTable discharges={filteredDischarges} />
          ) : (
            <CardContent className="flex flex-col items-center px-6 py-14 text-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-100 text-slate-500">
                <Search size={24} />
              </div>
              <h3 className="mt-4 font-semibold text-slate-900">
                No matching discharges
              </h3>
              <p className="mt-2 max-w-sm text-sm text-slate-500">
                Try another search term or change the selected status filter.
              </p>
              <Button
                variant="outline"
                className="mt-5 rounded-xl"
                onClick={() => {
                  setSearch("");
                  setActiveFilter("ALL");
                }}
              >
                Reset filters
              </Button>
            </CardContent>
          )}

          <div className="flex flex-col gap-2 border-t border-slate-100 bg-slate-50/60 px-5 py-3 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between">
            <span>
              Showing {filteredDischarges.length} of {discharges.length} discharge records
            </span>
            <span className="flex items-center gap-1.5">
              <Clock3 size={13} />
              {inProgressCount} currently in progress
            </span>
          </div>
        </Card>

        {/* Footer insight */}
        <div className="flex items-start gap-3 rounded-2xl border border-teal-100 bg-teal-50/70 p-4">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-teal-100 text-teal-800">
            <ArrowDownRight size={19} />
          </div>
          <div>
            <p className="text-sm font-semibold text-teal-950">
              Operational insight
            </p>
            <p className="mt-1 text-sm leading-6 text-teal-800">
              Prioritize blocked billing and insurance cases, then coordinate
              pharmacy and medical clearance. Actual bed availability should
              only be updated after discharge completion and bed turnover.
            </p>
          </div>
        </div>

        <p className="text-center text-xs text-slate-400">
          Discharge records and clearance status are synchronized with active admissions.
        </p>
      </div>
    </AppShell>
  );
}