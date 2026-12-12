
"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  Search,
  Users,
  BedDouble,
  Activity,
  ChevronRight,
  Eye,
  SlidersHorizontal,
  UserRound,
  Clock3,
  ArrowUpRight,
  X,
} from "lucide-react";

type Patient = {
  id: string;
  name: string;
  age: number;
  gender: string;
  uhid: string;
  ward: string;
  bed: string;
  doctor: string;
  diagnosis: string;
  admitted: string;
  status: "Stable" | "Monitor Closely" | "Needs Review";
  priority: "Routine" | "High";
};

const demoPatients: Patient[] = [
  {
    id: "1",
    name: "Rajesh Kumar",
    age: 58,
    gender: "Male",
    uhid: "HOSP-2026-000124",
    ward: "Cardiology",
    bed: "C-201",
    doctor: "Dr. Priya Rao",
    diagnosis: "Post-operative monitoring",
    admitted: "09 Oct 2026",
    status: "Monitor Closely",
    priority: "High",
  },
  {
    id: "2",
    name: "Anita Sharma",
    age: 42,
    gender: "Female",
    uhid: "HOSP-2026-000125",
    ward: "General Medicine",
    bed: "G-302",
    doctor: "Dr. Amit Mehta",
    diagnosis: "General observation",
    admitted: "10 Oct 2026",
    status: "Stable",
    priority: "Routine",
  },
  {
    id: "3",
    name: "Mohammed Ali",
    age: 35,
    gender: "Male",
    uhid: "HOSP-2026-000126",
    ward: "General Medicine",
    bed: "G-304",
    doctor: "Dr. Priya Rao",
    diagnosis: "Recovery care",
    admitted: "10 Oct 2026",
    status: "Stable",
    priority: "Routine",
  },
  {
    id: "4",
    name: "Lakshmi Devi",
    age: 67,
    gender: "Female",
    uhid: "HOSP-2026-000127",
    ward: "Cardiology",
    bed: "C-204",
    doctor: "Dr. Sandeep Rao",
    diagnosis: "Cardiac observation",
    admitted: "08 Oct 2026",
    status: "Needs Review",
    priority: "High",
  },
  {
    id: "5",
    name: "Arjun Reddy",
    age: 51,
    gender: "Male",
    uhid: "HOSP-2026-000128",
    ward: "Orthopedics",
    bed: "O-105",
    doctor: "Dr. Neha Kapoor",
    diagnosis: "Post-procedure recovery",
    admitted: "11 Oct 2026",
    status: "Stable",
    priority: "Routine",
  },
  {
    id: "6",
    name: "Meera Nair",
    age: 29,
    gender: "Female",
    uhid: "HOSP-2026-000129",
    ward: "General Medicine",
    bed: "G-306",
    doctor: "Dr. Amit Mehta",
    diagnosis: "Observation",
    admitted: "11 Oct 2026",
    status: "Stable",
    priority: "Routine",
  },
];

const statusStyles: Record<Patient["status"], string> = {
  Stable: "bg-emerald-50 text-emerald-700 ring-emerald-200",
  "Monitor Closely": "bg-amber-50 text-amber-700 ring-amber-200",
  "Needs Review": "bg-rose-50 text-rose-700 ring-rose-200",
};

function SummaryCard({
  title,
  value,
  icon: Icon,
  color,
}: {
  title: string;
  value: string;
  icon: typeof Users;
  color: string;
}) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex items-center justify-between">
        <p className="text-sm text-slate-500">{title}</p>
        <div className={`rounded-xl p-3 ${color}`}>
          <Icon size={20} />
        </div>
      </div>
      <p className="mt-3 text-3xl font-bold text-[#10243B]">{value}</p>
    </div>
  );
}

export default function NursingPatientsPage() {
  const [search, setSearch] = useState("");
  const [ward, setWard] = useState("All Wards");
  const [status, setStatus] = useState("All Statuses");
  const [priority, setPriority] = useState("All Priorities");
  const [selectedPatient, setSelectedPatient] = useState<Patient | null>(null);

  const wards = [
    "All Wards",
    "Cardiology",
    "General Medicine",
    "Orthopedics",
  ];

  const filteredPatients = useMemo(() => {
    const term = search.trim().toLowerCase();

    return demoPatients.filter((patient) => {
      const matchesSearch =
        !term ||
        patient.name.toLowerCase().includes(term) ||
        patient.uhid.toLowerCase().includes(term) ||
        patient.bed.toLowerCase().includes(term) ||
        patient.doctor.toLowerCase().includes(term);

      const matchesWard = ward === "All Wards" || patient.ward === ward;
      const matchesStatus =
        status === "All Statuses" || patient.status === status;
      const matchesPriority =
        priority === "All Priorities" || patient.priority === priority;

      return (
        matchesSearch && matchesWard && matchesStatus && matchesPriority
      );
    });
  }, [search, ward, status, priority]);

  const highPriority = demoPatients.filter(
    (patient) => patient.priority === "High"
  ).length;

  return (
    <div className="space-y-7">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <div className="mb-2 flex items-center gap-2 text-sm text-slate-500">
            <Link
              href="/nursing-portal"
              className="hover:text-teal-700"
            >
              Nursing Portal
            </Link>
            <ChevronRight size={15} />
            <span className="text-teal-700">Patient Assignments</span>
          </div>

          <h1 className="text-2xl font-bold tracking-tight text-[#10243B] sm:text-3xl">
            Patient Assignments
          </h1>
          <p className="mt-2 text-sm text-slate-500">
            Review assigned patients, ward locations, and care status.
          </p>
        </div>

        <div className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-600">
          <Activity size={17} className="text-teal-700" />
          Day shift · General Ward
        </div>
      </div>

      <div className="rounded-xl border border-blue-100 bg-blue-50 px-4 py-3 text-sm text-blue-800">
        Demo workspace only. These patient records are illustrative and are
        not connected to a hospital database.
      </div>

      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <SummaryCard
          title="Assigned Patients"
          value={String(demoPatients.length).padStart(2, "0")}
          icon={Users}
          color="bg-blue-50 text-blue-700"
        />
        <SummaryCard
          title="Occupied Beds"
          value={String(demoPatients.length).padStart(2, "0")}
          icon={BedDouble}
          color="bg-violet-50 text-violet-700"
        />
        <SummaryCard
          title="Monitor Closely"
          value={String(
            demoPatients.filter((p) => p.status === "Monitor Closely").length
          ).padStart(2, "0")}
          icon={Activity}
          color="bg-amber-50 text-amber-700"
        />
        <SummaryCard
          title="High Priority"
          value={String(highPriority).padStart(2, "0")}
          icon={Clock3}
          color="bg-rose-50 text-rose-700"
        />
      </section>

      <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="border-b border-slate-100 p-5 sm:p-6">
          <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
            <div>
              <h2 className="font-bold text-[#10243B]">Assigned Patient List</h2>
              <p className="mt-1 text-xs text-slate-500">
                {filteredPatients.length} of {demoPatients.length} demo records
              </p>
            </div>

            <div className="relative w-full lg:max-w-sm">
              <Search
                size={18}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
              />
              <input
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search patient, UHID, bed..."
                className="w-full rounded-xl border border-slate-200 bg-white py-3 pl-10 pr-4 text-sm outline-none transition focus:border-teal-600 focus:ring-2 focus:ring-teal-100"
              />
            </div>
          </div>

          <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <div className="flex items-center gap-2 text-sm text-slate-500">
              <SlidersHorizontal size={16} />
              Filters
            </div>

            <select
              value={ward}
              onChange={(event) => setWard(event.target.value)}
              className="rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-teal-600"
              aria-label="Filter by ward"
            >
              {wards.map((item) => (
                <option key={item}>{item}</option>
              ))}
            </select>

            <select
              value={status}
              onChange={(event) => setStatus(event.target.value)}
              className="rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-teal-600"
              aria-label="Filter by care status"
            >
              <option>All Statuses</option>
              <option>Stable</option>
              <option>Monitor Closely</option>
              <option>Needs Review</option>
            </select>

            <select
              value={priority}
              onChange={(event) => setPriority(event.target.value)}
              className="rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-teal-600"
              aria-label="Filter by priority"
            >
              <option>All Priorities</option>
              <option>Routine</option>
              <option>High</option>
            </select>

            {(search ||
              ward !== "All Wards" ||
              status !== "All Statuses" ||
              priority !== "All Priorities") && (
              <button
                type="button"
                onClick={() => {
                  setSearch("");
                  setWard("All Wards");
                  setStatus("All Statuses");
                  setPriority("All Priorities");
                }}
                className="inline-flex items-center gap-1 self-start rounded-xl px-3 py-2 text-sm font-medium text-slate-500 hover:bg-slate-100"
              >
                <X size={15} /> Clear filters
              </button>
            )}
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[900px] text-left">
            <thead className="bg-slate-50">
              <tr className="text-xs uppercase tracking-wide text-slate-500">
                <th className="px-6 py-4 font-semibold">Patient</th>
                <th className="px-6 py-4 font-semibold">Ward / Bed</th>
                <th className="px-6 py-4 font-semibold">Attending Doctor</th>
                <th className="px-6 py-4 font-semibold">Care Status</th>
                <th className="px-6 py-4 font-semibold">Priority</th>
                <th className="px-6 py-4 text-right font-semibold">Details</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">
              {filteredPatients.map((patient) => (
                <tr
                  key={patient.id}
                  className="transition hover:bg-slate-50/80"
                >
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-teal-50 text-sm font-bold text-teal-800">
                        {patient.name
                          .split(" ")
                          .map((part) => part[0])
                          .join("")}
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-slate-800">
                          {patient.name}
                        </p>
                        <p className="mt-1 text-xs text-slate-500">
                          {patient.uhid}
                        </p>
                        <p className="mt-1 text-xs text-slate-500">
                          {patient.age} yrs · {patient.gender}
                        </p>
                      </div>
                    </div>
                  </td>

                  <td className="px-6 py-4">
                    <p className="text-sm font-medium text-slate-800">
                      {patient.ward}
                    </p>
                    <span className="mt-1 inline-flex rounded-md bg-slate-100 px-2 py-1 text-xs font-semibold text-slate-600">
                      {patient.bed}
                    </span>
                  </td>

                  <td className="px-6 py-4">
                    <p className="text-sm text-slate-700">{patient.doctor}</p>
                    <p className="mt-1 max-w-48 text-xs text-slate-500">
                      {patient.diagnosis}
                    </p>
                  </td>

                  <td className="px-6 py-4">
                    <span
                      className={`inline-flex whitespace-nowrap rounded-full px-2.5 py-1.5 text-xs font-semibold ring-1 ring-inset ${statusStyles[patient.status]}`}
                    >
                      {patient.status}
                    </span>
                  </td>

                  <td className="px-6 py-4">
                    <span
                      className={`text-xs font-semibold ${
                        patient.priority === "High"
                          ? "text-rose-700"
                          : "text-slate-500"
                      }`}
                    >
                      {patient.priority}
                    </span>
                  </td>

                  <td className="px-6 py-4 text-right">
                    <button
                      type="button"
                      onClick={() => setSelectedPatient(patient)}
                      className="inline-flex items-center gap-2 rounded-lg border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-700 transition hover:border-teal-300 hover:bg-teal-50 hover:text-teal-800"
                    >
                      <Eye size={15} />
                      View
                    </button>
                  </td>
                </tr>
              ))}

              {filteredPatients.length === 0 && (
                <tr>
                  <td colSpan={6} className="px-6 py-14 text-center">
                    <Users
                      size={30}
                      className="mx-auto text-slate-300"
                    />
                    <p className="mt-3 font-semibold text-slate-700">
                      No patients found
                    </p>
                    <p className="mt-1 text-sm text-slate-500">
                      Try changing your search or filters.
                    </p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="flex flex-col justify-between gap-2 border-t border-slate-100 px-5 py-4 text-xs text-slate-500 sm:flex-row sm:items-center sm:px-6">
          <span>Showing {filteredPatients.length} demo records</span>
          <span>Assignment changes are not persisted.</span>
        </div>
      </section>

      {selectedPatient && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-slate-950/40 p-4"
          onClick={() => setSelectedPatient(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="patient-detail-title"
            className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-2xl"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-teal-700">
                  Demo patient summary
                </p>
                <h2
                  id="patient-detail-title"
                  className="mt-2 text-xl font-bold text-[#10243B]"
                >
                  {selectedPatient.name}
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                  {selectedPatient.uhid}
                </p>
              </div>
              <button
                type="button"
                aria-label="Close patient details"
                onClick={() => setSelectedPatient(null)}
                className="rounded-lg p-2 text-slate-500 hover:bg-slate-100"
              >
                <X size={20} />
              </button>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-3">
              {[
                ["Age / Gender", `${selectedPatient.age} · ${selectedPatient.gender}`],
                ["Ward / Bed", `${selectedPatient.ward} · ${selectedPatient.bed}`],
                ["Attending Doctor", selectedPatient.doctor],
                ["Admission Date", selectedPatient.admitted],
                ["Care Status", selectedPatient.status],
                ["Priority", selectedPatient.priority],
              ].map(([label, value]) => (
                <div
                  key={label}
                  className="rounded-xl bg-slate-50 p-3"
                >
                  <p className="text-xs text-slate-500">{label}</p>
                  <p className="mt-1 text-sm font-semibold text-slate-800">
                    {value}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-4 rounded-xl border border-slate-200 p-4">
              <div className="flex items-center gap-2 text-sm font-semibold text-slate-800">
                <UserRound size={17} className="text-teal-700" />
                Care summary
              </div>
              <p className="mt-2 text-sm text-slate-600">
                {selectedPatient.diagnosis}
              </p>
            </div>

            <div className="mt-6 flex justify-end">
              <button
                type="button"
                onClick={() => setSelectedPatient(null)}
                className="rounded-xl bg-[#10243B] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#193b5b]"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="flex items-start gap-3 rounded-xl border border-slate-200 bg-white p-4">
        <ArrowUpRight size={18} className="mt-0.5 text-teal-700" />
        <p className="text-xs leading-5 text-slate-500">
          This screen is a frontend prototype. Patient assignments and clinical
          status must be sourced from authorized hospital systems before being
          used for actual patient care.
        </p>
      </div>
    </div>
  );
}
