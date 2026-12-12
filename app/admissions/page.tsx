
"use client";

import { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  BedDouble,
  Building2,
  CalendarDays,
  CheckCircle2,
  Clock3,
  LogOut,
  Plus,
  UserPlus,
  Users,
  LoaderCircle,
  AlertCircle,
} from "lucide-react";

import AppShell from "@/components/layout/app-shell";
import AdmissionStatCard from "@/components/admissions/admission-stat-card";
import AdmissionTable, {
  type Admission,
} from "@/components/admissions/admission-table";
import { Button } from "@/components/ui/button";
import { apiUrl } from "@/lib/api";

type ApiAdmission = {
  id: string;
  admissionNumber: string;
  patient: {
    id: string;
    patientNumber: string;
    firstName: string;
    lastName: string;
    gender: string | null;
    dateOfBirth: string | null;
  };
  doctor: {
    id: string;
    firstName: string;
    lastName: string;
    department: string;
    specialization: string;
  };
  bed: {
    id: string;
    bedNumber: string;
    ward: {
      id: string;
      name: string;
      department: string;
      floor: string | null;
    };
  };
  admissionType: string;
  status: string;
  admittedAt: string;
  dischargedAt: string | null;
};

type ApiWard = {
  id: string;
  name: string;
  department: string;
  floor: string | null;
  totalBeds: number;
  occupiedBeds: number;
  availableBeds: number;
  cleaningBeds: number;
  maintenanceBeds: number;
  occupancyPercentage: number;
};

type ApiBed = {
  id: string;
  status: string;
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

function calculateAge(dateOfBirth: string | null): number {
  if (!dateOfBirth) return 0;

  const dob = new Date(dateOfBirth);

  if (Number.isNaN(dob.getTime())) return 0;

  const today = new Date();
  let age = today.getFullYear() - dob.getFullYear();

  if (
    today.getMonth() < dob.getMonth() ||
    (today.getMonth() === dob.getMonth() &&
      today.getDate() < dob.getDate())
  ) {
    age--;
  }

  return Math.max(0, age);
}

function formatDate(date: string): string {
  return new Date(date).toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

function isSameDay(first: string, second: Date): boolean {
  const date = new Date(first);

  return (
    date.getFullYear() === second.getFullYear() &&
    date.getMonth() === second.getMonth() &&
    date.getDate() === second.getDate()
  );
}

const wardColors = [
  "bg-teal-500",
  "bg-violet-500",
  "bg-rose-500",
  "bg-blue-500",
  "bg-amber-500",
];

export default function AdmissionsPage() {
  const router = useRouter();

  const [admissions, setAdmissions] = useState<Admission[]>([]);
  const [wards, setWards] = useState<ApiWard[]>([]);
  const [beds, setBeds] = useState<ApiBed[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadAdmissionsData = useCallback(async () => {
    try {
      const [admissionData, wardData, bedData] = await Promise.all([
        fetchApi<ApiAdmission[]>("/api/admissions"),
        fetchApi<ApiWard[]>("/api/wards"),
        fetchApi<ApiBed[]>("/api/beds"),
      ]);

      const mappedAdmissions: Admission[] = admissionData.map(
        (item) => ({
          id: item.admissionNumber,
          patientId: item.patient.patientNumber,
          patientName: `${item.patient.firstName} ${item.patient.lastName}`,
          age: calculateAge(item.patient.dateOfBirth),
          gender: item.patient.gender || "Not specified",
          department: item.doctor.department,
          doctor: `Dr. ${item.doctor.firstName} ${item.doctor.lastName}`,
          ward: item.bed.ward.name,
          bed: item.bed.bedNumber,
          admissionDate: formatDate(item.admittedAt),
          status:
            item.status === "DISCHARGE_PENDING" || item.status === "DISCHARGED"
              ? item.status
              : "ADMITTED",
        })
      );

      setAdmissions(mappedAdmissions);
      setWards(wardData);
      setBeds(bedData);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to load admissions."
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- updates follow awaited API requests
    void loadAdmissionsData();
  }, [loadAdmissionsData]);

  const activeAdmissions = admissions.filter((admission) =>
    ["ADMITTED", "DISCHARGE_PENDING"].includes(admission.status)
  );

  // Calculate today's count using the original API timestamps.
  // The display records above intentionally remain compatible with
  // your existing AdmissionTable component.
  const [todayCount, setTodayCount] = useState(0);

  useEffect(() => {
    let cancelled = false;

    async function loadTodayCount() {
      try {
        const records = await fetchApi<ApiAdmission[]>("/api/admissions");

        if (!cancelled) {
          setTodayCount(
            records.filter((record) =>
              isSameDay(record.admittedAt, new Date())
            ).length
          );
        }
      } catch {
        if (!cancelled) setTodayCount(0);
      }
    }

    void loadTodayCount();

    return () => {
      cancelled = true;
    };
  }, []);

  const pendingDischarges = admissions.filter(
    (admission) => admission.status === "DISCHARGE_PENDING"
  ).length;

  const availableBeds = beds.filter(
    (bed) => bed.status === "AVAILABLE"
  ).length;

  const totalBeds = wards.reduce(
    (sum, ward) => sum + ward.totalBeds,
    0
  );

  const occupiedBeds = wards.reduce(
    (sum, ward) => sum + ward.occupiedBeds,
    0
  );

  const overallOccupancy = totalBeds
    ? Math.round((occupiedBeds / totalBeds) * 100)
    : 0;

  return (
    <AppShell>
      <div className="space-y-6">
        {/* Page header */}
        <section className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-[#10243B] via-[#163653] to-[#116B70] p-5 text-white shadow-sm sm:p-7">
          <div className="pointer-events-none absolute -right-12 -top-20 h-64 w-64 rounded-full border border-white/10" />
          <div className="pointer-events-none absolute -right-3 -top-12 h-48 w-48 rounded-full border border-white/10" />

          <div className="relative flex flex-col justify-between gap-5 lg:flex-row lg:items-center">
            <div>
              <div className="mb-3 flex items-center gap-2">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/10">
                  <Building2 size={17} />
                </span>
                <span className="text-xs font-semibold uppercase tracking-[0.16em] text-teal-100">
                  Inpatient management
                </span>
              </div>

              <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
                IPD / Admissions
              </h1>

              <p className="mt-2 max-w-xl text-sm leading-6 text-slate-200">
                Manage inpatient stays, track ward occupancy, and
                coordinate admissions through discharge.
              </p>
            </div>

            <Button
              onClick={() => router.push("/admissions/new")}
              className="h-11 gap-2 self-start rounded-xl bg-white px-5 font-semibold text-[#10243B] shadow-sm hover:bg-teal-50 lg:self-auto"
            >
              <Plus size={17} />
              New Admission
            </Button>
          </div>
        </section>

        {/* Error state */}
        {error && (
          <div
            role="alert"
            className="flex flex-col gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700 sm:flex-row sm:items-center sm:justify-between"
          >
            <div className="flex items-start gap-2">
              <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" />
              <div>
                <p className="font-semibold">
                  Unable to load admissions data
                </p>
                <p className="mt-1">{error}</p>
                <p className="mt-1 text-xs">
                  Confirm the API is running and the admissions,
                  wards, and beds routes are registered.
                </p>
              </div>
            </div>

            <Button
              variant="outline"
              onClick={() => {
                setLoading(true);
                setError("");
                void loadAdmissionsData();
              }}
              className="shrink-0 border-red-200 bg-white"
            >
              Retry
            </Button>
          </div>
        )}

        {/* Admission statistics */}
        <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <AdmissionStatCard
            title="Current Admissions"
            value={loading ? "—" : String(activeAdmissions.length)}
            description="Patients currently admitted"
            icon={Users}
          />

          <AdmissionStatCard
            title="Today's Admissions"
            value={loading ? "—" : String(todayCount)}
            description="New admissions today"
            icon={UserPlus}
          />

          <AdmissionStatCard
            title="Discharge Pending"
            value={loading ? "—" : String(pendingDischarges)}
            description="Patients awaiting discharge"
            icon={LogOut}
          />

          <AdmissionStatCard
            title="Available Beds"
            value={loading ? "—" : String(availableBeds)}
            description="Beds currently available"
            icon={BedDouble}
          />
        </section>

        {/* Ward occupancy and discharge overview */}
        <section className="grid gap-5 xl:grid-cols-[minmax(0,1fr)_320px]">
          <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm sm:p-6">
            <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-teal-50 text-teal-700">
                  <BedDouble size={20} />
                </span>

                <div>
                  <h2 className="text-sm font-bold text-slate-900">
                    Ward occupancy
                  </h2>
                  <p className="mt-1 text-xs text-slate-500">
                    Live occupancy by ward
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => router.push("/wards")}
                className="inline-flex w-fit items-center gap-1.5 text-xs font-semibold text-teal-700 hover:text-teal-900"
              >
                View beds <ArrowRight size={14} />
              </button>
            </div>

            <div className="mt-6 space-y-5">
              {loading ? (
                <LoadingMessage />
              ) : wards.length === 0 ? (
                <EmptyMessage message="No active wards found." />
              ) : (
                wards.map((ward, index) => {
                  const percentage = ward.totalBeds
                    ? Math.round(
                        (ward.occupiedBeds / ward.totalBeds) * 100
                      )
                    : 0;

                  return (
                    <div key={ward.id}>
                      <div className="mb-2 flex items-center justify-between gap-3">
                        <div className="min-w-0">
                          <p className="truncate text-sm font-semibold text-slate-800">
                            {ward.name}
                          </p>
                          <p className="mt-1 text-xs text-slate-500">
                            {ward.totalBeds} beds
                            {ward.floor ? ` · Floor ${ward.floor}` : ""}
                          </p>
                        </div>

                        <div className="shrink-0 text-right">
                          <p className="text-sm font-bold text-slate-900">
                            {percentage}%
                          </p>
                          <p className="text-[11px] text-slate-500">
                            {ward.occupiedBeds} occupied
                          </p>
                        </div>
                      </div>

                      <div
                        className="h-2 overflow-hidden rounded-full bg-slate-100"
                        role="progressbar"
                        aria-label={`${ward.name} occupancy`}
                        aria-valuemin={0}
                        aria-valuemax={100}
                        aria-valuenow={percentage}
                      >
                        <div
                          className={`h-full rounded-full ${
                            wardColors[index % wardColors.length]
                          }`}
                          style={{ width: `${percentage}%` }}
                        />
                      </div>
                    </div>
                  );
                })
              )}
            </div>

            <div className="mt-6 flex gap-3 rounded-xl border border-blue-100 bg-blue-50/70 p-4">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white text-blue-600">
                <CheckCircle2 size={18} />
              </span>
              <p className="text-xs leading-5 text-blue-900/80">
                <span className="font-semibold text-blue-950">
                  Operations insight:{" "}
                </span>
                {loading
                  ? "Calculating current bed capacity..."
                  : `${occupiedBeds} of ${totalBeds} beds occupied (${overallOccupancy}%). Review discharge readiness and availability together to coordinate incoming admissions.`}
              </p>
            </div>
          </div>

          <aside className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm sm:p-6">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-50 text-amber-700">
                <Clock3 size={20} />
              </span>

              <div>
                <h2 className="text-sm font-bold text-slate-900">
                  Discharge overview
                </h2>
                <p className="mt-1 text-xs text-slate-500">
                  Pending discharge workflow
                </p>
              </div>
            </div>

            <div className="mt-6 rounded-xl border border-amber-100 bg-amber-50/70 p-4">
              <p className="text-xs font-medium text-amber-800">
                Awaiting discharge
              </p>
              <p className="mt-2 text-3xl font-bold tracking-tight text-amber-900">
                {loading ? "—" : pendingDischarges}
              </p>
              <p className="mt-1 text-xs leading-5 text-amber-800/80">
                Patients currently awaiting discharge completion.
              </p>
            </div>

            <div className="mt-4 space-y-3">
              <div className="flex items-center gap-3 rounded-xl border border-slate-100 p-3">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-teal-50 text-teal-700">
                  <CheckCircle2 size={16} />
                </span>
                <div>
                  <p className="text-xs font-semibold text-slate-800">
                    Review discharge readiness
                  </p>
                  <p className="mt-1 text-[11px] text-slate-500">
                    Coordinate with clinical teams
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3 rounded-xl border border-slate-100 p-3">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-50 text-blue-700">
                  <CalendarDays size={16} />
                </span>
                <div>
                  <p className="text-xs font-semibold text-slate-800">
                    Plan bed allocation
                  </p>
                  <p className="mt-1 text-[11px] text-slate-500">
                    Check availability before admission
                  </p>
                </div>
              </div>
            </div>

            <Button
              variant="outline"
              onClick={() => router.push("/discharge")}
              className="mt-5 h-10 w-full gap-2 rounded-xl border-slate-200 text-sm font-semibold text-slate-700 hover:border-teal-200 hover:bg-teal-50 hover:text-teal-800"
            >
              Open Discharge <ArrowRight size={15} />
            </Button>
          </aside>
        </section>

        {/* Admission register */}
        <section className="min-w-0 rounded-2xl border border-slate-200/80 bg-white p-4 shadow-sm sm:p-6">
          <div className="mb-5 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
            <div>
              <h2 className="text-base font-bold text-slate-900">
                Inpatient register
              </h2>
              <p className="mt-1 text-xs text-slate-500">
                Patient admission, assigned ward, bed, and status
              </p>
            </div>

            <span className="w-fit rounded-full bg-slate-100 px-3 py-1.5 text-xs font-medium text-slate-600">
              {loading ? "Loading..." : `${admissions.length} records`}
            </span>
          </div>

          {loading ? (
            <LoadingMessage />
          ) : admissions.length === 0 ? (
            <EmptyMessage message="No admissions found. Create your first admission to populate the register." />
          ) : (
            <div className="min-w-0">
              <AdmissionTable admissions={admissions} />
            </div>
          )}
        </section>
      </div>
    </AppShell>
  );
}

function LoadingMessage() {
  return (
    <div className="flex items-center justify-center gap-2 py-10 text-sm text-slate-500">
      <LoaderCircle className="h-4 w-4 animate-spin" />
      Loading live data...
    </div>
  );
}

function EmptyMessage({ message }: { message: string }) {
  return (
    <div className="rounded-xl border border-dashed border-slate-200 p-8 text-center text-sm text-slate-500">
      {message}
    </div>
  );
}
