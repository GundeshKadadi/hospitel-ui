"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import {
  Search,
  UserPlus,
  Users,
  UserRound,
  ArrowRight,
  Activity,
  SlidersHorizontal,
  X,
  ChevronRight,
  ClipboardList,
  HeartPulse,
  BedDouble,
  UserCheck,
  ShieldCheck,
  Sparkles,
  RefreshCw,
} from "lucide-react";

import AppShell from "@/components/layout/app-shell";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { apiUrl } from "@/lib/api";

type PatientApiRecord = {
  id: string;
  patientNumber: string;
  firstName: string;
  lastName: string;
  dateOfBirth: string | null;
  gender: string | null;
  phone: string | null;
  email: string | null;
  bloodGroup: string | null;
  department?: string | null;
  status?: string | null;
  createdAt: string;
};

type Patient = PatientApiRecord & {
  name: string;
  age: number | null;
  department: string;
  status: string;
};

type PatientsApiResponse = {
  success: boolean;
  count: number;
  data: PatientApiRecord[];
  message?: string;
};

const avatarStyles = [
  "bg-blue-50 text-blue-700 ring-blue-100",
  "bg-violet-50 text-violet-700 ring-violet-100",
  "bg-teal-50 text-teal-700 ring-teal-100",
  "bg-amber-50 text-amber-700 ring-amber-100",
];

function calculateAge(dateOfBirth: string | null): number | null {
  if (!dateOfBirth) return null;

  const birthDate = new Date(dateOfBirth);

  if (Number.isNaN(birthDate.getTime())) return null;

  const today = new Date();
  let age = today.getFullYear() - birthDate.getFullYear();

  const hasBirthdayPassed =
    today.getMonth() > birthDate.getMonth() ||
    (today.getMonth() === birthDate.getMonth() &&
      today.getDate() >= birthDate.getDate());

  if (!hasBirthdayPassed) age--;

  return age >= 0 ? age : null;
}

function formatGender(gender: string | null): string {
  if (!gender) return "Not specified";

  const normalized = gender.toUpperCase();

  if (normalized === "MALE") return "Male";
  if (normalized === "FEMALE") return "Female";
  if (normalized === "OTHER") return "Other";

  return gender;
}

function SummaryCard({
  title,
  value,
  subtitle,
  icon: Icon,
  iconClass,
  accent,
  tag,
}: {
  title: string;
  value: number;
  subtitle: string;
  icon: typeof Users;
  iconClass: string;
  accent: string;
  tag?: string;
}) {
  return (
    <div className="group relative overflow-hidden rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm transition duration-200 hover:-translate-y-0.5 hover:shadow-md sm:p-6">
      <div
        className={`absolute inset-x-0 top-0 h-1 ${accent} opacity-80 transition-opacity group-hover:opacity-100`}
      />

      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-sm font-medium text-slate-500">{title}</p>

          <p className="mt-3 text-3xl font-bold tracking-tight text-[#10243B]">
            {value.toString().padStart(2, "0")}
          </p>
        </div>

        <div
          className={`flex h-12 w-12 items-center justify-center rounded-2xl ${iconClass} transition duration-200 group-hover:scale-105`}
        >
          <Icon size={22} />
        </div>
      </div>

      <div className="mt-5 flex min-h-5 items-center justify-between gap-2">
        <p className="flex items-center gap-2 text-xs text-slate-500">
          <Activity size={14} className="shrink-0 text-slate-400" />
          {subtitle}
        </p>

        {tag && (
          <span className="rounded-md bg-slate-50 px-2 py-1 text-[10px] font-bold tracking-wide text-slate-500">
            {tag}
          </span>
        )}
      </div>

      <div className="mt-4 h-1 overflow-hidden rounded-full bg-slate-100">
        <div
          className={`h-full rounded-full ${accent} transition-all duration-500`}
          style={{
            width: `${Math.min(value * 5, 100)}%`,
          }}
        />
      </div>
    </div>
  );
}

export default function PatientsPage() {
  const router = useRouter();

  const [patients, setPatients] = useState<Patient[]>([]);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchPatients = useCallback(async () => {
    try {
      const response = await fetch(apiUrl("/patients"), {
        method: "GET",
        cache: "no-store",
        credentials: "include",
      });

      const result: PatientsApiResponse = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(
          result.message || "Unable to load patient records.",
        );
      }

      const mappedPatients: Patient[] = result.data.map((patient) => ({
        ...patient,
        name: `${patient.firstName} ${patient.lastName}`.trim(),
        age: calculateAge(patient.dateOfBirth),
        department: patient.department || "Not assigned",
        status:
          patient.status === "IPD" || patient.status === "OPD"
            ? patient.status
            : "Not assigned",
      }));

      setPatients(mappedPatients);
    } catch (err) {
      console.error("Fetching patients failed:", err);

      setError(
        err instanceof Error
          ? err.message
          : "Unable to load patient records. Check your backend connection.",
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- updates follow the awaited API request
    void fetchPatients();
  }, [fetchPatients]);

  const filteredPatients = useMemo(() => {
    const query = search.trim().toLowerCase();

    return patients.filter((patient) => {
      const matchesSearch =
        patient.name.toLowerCase().includes(query) ||
        patient.patientNumber.toLowerCase().includes(query) ||
        (patient.phone || "").toLowerCase().includes(query) ||
        (patient.email || "").toLowerCase().includes(query) ||
        patient.department.toLowerCase().includes(query);

      const matchesStatus =
        statusFilter === "All" || patient.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [patients, search, statusFilter]);

  const ipdCount = patients.filter(
    (patient) => patient.status === "IPD",
  ).length;

  const opdCount = patients.filter(
    (patient) => patient.status === "OPD",
  ).length;

  const hasFilters = search.trim() !== "" || statusFilter !== "All";

  const clearFilters = () => {
    setSearch("");
    setStatusFilter("All");
  };

  return (
    <AppShell>
      <div className="mx-auto max-w-[1500px] space-y-6">
        {/* Page hero */}
        <section className="relative isolate overflow-hidden rounded-3xl bg-gradient-to-br from-[#10243B] via-[#173A52] to-[#116B70] px-6 py-7 shadow-lg shadow-slate-900/10 sm:px-8 sm:py-8">
          <div className="absolute -right-12 -top-24 -z-10 h-72 w-72 rounded-full border border-white/10" />
          <div className="absolute -right-2 -top-14 -z-10 h-52 w-52 rounded-full border border-white/10" />
          <div className="absolute -bottom-28 right-40 -z-10 h-52 w-52 rounded-full bg-teal-300/10 blur-3xl" />

          <div className="relative flex flex-col justify-between gap-6 md:flex-row md:items-center">
            <div className="max-w-2xl">
              <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-xs font-semibold tracking-wide text-teal-100 backdrop-blur-sm">
                <span className="h-2 w-2 rounded-full bg-teal-300 shadow-[0_0_10px_rgba(94,234,212,0.8)]" />
                HOSPITAL OPERATIONS
              </div>

              <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Patient Management
              </h1>

              <p className="mt-3 max-w-xl text-sm leading-6 text-slate-200 sm:text-base">
                One place to access patient records, track care status, and
                navigate hospital visits.
              </p>

              <div className="mt-5 flex flex-wrap items-center gap-3 text-xs text-slate-200">
                <span className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-white/10 px-3 py-2">
                  <ShieldCheck size={14} className="text-teal-300" />
                  Patient directory
                </span>

                <span className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-white/10 px-3 py-2">
                  <Activity size={14} className="text-teal-300" />
                  IPD & OPD overview
                </span>
              </div>
            </div>

            <div className="flex flex-wrap gap-3 self-start md:self-center">
              <Button
                type="button"
                onClick={() => {
                  setLoading(true);
                  setError("");
                  void fetchPatients();
                }}
                disabled={loading}
                variant="outline"
                className="h-12 gap-2 rounded-xl border-white/20 bg-white/10 px-4 text-white hover:bg-white/20 hover:text-white"
              >
                <RefreshCw
                  size={16}
                  className={loading ? "animate-spin" : ""}
                />
                Refresh
              </Button>

              <Button
                type="button"
                onClick={() => router.push("/patients/register")}
                className="h-12 shrink-0 gap-2 rounded-xl bg-white px-5 font-semibold text-[#10243B] shadow-sm transition hover:bg-teal-50"
              >
                <UserPlus size={18} />
                Register Patient
                <ArrowRight size={16} />
              </Button>
            </div>
          </div>
        </section>

        {/* Summary cards */}
        <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
          <SummaryCard
            title="Total Patients"
            value={patients.length}
            subtitle="Registered patient records"
            icon={Users}
            iconClass="bg-blue-50 text-blue-700"
            accent="bg-blue-500"
          />

          <SummaryCard
            title="Inpatients"
            value={ipdCount}
            subtitle="Currently classified as IPD"
            icon={BedDouble}
            iconClass="bg-teal-50 text-teal-700"
            accent="bg-teal-500"
            tag="IPD"
          />

          <SummaryCard
            title="Outpatients"
            value={opdCount}
            subtitle="Currently classified as OPD"
            icon={UserRound}
            iconClass="bg-violet-50 text-violet-700"
            accent="bg-violet-500"
            tag="OPD"
          />
        </section>

        {/* Patient directory */}
        <section className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm">
          <div className="flex flex-col justify-between gap-4 border-b border-slate-100 px-5 py-5 sm:px-6 lg:flex-row lg:items-center">
            <div className="flex items-center gap-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#10243B] text-white">
                <ClipboardList size={19} />
              </div>

              <div>
                <h2 className="text-base font-bold text-[#10243B]">
                  Patient Directory
                </h2>
                <p className="mt-0.5 text-xs text-slate-500">
                  Search, filter, and access patient records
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
                  placeholder="Search name, UHID, phone..."
                  aria-label="Search patients"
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

              <div className="flex h-11 items-center gap-2 rounded-xl border border-slate-200 bg-white px-3.5 transition focus-within:border-teal-400 focus-within:ring-2 focus-within:ring-teal-50">
                <SlidersHorizontal size={16} className="text-slate-500" />

                <select
                  value={statusFilter}
                  onChange={(event) => setStatusFilter(event.target.value)}
                  aria-label="Filter patients by status"
                  className="min-w-24 cursor-pointer bg-transparent text-sm font-medium text-slate-700 outline-none"
                >
                  <option value="All">All statuses</option>
                  <option value="IPD">IPD</option>
                  <option value="OPD">OPD</option>
                  <option value="Not assigned">Not assigned</option>
                </select>
              </div>
            </div>
          </div>

          {/* Filter chips and count */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 bg-slate-50/70 px-5 py-3.5 sm:px-6">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs text-slate-500">
                Showing{" "}
                <span className="font-bold text-slate-800">
                  {filteredPatients.length}
                </span>{" "}
                of {patients.length} records
              </span>

              {statusFilter !== "All" && (
                <span className="inline-flex items-center gap-1.5 rounded-full bg-teal-50 px-2.5 py-1 text-[11px] font-semibold text-teal-800 ring-1 ring-inset ring-teal-100">
                  {statusFilter}
                  <button
                    type="button"
                    aria-label="Remove status filter"
                    onClick={() => setStatusFilter("All")}
                  >
                    <X size={12} />
                  </button>
                </span>
              )}
            </div>

            {hasFilters && (
              <button
                type="button"
                onClick={clearFilters}
                className="text-xs font-semibold text-teal-700 transition hover:text-teal-900"
              >
                Clear all filters
              </button>
            )}
          </div>

          {/* Error state */}
          {error && (
            <div
              role="alert"
              className="m-5 rounded-xl border border-red-200 bg-red-50 p-4 sm:m-6"
            >
              <p className="text-sm font-semibold text-red-800">
                Unable to load patients
              </p>
              <p className="mt-1 text-sm text-red-700">{error}</p>
              <Button
                type="button"
                variant="outline"
                onClick={() => {
                  setLoading(true);
                  setError("");
                  void fetchPatients();
                }}
                className="mt-3 h-9 gap-2 rounded-lg"
              >
                <RefreshCw size={14} />
                Try again
              </Button>
            </div>
          )}

          {/* Patient table */}
          <div className="overflow-x-auto">
            <table className="w-full min-w-[780px] text-left">
              <thead>
                <tr className="border-b border-slate-100 bg-white">
                  {[
                    "Patient",
                    "UHID",
                    "Age / Gender",
                    "Department",
                    "Care Status",
                    "",
                  ].map((heading, index) => (
                    <th
                      key={`${heading}-${index}`}
                      className="px-5 py-4 text-[10px] font-bold uppercase tracking-[0.13em] text-slate-400 sm:px-6"
                    >
                      {heading}
                    </th>
                  ))}
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-100">
                {loading &&
                  patients.length === 0 &&
                  !error && (
                    <tr>
                      <td colSpan={6} className="px-5 py-16 text-center">
                        <RefreshCw
                          size={24}
                          className="mx-auto animate-spin text-teal-600"
                        />
                        <p className="mt-3 text-sm text-slate-500">
                          Loading patient records...
                        </p>
                      </td>
                    </tr>
                  )}

                {!loading &&
                  !error &&
                  filteredPatients.map((patient, index) => {
                    const isIPD = patient.status === "IPD";
                    const isOPD = patient.status === "OPD";

                    const gender = formatGender(patient.gender);

                    return (
                      <tr
                        key={patient.id}
                        onClick={() =>
                          router.push(`/patients/${patient.id}`)
                        }
                        onKeyDown={(event) => {
                          if (
                            event.key === "Enter" ||
                            event.key === " "
                          ) {
                            event.preventDefault();
                            router.push(`/patients/${patient.id}`);
                          }
                        }}
                        tabIndex={0}
                        role="link"
                        aria-label={`View patient ${patient.name}`}
                        className="group cursor-pointer transition-colors hover:bg-[#F5FAFB] focus-visible:bg-[#F5FAFB] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-teal-500"
                      >
                        <td className="px-5 py-4 sm:px-6">
                          <div className="flex items-center gap-3">
                            <div
                              className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-sm font-bold ring-1 ring-inset ${
                                avatarStyles[index % avatarStyles.length]
                              }`}
                            >
                              {patient.name
                                .split(" ")
                                .map((part) => part[0])
                                .slice(0, 2)
                                .join("")
                                .toUpperCase()}
                            </div>

                            <div>
                              <p className="text-sm font-semibold text-slate-800 transition group-hover:text-teal-800">
                                {patient.name}
                              </p>
                              <p className="mt-1 text-xs text-slate-400">
                                Patient record
                              </p>
                            </div>
                          </div>
                        </td>

                        <td className="px-5 py-4 sm:px-6">
                          <span className="inline-flex rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 font-mono text-[11px] font-medium text-slate-600">
                            {patient.patientNumber}
                          </span>
                        </td>

                        <td className="px-5 py-4 sm:px-6">
                          <p className="text-sm font-semibold text-slate-700">
                            {patient.age === null
                              ? "Age unavailable"
                              : `${patient.age} years`}
                          </p>
                          <p className="mt-1 text-xs text-slate-400">
                            {gender}
                          </p>
                        </td>

                        <td className="px-5 py-4 sm:px-6">
                          <span className="inline-flex items-center gap-2 text-sm font-medium text-slate-600">
                            <span
                              className={`h-2 w-2 rounded-full ${
                                patient.department === "Not assigned"
                                  ? "bg-slate-300"
                                  : "bg-teal-400"
                              }`}
                            />
                            {patient.department}
                          </span>
                        </td>

                        <td className="px-5 py-4 sm:px-6">
                          <span
                            className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-bold ring-1 ring-inset ${
                              isIPD
                                ? "bg-blue-50 text-blue-700 ring-blue-100"
                                : isOPD
                                  ? "bg-violet-50 text-violet-700 ring-violet-100"
                                  : "bg-slate-50 text-slate-600 ring-slate-200"
                            }`}
                          >
                            {isIPD ? (
                              <BedDouble size={13} />
                            ) : (
                              <UserCheck size={13} />
                            )}
                            {patient.status}
                          </span>
                        </td>

                        <td className="px-5 py-4 text-right sm:px-6">
                          <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl text-slate-400 transition group-hover:bg-white group-hover:text-teal-700 group-hover:shadow-sm">
                            <ChevronRight size={18} />
                          </span>
                        </td>
                      </tr>
                    );
                  })}

                {!loading &&
                  !error &&
                  filteredPatients.length === 0 && (
                    <tr>
                      <td colSpan={6} className="px-5 py-16 text-center">
                        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-100 text-slate-400">
                          <Search size={23} />
                        </div>

                        <p className="mt-4 text-sm font-bold text-slate-800">
                          {patients.length === 0
                            ? "No patients registered yet"
                            : "No patients found"}
                        </p>

                        <p className="mx-auto mt-1 max-w-sm text-sm leading-6 text-slate-500">
                          {patients.length === 0
                            ? "Register your first patient to see the record here."
                            : "No records match your search or status filter. Try another search term."}
                        </p>

                        {patients.length === 0 ? (
                          <Button
                            type="button"
                            onClick={() =>
                              router.push("/patients/register")
                            }
                            className="mt-4 h-9 gap-2 rounded-lg bg-[#10243B] text-white hover:bg-[#173A52]"
                          >
                            <UserPlus size={14} />
                            Register Patient
                          </Button>
                        ) : (
                          <Button
                            type="button"
                            variant="outline"
                            onClick={clearFilters}
                            className="mt-4 h-9 gap-2 rounded-lg border-slate-200 text-sm"
                          >
                            <X size={14} />
                            Clear filters
                          </Button>
                        )}
                      </td>
                    </tr>
                  )}
              </tbody>
            </table>
          </div>

          {/* Table footer */}
          <div className="flex flex-col gap-2 border-t border-slate-100 bg-white px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
            <p className="text-xs text-slate-400">
              Patient records loaded from the hospital database.
            </p>

            <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
              <span
                className={`h-2 w-2 rounded-full ${
                  error ? "bg-red-500" : "bg-emerald-500"
                }`}
              />
              {loading ? "Refreshing records..." : `${filteredPatients.length} records displayed`}
            </div>
          </div>
        </section>

        {/* Information banner */}
        <section className="flex flex-col gap-4 rounded-2xl border border-teal-100 bg-gradient-to-r from-teal-50/80 to-white p-5 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <div className="flex items-start gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-teal-700 shadow-sm ring-1 ring-teal-100">
              <HeartPulse size={20} />
            </div>

            <div>
              <h3 className="text-sm font-bold text-[#10243B]">
                Patient records at a glance
              </h3>
              <p className="mt-1 max-w-2xl text-xs leading-5 text-slate-500">
                Select a patient to open their record. Department and care
                status will appear when those details are available from
                the hospital workflow.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 self-start rounded-lg border border-teal-100 bg-white px-3 py-2 text-xs font-semibold text-teal-800 sm:self-center">
            <Sparkles size={14} />
            Patient overview
          </div>
        </section>
      </div>
    </AppShell>
  );
}
