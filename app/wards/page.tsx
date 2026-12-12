
"use client";

import {
  Activity,
  ArrowUpRight,
  BedDouble,
  Building2,
  CheckCircle2,
  Clock3,
  Plus,
  Settings,
  Sparkles,
  Users,
  LoaderCircle,
  AlertCircle,
} from "lucide-react";
import type { ReactNode } from "react";
import Link from "next/link";
import { useCallback, useEffect, useState } from "react";

import AppShell from "@/components/layout/app-shell";
import WardSection from "@/components/beds/ward-section";
import { Button } from "@/components/ui/button";
import { apiUrl } from "@/lib/api";

type BedStatus =
  | "OCCUPIED"
  | "AVAILABLE"
  | "CLEANING"
  | "MAINTENANCE"
  | "RESERVED";

type ApiBed = {
  id: string;
  wardId: string;
  bedNumber: string;
  status: string;
  notes?: string | null;
  ward: {
    id: string;
    name: string;
    department: string;
    floor: string | null;
  };
  admissions?: {
    id: string;
    admissionNumber: string;
    status: string;
    admittedAt: string;
    patient: {
      id: string;
      patientNumber: string;
      firstName: string;
      lastName: string;
    };
  }[];
};

type ApiWard = {
  id: string;
  name: string;
  department: string;
  floor: string | null;
  isActive: boolean;
  beds?: {
    id: string;
    bedNumber: string;
    status: string;
  }[];
  totalBeds?: number;
  occupiedBeds?: number;
  availableBeds?: number;
  cleaningBeds?: number;
  maintenanceBeds?: number;
  occupancyPercentage?: number;
};

type WardView = {
  id: string;
  name: string;
  floor: string;
  type: string;
  beds: {
    id: string;
    bedNumber: string;
    status: BedStatus;
    patientName?: string;
    patientId?: string;
  }[];
};

const summaryStyles = {
  total: {
    icon: "bg-blue-50 text-blue-700",
    accent: "bg-blue-500",
  },
  occupied: {
    icon: "bg-rose-50 text-rose-700",
    accent: "bg-rose-500",
  },
  available: {
    icon: "bg-teal-50 text-teal-700",
    accent: "bg-teal-500",
  },
  cleaning: {
    icon: "bg-amber-50 text-amber-700",
    accent: "bg-amber-500",
  },
  maintenance: {
    icon: "bg-slate-100 text-slate-600",
    accent: "bg-slate-400",
  },
};

async function fetchApi<T>(path: string): Promise<T> {
  const response = await fetch(apiUrl(path), {
    cache: "no-store",
    credentials: "include",
  });

  const result = await response.json();

  if (!response.ok || result.success === false) {
    throw new Error(
      result.message || `Request failed: ${response.status}`
    );
  }

  return result.data as T;
}

function normalizeStatus(status: string): BedStatus {
  const normalized = status.toUpperCase();

  if (
    normalized === "OCCUPIED" ||
    normalized === "AVAILABLE" ||
    normalized === "CLEANING" ||
    normalized === "MAINTENANCE" ||
    normalized === "RESERVED"
  ) {
    return normalized;
  }

  // Unknown statuses must not be presented as available.
  return "MAINTENANCE";
}

export default function BedsPage() {
  const [wards, setWards] = useState<WardView[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadBeds = useCallback(async () => {
    try {
      const [wardData, bedData] = await Promise.all([
        fetchApi<ApiWard[]>("/api/wards"),
        fetchApi<ApiBed[]>("/api/beds"),
      ]);

      const mappedWards: WardView[] = wardData.map((ward) => {
        const wardBeds = bedData.filter(
          (bed) => bed.wardId === ward.id
        );

        return {
          id: ward.id,
          name: ward.name,
          floor: ward.floor || "Floor not specified",
          type: ward.department,
          beds: wardBeds.map((bed) => {
            const activeAdmission = bed.admissions?.find(
              (admission) =>
                admission.status === "ADMITTED" ||
                admission.status === "DISCHARGE_PENDING"
            );

            return {
              id: bed.id,
              bedNumber: bed.bedNumber,
              status: normalizeStatus(bed.status),
              ...(activeAdmission
                ? {
                    patientName: `${activeAdmission.patient.firstName} ${activeAdmission.patient.lastName}`,
                    patientId:
                      activeAdmission.patient.patientNumber,
                  }
                : {}),
            };
          }),
        };
      });

      setWards(mappedWards);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to load wards and beds."
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- updates follow the awaited API request
    void loadBeds();
  }, [loadBeds]);

  const allBeds = wards.flatMap((ward) => ward.beds);

  const totalBeds = allBeds.length;
  const occupiedBeds = allBeds.filter(
    (bed) => bed.status === "OCCUPIED"
  ).length;
  const availableBeds = allBeds.filter(
    (bed) => bed.status === "AVAILABLE"
  ).length;
  const cleaningBeds = allBeds.filter(
    (bed) => bed.status === "CLEANING"
  ).length;
  const maintenanceBeds = allBeds.filter(
    (bed) => bed.status === "MAINTENANCE"
  ).length;
  const reservedBeds = allBeds.filter(
    (bed) => bed.status === "RESERVED"
  ).length;

  const occupancyPercentage = totalBeds
    ? Math.round((occupiedBeds / totalBeds) * 100)
    : 0;

  return (
    <AppShell>
      <div className="mx-auto max-w-[1500px] space-y-7">
        {/* Hero */}
        <section className="relative isolate overflow-hidden rounded-3xl bg-gradient-to-br from-[#10243B] via-[#173A52] to-[#116B70] px-5 py-7 text-white shadow-lg sm:px-8 sm:py-9">
          <div className="pointer-events-none absolute -right-16 -top-24 -z-10 h-72 w-72 rounded-full border border-white/10" />
          <div className="pointer-events-none absolute right-16 top-8 -z-10 h-40 w-40 rounded-full border border-white/10" />

          <div className="relative flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="flex items-start gap-4">
              <div className="hidden h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-white/15 bg-white/10 text-teal-200 sm:flex">
                <BedDouble size={27} />
              </div>

              <div className="max-w-2xl">
                <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-teal-300/25 bg-white/10 px-3 py-1.5 text-xs font-medium text-teal-100">
                  <Activity size={14} />
                  Hospital operations / Bed management
                </div>

                <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
                  Beds &amp; Wards
                </h1>

                <p className="mt-2 max-w-xl text-sm leading-6 text-slate-300 sm:text-base">
                  Monitor bed availability, review ward occupancy,
                  and coordinate patient placement from one workspace.
                </p>

                <div className="mt-5 flex flex-wrap items-center gap-3 text-xs text-slate-300">
                  <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-2">
                    <Building2 size={14} className="text-teal-200" />
                    {wards.length} configured wards
                  </span>
                  <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-2">
                    <BedDouble size={14} className="text-teal-200" />
                    {totalBeds} listed beds
                  </span>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <Button
                type="button"
                variant="outline"
                onClick={() => {
                  setLoading(true);
                  setError("");
                  void loadBeds();
                }}
                disabled={loading}
                className="h-11 gap-2 rounded-xl border-white/20 bg-white/10 text-white hover:bg-white/20 hover:text-white"
              >
                {loading ? (
                  <LoaderCircle size={16} className="animate-spin" />
                ) : (
                  <Activity size={16} />
                )}
                Refresh
              </Button>

              <Button className="h-11 gap-2 rounded-xl bg-white px-5 font-semibold text-[#10243B] shadow-sm hover:bg-teal-50">
                <Link href="/wards/new" className="flex items-center gap-2">
                  <Plus size={17} />
                  Add Ward
                </Link>
              </Button>
              <Button className="h-11 gap-2 rounded-xl bg-white px-5 font-semibold text-[#10243B] shadow-sm hover:bg-teal-50">
                <Link href="/wards/beds/new" className="flex items-center gap-2">
                  <Plus size={17} />
                  Add Bed
                </Link>
              </Button>
            </div>
          </div>
        </section>

        {error && (
          <div
            role="alert"
            className="flex flex-col gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700 sm:flex-row sm:items-center sm:justify-between"
          >
            <div className="flex items-start gap-2">
              <AlertCircleIcon />
              <div>
                <p className="font-semibold">
                  Unable to load bed information
                </p>
                <p className="mt-1">{error}</p>
              </div>
            </div>
            <Button
              variant="outline"
              onClick={() => {
                setLoading(true);
                setError("");
                void loadBeds();
              }}
              className="border-red-200 bg-white"
            >
              Retry
            </Button>
          </div>
        )}

        {/* Summary cards */}
        <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-5">
          <SummaryCard
            title="Total Beds"
            value={totalBeds}
            icon={<BedDouble size={21} />}
            style={summaryStyles.total}
            subtitle={`${wards.length} wards configured`}
          />
          <SummaryCard
            title="Occupied"
            value={occupiedBeds}
            icon={<Users size={21} />}
            style={summaryStyles.occupied}
            subtitle={`${occupancyPercentage}% of listed beds`}
          />
          <SummaryCard
            title="Available"
            value={availableBeds}
            icon={<CheckCircle2 size={21} />}
            style={summaryStyles.available}
            subtitle="Ready for admission"
          />
          <SummaryCard
            title="Cleaning"
            value={cleaningBeds}
            icon={<Clock3 size={21} />}
            style={summaryStyles.cleaning}
            subtitle="Awaiting preparation"
          />
          <SummaryCard
            title="Maintenance"
            value={maintenanceBeds}
            icon={<Settings size={21} />}
            style={summaryStyles.maintenance}
            subtitle="Temporarily unavailable"
          />
        </section>

        {/* Occupancy overview */}
        <section className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm">
          <div className="border-b border-slate-100 px-5 py-5 sm:px-6">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-teal-50 text-teal-700">
                  <Activity size={21} />
                </div>
                <div>
                  <h2 className="font-bold text-[#10243B]">
                    Occupancy overview
                  </h2>
                  <p className="mt-1 text-sm text-slate-500">
                    Live utilization across configured wards
                  </p>
                </div>
              </div>

              <span className="inline-flex w-fit items-center gap-2 rounded-full border border-teal-100 bg-teal-50 px-3 py-1.5 text-xs font-semibold text-teal-800">
                <span className="h-1.5 w-1.5 rounded-full bg-teal-500" />
                {loading ? "Loading data" : "Live data"}
              </span>
            </div>
          </div>

          <div className="grid gap-6 p-5 sm:p-6 lg:grid-cols-[1.2fr_1fr] lg:gap-10">
            <div className="rounded-2xl border border-slate-100 bg-white p-4 sm:p-5">
              <div className="flex items-center justify-between gap-4">
                <p className="text-sm font-medium text-slate-500">
                  Bed utilization
                </p>
                <span className="rounded-lg bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-600">
                  {totalBeds} beds
                </span>
              </div>

              <div className="mt-5 flex flex-wrap items-end justify-between gap-4">
                <div>
                  <p className="text-5xl font-bold tracking-tight text-[#10243B]">
                    {loading ? "—" : occupancyPercentage}
                    {!loading && (
                      <span className="ml-1 text-2xl text-slate-400">
                        %
                      </span>
                    )}
                  </p>
                  <p className="mt-2 text-sm text-slate-500">
                    {occupiedBeds} beds currently occupied
                  </p>
                </div>

                <div className="rounded-xl bg-teal-50 px-4 py-3">
                  <p className="text-xl font-bold text-teal-800">
                    {availableBeds}
                  </p>
                  <p className="mt-1 text-xs font-medium text-teal-700">
                    Available beds
                  </p>
                </div>
              </div>

              <div
                className="mt-6 h-3 overflow-hidden rounded-full bg-slate-100"
                role="progressbar"
                aria-label="Bed occupancy for configured wards"
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={occupancyPercentage}
              >
                <div
                  className="h-full rounded-full bg-gradient-to-r from-teal-600 to-cyan-500 transition-all duration-500"
                  style={{ width: `${occupancyPercentage}%` }}
                />
              </div>

              <div className="mt-3 flex justify-between text-xs text-slate-400">
                <span>0% occupancy</span>
                <span>100% occupancy</span>
              </div>

              <div className="mt-6 grid grid-cols-2 gap-3">
                <div className="rounded-xl border border-slate-100 p-3">
                  <p className="text-xs text-slate-500">Reserved</p>
                  <p className="mt-1 text-lg font-bold text-violet-700">
                    {reservedBeds}
                  </p>
                </div>
                <div className="rounded-xl border border-slate-100 p-3">
                  <p className="text-xs text-slate-500">Unavailable</p>
                  <p className="mt-1 text-lg font-bold text-amber-700">
                    {cleaningBeds + maintenanceBeds}
                  </p>
                </div>
              </div>
            </div>

            <div className="rounded-2xl bg-[#F5F8FB] p-5 sm:p-6">
              <div className="mb-5 flex items-center gap-2">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-white text-teal-700 shadow-sm">
                  <Sparkles size={18} />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-[#10243B]">
                    Bed status breakdown
                  </h3>
                  <p className="mt-0.5 text-xs text-slate-500">
                    Distribution by current status
                  </p>
                </div>
              </div>

              <div className="space-y-5">
                <OccupancyRow label="Occupied" value={occupiedBeds} total={totalBeds} color="bg-rose-500" />
                <OccupancyRow label="Available" value={availableBeds} total={totalBeds} color="bg-teal-500" />
                <OccupancyRow label="Cleaning" value={cleaningBeds} total={totalBeds} color="bg-amber-500" />
                <OccupancyRow label="Reserved" value={reservedBeds} total={totalBeds} color="bg-violet-500" />
                <OccupancyRow label="Maintenance" value={maintenanceBeds} total={totalBeds} color="bg-slate-400" />
              </div>
            </div>
          </div>
        </section>

        {/* Ward directory */}
        <section className="space-y-5">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <div className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-teal-700">
                <Building2 size={14} />
                Ward directory
              </div>
              <h2 className="text-xl font-bold tracking-tight text-[#10243B] sm:text-2xl">
                Ward overview
              </h2>
              <p className="mt-1 text-sm leading-6 text-slate-500">
                Review bed status and patient assignments within each ward.
              </p>
            </div>

            <div className="flex w-fit items-center gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3 shadow-sm">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-teal-50 text-teal-700">
                <Building2 size={18} />
              </div>
              <div>
                <p className="text-sm font-bold text-[#10243B]">
                  {wards.length} wards
                </p>
                <p className="mt-0.5 text-xs text-slate-500">
                  {totalBeds} listed beds
                </p>
              </div>
              <ArrowUpRight size={16} className="ml-2 text-slate-400" />
            </div>
          </div>

          {loading ? (
            <LoadingMessage />
          ) : wards.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-slate-200 bg-white p-8 text-center text-sm text-slate-500">
              No active wards found. Create a ward and add beds to get started.
            </div>
          ) : (
            <div className="space-y-5">
              {wards.map((ward) => (
                <WardSection key={ward.id} {...ward} />
              ))}
            </div>
          )}
        </section>

        <div className="flex items-start gap-3 rounded-2xl border border-slate-200 bg-white p-4">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-slate-600">
            <Activity size={18} />
          </div>
          <div>
            <p className="text-sm font-semibold text-slate-800">
              Bed management workspace
            </p>
            <p className="mt-1 text-xs leading-5 text-slate-500">
              Bed availability and patient assignments are loaded from
              the hospital database.
            </p>
          </div>
        </div>
      </div>
    </AppShell>
  );
}

function AlertCircleIcon() {
  return <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" />;
}

function LoadingMessage() {
  return (
    <div className="flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white py-10 text-sm text-slate-500">
      <LoaderCircle className="h-4 w-4 animate-spin" />
      Loading wards and beds...
    </div>
  );
}

function SummaryCard({
  title,
  value,
  icon,
  style,
  subtitle,
}: {
  title: string;
  value: number;
  icon: ReactNode;
  style: { icon: string; accent: string };
  subtitle: string;
}) {
  return (
    <div className="group relative overflow-hidden rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-md">
      <div
        className={`absolute inset-x-0 top-0 h-[3px] ${style.accent} opacity-0 transition-opacity group-hover:opacity-100`}
      />
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-sm font-medium text-slate-500">{title}</p>
          <p className="mt-3 text-3xl font-bold tracking-tight text-[#10243B]">
            {value.toString().padStart(2, "0")}
          </p>
        </div>
        <div className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${style.icon}`}>
          {icon}
        </div>
      </div>
      <p className="mt-4 border-t border-slate-100 pt-3 text-xs text-slate-500">
        {subtitle}
      </p>
    </div>
  );
}

function OccupancyRow({
  label,
  value,
  total,
  color,
}: {
  label: string;
  value: number;
  total: number;
  color: string;
}) {
  const percentage = total ? Math.round((value / total) * 100) : 0;

  return (
    <div>
      <div className="mb-2 flex items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <span className={`h-2.5 w-2.5 rounded-full ${color}`} />
          <span className="text-xs font-medium text-slate-600">
            {label}
          </span>
        </div>
        <span className="text-xs font-semibold tabular-nums text-slate-700">
          {value}
          <span className="ml-1 font-normal text-slate-400">
            ({percentage}%)
          </span>
        </span>
      </div>
      <div className="h-1.5 overflow-hidden rounded-full bg-slate-200/70">
        <div
          className={`h-full rounded-full ${color} transition-all duration-500`}
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
}
