
"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import {
  Activity,
  CalendarDays,
  Clock3,
  Plus,
  Stethoscope,
  Users,
  Search,
  X,
  ArrowUpRight,
  UserCheck,
  CalendarCheck,
  TrendingUp,
  ChevronRight,
  HeartPulse,
  SlidersHorizontal,
  RefreshCw,
} from "lucide-react";

import AppShell from "@/components/layout/app-shell";
import DoctorStatCard from "@/components/doctors/doctor-stat-card";
import DoctorTable, {
  type Doctor,
} from "@/components/doctors/doctor-table";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { apiUrl } from "@/lib/api";

type ApiDoctor = {
  id: string;
  doctorNumber: string;
  firstName: string;
  lastName: string;
  specialization: string;
  department: string;
  qualification: string | null;
  phone: string | null;
  email: string | null;
  consultationFee: number | string | null;
  availability: string;
  yearsOfExperience: number | null;
  isActive: boolean;
};

type DoctorsResponse = {
  success: boolean;
  count: number;
  data: ApiDoctor[];
  message?: string;
};

const statusFilters = ["All", "AVAILABLE", "BUSY", "ON_LEAVE"] as const;

type StatusFilter = (typeof statusFilters)[number];

function mapDoctor(doctor: ApiDoctor): Doctor {
  const availability = ["AVAILABLE", "BUSY", "ON_LEAVE", "OFF_DUTY"].includes(
    doctor.availability,
  )
    ? (doctor.availability as Doctor["status"])
    : "AVAILABLE";

  return {
    id: doctor.id,
    doctorId: doctor.doctorNumber,
    name: `Dr ${doctor.firstName} ${doctor.lastName}`,
    specialization: doctor.specialization,
    department: doctor.department,
    qualification: doctor.qualification || "Not provided",
    experience:
      doctor.yearsOfExperience === null
        ? "Not provided"
        : `${doctor.yearsOfExperience} years`,
    consultationFee: Number(doctor.consultationFee ?? 0),
    status: doctor.isActive ? availability : "ON_LEAVE",
    todayAppointments: 0,
    completedAppointments: 0,
  };
}

export default function DoctorsPage() {
  const router = useRouter();

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("All");
  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [loading, setLoading] = useState(true);
  const [apiError, setApiError] = useState("");

  const loadDoctors = useCallback(async (signal?: AbortSignal) => {
    try {
      const response = await fetch(apiUrl("/doctors"), {
        method: "GET",
        cache: "no-store",
        credentials: "include",
        signal,
      });

      const result: DoctorsResponse = await response.json();

      if (!response.ok || !result.success || !Array.isArray(result.data)) {
        throw new Error(result.message || "Unable to load doctors.");
      }

      setDoctors(result.data.map(mapDoctor));
    } catch (error) {
      if (error instanceof Error && error.name === "AbortError") {
        return;
      }

      setApiError(
        error instanceof Error ? error.message : "Unable to load doctors.",
      );
    } finally {
      if (!signal?.aborted) {
        setLoading(false);
      }
    }
  }, []);

  useEffect(() => {
    const controller = new AbortController();

    // eslint-disable-next-line react-hooks/set-state-in-effect -- updates follow the awaited API request
    void loadDoctors(controller.signal);

    return () => controller.abort();
  }, [loadDoctors]);

  const filteredDoctors = useMemo(() => {
    const query = search.trim().toLowerCase();

    return doctors.filter((doctor) => {
      const matchesSearch =
        doctor.name.toLowerCase().includes(query) ||
        doctor.doctorId.toLowerCase().includes(query) ||
        doctor.specialization.toLowerCase().includes(query) ||
        doctor.department.toLowerCase().includes(query);

      const matchesStatus =
        statusFilter === "All" || doctor.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [doctors, search, statusFilter]);

  const availableCount = doctors.filter(
    (doctor) => doctor.status === "AVAILABLE",
  ).length;

  const busyCount = doctors.filter(
    (doctor) => doctor.status === "BUSY",
  ).length;

  const leaveCount = doctors.filter(
    (doctor) => doctor.status === "ON_LEAVE",
  ).length;

  const activeDoctorCount = doctors.filter(
    (doctor) => doctor.status !== "ON_LEAVE",
  ).length;

  const clearFilters = () => {
    setSearch("");
    setStatusFilter("All");
  };

  const hasFilters = search.trim() !== "" || statusFilter !== "All";

  return (
    <AppShell>
      <div className="mx-auto max-w-[1500px] space-y-6">
        {/* Hero header */}
        <section className="relative isolate overflow-hidden rounded-3xl bg-gradient-to-br from-[#10243B] via-[#173A52] to-[#116B70] px-6 py-7 shadow-lg shadow-slate-900/10 sm:px-8 sm:py-8">
          <div className="absolute -right-16 -top-24 -z-10 h-72 w-72 rounded-full border border-white/10" />
          <div className="absolute -right-2 -top-12 -z-10 h-52 w-52 rounded-full border border-white/10" />
          <div className="absolute -bottom-24 right-40 -z-10 h-48 w-48 rounded-full bg-teal-300/10 blur-3xl" />

          <div className="relative flex flex-col justify-between gap-6 md:flex-row md:items-center">
            <div className="max-w-2xl">
              <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-xs font-semibold tracking-wide text-teal-100">
                <Stethoscope size={14} />
                CLINICAL OPERATIONS
              </div>

              <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Doctor Management
              </h1>

              <p className="mt-3 max-w-xl text-sm leading-6 text-slate-200 sm:text-base">
                Manage medical staff, monitor availability, and get a clearer
                view of consultation capacity across departments.
              </p>

              <div className="mt-5 flex flex-wrap gap-3">
                <span className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-white/10 px-3 py-2 text-xs text-slate-100">
                  <UserCheck size={14} className="text-teal-300" />
                  {availableCount} available
                </span>

                <span className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-white/10 px-3 py-2 text-xs text-slate-100">
                  <Users size={14} className="text-teal-300" />
                  {doctors.length} registered doctors
                </span>
              </div>
            </div>

            <Button
              type="button"
              onClick={() => router.push("/doctors/new")}
              className="h-12 shrink-0 gap-2 self-start rounded-xl bg-white px-5 font-semibold text-[#10243B] shadow-sm transition hover:bg-teal-50 md:self-center"
            >
              <Plus size={18} />
              Add Doctor
            </Button>
          </div>
        </section>

        {/* Doctor statistics */}
        <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-5">
          <DoctorStatCard
            title="Total Doctors"
            value={loading ? "—" : String(doctors.length)}
            description="Registered doctors"
            icon={Users}
          />

          <DoctorStatCard
            title="Available Now"
            value={loading ? "—" : String(availableCount)}
            description="Marked available"
            icon={Stethoscope}
          />

          <DoctorStatCard
            title="Active Doctors"
            value={loading ? "—" : String(activeDoctorCount)}
            description="Not marked on leave"
            icon={CalendarDays}
          />

          <DoctorStatCard
            title="Appointments"
            value="—"
            description="Scheduling not connected"
            icon={Clock3}
          />

          <DoctorStatCard
            title="Utilization"
            value="—"
            description="Scheduling data required"
            icon={Activity}
          />
        </section>

        {/* Capacity insight */}
        <section className="relative overflow-hidden rounded-2xl border border-blue-100 bg-gradient-to-r from-blue-50 via-white to-teal-50 p-5 sm:p-6">
          <div className="absolute -right-8 -top-12 h-36 w-36 rounded-full bg-blue-100/50 blur-2xl" />

          <div className="relative flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white text-blue-700 shadow-sm ring-1 ring-blue-100">
                <TrendingUp size={22} />
              </div>

              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h2 className="text-sm font-bold text-[#10243B]">
                    Doctor capacity insights
                  </h2>
                  <span className="rounded-full bg-blue-100 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-blue-700">
                    Scheduling pending
                  </span>
                </div>

                <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-600">
                  Consultation slots, patient waiting lists, and doctor
                  utilization will be calculated when appointment scheduling
                  is connected.
                </p>

                <p className="mt-2 text-xs text-slate-400">
                  No simulated appointment or capacity figures are shown.
                </p>
              </div>
            </div>

            <div className="flex shrink-0 items-center gap-3 rounded-xl border border-white bg-white/90 px-4 py-3 shadow-sm">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-teal-50 text-teal-700">
                <CalendarCheck size={19} />
              </div>

              <div>
                <p className="text-xl font-bold text-[#10243B]">Pending</p>
                <p className="text-xs text-slate-500">
                  Scheduling integration
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Availability overview */}
        <section className="grid grid-cols-1 gap-4 md:grid-cols-3">
          <AvailabilityCard
            title="Available"
            count={availableCount}
            description="Marked available"
            icon={UserCheck}
            color="teal"
          />

          <AvailabilityCard
            title="In consultation"
            count={busyCount}
            description="Marked busy"
            icon={HeartPulse}
            color="amber"
          />

          <AvailabilityCard
            title="On leave"
            count={leaveCount}
            description="Unavailable for scheduling"
            icon={CalendarDays}
            color="slate"
          />
        </section>

        {/* Doctor directory */}
        <section className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm">
          <div className="flex flex-col justify-between gap-4 border-b border-slate-100 px-5 py-5 sm:px-6 lg:flex-row lg:items-center">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#10243B] text-white">
                <Users size={20} />
              </div>

              <div>
                <h2 className="text-base font-bold text-[#10243B]">
                  Doctor Directory
                </h2>
                <p className="mt-1 text-xs text-slate-500">
                  Doctors retrieved from the hospital database
                </p>
              </div>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row">
              <div className="relative w-full sm:w-80">
                <Search
                  size={17}
                  className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
                />

                <Input
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                  placeholder="Search doctor, ID, department..."
                  aria-label="Search doctors"
                  className="h-11 rounded-xl border-slate-200 bg-slate-50 pl-10 pr-10 text-sm transition focus-visible:bg-white focus-visible:ring-teal-500"
                />

                {search && (
                  <button
                    type="button"
                    aria-label="Clear search"
                    onClick={() => setSearch("")}
                    className="absolute right-3 top-1/2 -translate-y-1/2 rounded-md p-1 text-slate-400 transition hover:bg-slate-200 hover:text-slate-700"
                  >
                    <X size={15} />
                  </button>
                )}
              </div>

              <div className="flex h-11 items-center gap-2 rounded-xl border border-slate-200 bg-white px-3.5 focus-within:border-teal-400 focus-within:ring-2 focus-within:ring-teal-50">
                <SlidersHorizontal size={16} className="text-slate-500" />

                <select
                  value={statusFilter}
                  onChange={(event) =>
                    setStatusFilter(event.target.value as StatusFilter)
                  }
                  aria-label="Filter doctors by availability"
                  className="min-w-28 cursor-pointer bg-transparent text-sm font-medium text-slate-700 outline-none"
                >
                  {statusFilters.map((status) => (
                    <option key={status} value={status}>
                      {status === "All"
                        ? "All statuses"
                        : status === "ON_LEAVE"
                          ? "On leave"
                          : status === "AVAILABLE"
                            ? "Available"
                            : "Busy"}
                    </option>
                  ))}
                </select>
              </div>

              <Button
                type="button"
                variant="outline"
                onClick={() => {
                  setLoading(true);
                  setApiError("");
                  void loadDoctors();
                }}
                disabled={loading}
                className="h-11 gap-2 rounded-xl"
              >
                <RefreshCw
                  size={15}
                  className={loading ? "animate-spin" : ""}
                />
                Refresh
              </Button>
            </div>
          </div>

          {/* Directory summary */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 bg-slate-50/70 px-5 py-3.5 sm:px-6">
            <p className="text-xs text-slate-500">
              Showing{" "}
              <span className="font-bold text-slate-800">
                {filteredDoctors.length}
              </span>{" "}
              of {doctors.length} doctors
            </p>

            {hasFilters && (
              <button
                type="button"
                onClick={clearFilters}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-teal-700 transition hover:text-teal-900"
              >
                <X size={13} />
                Clear filters
              </button>
            )}
          </div>

          {/* Loading state */}
          {loading && (
            <div className="flex flex-col items-center px-5 py-16 text-center">
              <RefreshCw size={25} className="animate-spin text-teal-700" />
              <p className="mt-4 text-sm font-semibold text-slate-700">
                Loading doctors
              </p>
              <p className="mt-1 text-xs text-slate-500">
                Connecting to the hospital database...
              </p>
            </div>
          )}

          {/* API error */}
          {!loading && apiError && (
            <div className="m-5 rounded-xl border border-red-200 bg-red-50 p-5">
              <p className="text-sm font-semibold text-red-800">
                Unable to load doctors
              </p>
              <p className="mt-1 text-sm leading-6 text-red-700">
                {apiError}
              </p>

              <Button
                type="button"
                variant="outline"
                className="mt-4 gap-2 rounded-lg"
                onClick={() => {
                  setLoading(true);
                  setApiError("");
                  void loadDoctors();
                }}
              >
                <RefreshCw size={14} />
                Try again
              </Button>
            </div>
          )}

          {/* Doctor table */}
          {!loading && !apiError && filteredDoctors.length > 0 && (
            <div className="p-3 sm:p-5">
              <DoctorTable doctors={filteredDoctors} />
            </div>
          )}

          {/* Empty state */}
          {!loading && !apiError && filteredDoctors.length === 0 && (
            <div className="px-5 py-16 text-center">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-100 text-slate-400">
                <Search size={23} />
              </div>

              <h3 className="mt-4 text-sm font-bold text-slate-800">
                {doctors.length === 0
                  ? "No doctors registered yet"
                  : "No doctors found"}
              </h3>

              <p className="mx-auto mt-1 max-w-md text-sm leading-6 text-slate-500">
                {doctors.length === 0
                  ? "Register a doctor to populate the hospital directory."
                  : "Try another search term or availability filter."}
              </p>

              {doctors.length === 0 ? (
                <Button
                  type="button"
                  onClick={() => router.push("/doctors/new")}
                  className="mt-4 gap-2 rounded-xl bg-[#10243B] hover:bg-[#173A52]"
                >
                  <Plus size={16} />
                  Add Doctor
                </Button>
              ) : (
                <Button
                  type="button"
                  variant="outline"
                  onClick={clearFilters}
                  className="mt-4 h-9 gap-2 rounded-lg"
                >
                  <X size={14} />
                  Clear filters
                </Button>
              )}
            </div>
          )}

          <div className="flex flex-col gap-2 border-t border-slate-100 bg-white px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
            <p className="text-xs text-slate-400">
              Doctor directory is connected to the hospital database.
            </p>

            <span className="inline-flex items-center gap-2 text-xs font-medium text-slate-500">
              <span
                className={`h-2 w-2 rounded-full ${
                  apiError ? "bg-red-500" : loading ? "bg-amber-500" : "bg-emerald-500"
                }`}
              />
              {loading
                ? "Loading records"
                : apiError
                  ? "Connection error"
                  : `${filteredDoctors.length} records displayed`}
              <ArrowUpRight size={14} />
            </span>
          </div>
        </section>

        {/* Daily overview */}
        <section className="flex flex-col gap-3 rounded-2xl border border-slate-200/80 bg-white p-5 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <div className="flex items-start gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-teal-50 text-teal-700">
              <Activity size={19} />
            </div>

            <div>
              <h3 className="text-sm font-bold text-[#10243B]">
                Daily consultation overview
              </h3>
              <p className="mt-1 text-xs leading-5 text-slate-500">
                Appointment totals and completed consultations will be
                available after the scheduling module is connected.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 self-start rounded-lg bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-600 sm:self-center">
            <Clock3 size={14} />
            Scheduling pending
            <ChevronRight size={14} />
          </div>
        </section>
      </div>
    </AppShell>
  );
}

function AvailabilityCard({
  title,
  count,
  description,
  icon: Icon,
  color,
}: {
  title: string;
  count: number;
  description: string;
  icon: typeof Users;
  color: "teal" | "amber" | "slate";
}) {
  const styles = {
    teal: {
      icon: "bg-teal-50 text-teal-700",
      dot: "bg-teal-500",
      badge: "bg-teal-50 text-teal-700",
    },
    amber: {
      icon: "bg-amber-50 text-amber-700",
      dot: "bg-amber-500",
      badge: "bg-amber-50 text-amber-700",
    },
    slate: {
      icon: "bg-slate-100 text-slate-600",
      dot: "bg-slate-400",
      badge: "bg-slate-100 text-slate-600",
    },
  }[color];

  return (
    <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm transition hover:shadow-md">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-sm font-medium text-slate-500">{title}</p>
          <p className="mt-2 text-2xl font-bold tracking-tight text-[#10243B]">
            {count.toString().padStart(2, "0")}
          </p>
        </div>

        <div
          className={`flex h-11 w-11 items-center justify-center rounded-xl ${styles.icon}`}
        >
          <Icon size={20} />
        </div>
      </div>

      <div className="mt-4 flex items-center justify-between gap-3">
        <p className="text-xs text-slate-500">{description}</p>

        <span
          className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[10px] font-bold ${styles.badge}`}
        >
          <span className={`h-1.5 w-1.5 rounded-full ${styles.dot}`} />
          {title === "Available"
            ? "Ready"
            : title === "In consultation"
              ? "Busy"
              : "Away"}
        </span>
      </div>
    </div>
  );
}
