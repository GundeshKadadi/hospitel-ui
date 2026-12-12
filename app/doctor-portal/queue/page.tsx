
"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  Activity,
  ArrowRight,
  Clock3,
  Filter,
  Search,
  Stethoscope,
  Users,
} from "lucide-react";

type PatientStatus = "Waiting" | "In Consultation" | "Completed";

type QueuePatient = {
  id: string;
  token: string;
  name: string;
  age: number;
  gender: string;
  reason: string;
  arrival: string;
  waitMinutes: number;
  priority: "Routine" | "Priority" | "Urgent";
  status: PatientStatus;
};

const initialPatients: QueuePatient[] = [
  {
    id: "HOSP-2026-000125",
    token: "A01",
    name: "Anita Sharma",
    age: 32,
    gender: "Female",
    reason: "General check-up",
    arrival: "08:45 AM",
    waitMinutes: 0,
    priority: "Routine",
    status: "Completed",
  },
  {
    id: "HOSP-2026-000124",
    token: "A02",
    name: "Rajesh Kumar",
    age: 54,
    gender: "Male",
    reason: "Blood pressure follow-up",
    arrival: "09:05 AM",
    waitMinutes: 18,
    priority: "Priority",
    status: "In Consultation",
  },
  {
    id: "HOSP-2026-000127",
    token: "A03",
    name: "Meera Reddy",
    age: 41,
    gender: "Female",
    reason: "Headache and fatigue",
    arrival: "09:15 AM",
    waitMinutes: 22,
    priority: "Routine",
    status: "Waiting",
  },
  {
    id: "HOSP-2026-000126",
    token: "A04",
    name: "Mohammed Ali",
    age: 47,
    gender: "Male",
    reason: "Diabetes follow-up",
    arrival: "09:20 AM",
    waitMinutes: 27,
    priority: "Priority",
    status: "Waiting",
  },
  {
    id: "HOSP-2026-000128",
    token: "A05",
    name: "Kavya Nair",
    age: 29,
    gender: "Female",
    reason: "Fever and weakness",
    arrival: "09:35 AM",
    waitMinutes: 12,
    priority: "Urgent",
    status: "Waiting",
  },
  {
    id: "HOSP-2026-000129",
    token: "A06",
    name: "Arjun Rao",
    age: 63,
    gender: "Male",
    reason: "Routine follow-up",
    arrival: "09:40 AM",
    waitMinutes: 8,
    priority: "Routine",
    status: "Waiting",
  },
];

const statusStyles: Record<PatientStatus, string> = {
  Waiting: "bg-amber-50 text-amber-700",
  "In Consultation": "bg-blue-50 text-blue-700",
  Completed: "bg-emerald-50 text-emerald-700",
};

const priorityStyles: Record<QueuePatient["priority"], string> = {
  Routine: "bg-slate-100 text-slate-600",
  Priority: "bg-orange-50 text-orange-700",
  Urgent: "bg-rose-50 text-rose-700",
};

export default function DoctorQueuePage() {
  const [patients, setPatients] = useState(initialPatients);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [priorityFilter, setPriorityFilter] = useState("All");

  const filteredPatients = useMemo(() => {
    const query = search.trim().toLowerCase();

    return patients.filter((patient) => {
      const matchesSearch =
        !query ||
        patient.name.toLowerCase().includes(query) ||
        patient.id.toLowerCase().includes(query) ||
        patient.token.toLowerCase().includes(query);

      const matchesStatus =
        statusFilter === "All" || patient.status === statusFilter;

      const matchesPriority =
        priorityFilter === "All" || patient.priority === priorityFilter;

      return matchesSearch && matchesStatus && matchesPriority;
    });
  }, [patients, search, statusFilter, priorityFilter]);

  const waitingCount = patients.filter(
    (patient) => patient.status === "Waiting"
  ).length;

  const consultingCount = patients.filter(
    (patient) => patient.status === "In Consultation"
  ).length;

  const completedCount = patients.filter(
    (patient) => patient.status === "Completed"
  ).length;

  function startConsultation(patientId: string) {
    setPatients((current) =>
      current.map((patient) =>
        patient.id === patientId
          ? { ...patient, status: "In Consultation" }
          : patient
      )
    );
  }

  function completeConsultation(patientId: string) {
    setPatients((current) =>
      current.map((patient) =>
        patient.id === patientId
          ? { ...patient, status: "Completed" }
          : patient
      )
    );
  }

  return (
    <div className="space-y-6">
      <section className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <p className="flex items-center gap-2 text-sm text-slate-500">
            <Users size={16} />
            Doctor workspace / Patient queue
          </p>
          <h2 className="mt-2 text-2xl font-bold text-[#10243B]">
            Patient Queue
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Review patient arrivals and manage your consultation workflow.
          </p>
        </div>

        <Link
          href="/doctor-portal/consultations"
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#116B70] px-4 py-3 text-sm font-semibold text-white hover:bg-teal-800"
        >
          Open Consultations
          <ArrowRight size={17} />
        </Link>
      </section>

      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <div className="flex items-center justify-between">
            <p className="text-sm text-slate-500">Total patients</p>
            <Users size={20} className="text-teal-700" />
          </div>
          <p className="mt-3 text-3xl font-bold text-[#10243B]">
            {patients.length}
          </p>
          <p className="mt-1 text-xs text-slate-500">Today&apos;s demo queue</p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <div className="flex items-center justify-between">
            <p className="text-sm text-slate-500">Waiting</p>
            <Clock3 size={20} className="text-amber-600" />
          </div>
          <p className="mt-3 text-3xl font-bold text-[#10243B]">
            {waitingCount}
          </p>
          <p className="mt-1 text-xs text-slate-500">Awaiting consultation</p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <div className="flex items-center justify-between">
            <p className="text-sm text-slate-500">In consultation</p>
            <Stethoscope size={20} className="text-blue-600" />
          </div>
          <p className="mt-3 text-3xl font-bold text-[#10243B]">
            {consultingCount}
          </p>
          <p className="mt-1 text-xs text-slate-500">Currently being seen</p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <div className="flex items-center justify-between">
            <p className="text-sm text-slate-500">Completed</p>
            <Activity size={20} className="text-emerald-600" />
          </div>
          <p className="mt-3 text-3xl font-bold text-[#10243B]">
            {completedCount}
          </p>
          <p className="mt-1 text-xs text-slate-500">Consultations finished</p>
        </div>
      </section>

      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <div className="grid grid-cols-1 gap-3 md:grid-cols-[minmax(0,1fr)_190px_190px]">
          <div className="relative">
            <Search
              size={18}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
            />
            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search patient name, UHID or token..."
              className="w-full rounded-xl border border-slate-200 py-3 pl-10 pr-4 text-sm outline-none focus:border-teal-600 focus:ring-2 focus:ring-teal-100"
            />
          </div>

          <div className="relative">
            <Filter
              size={16}
              className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
            />
            <select
              value={statusFilter}
              onChange={(event) => setStatusFilter(event.target.value)}
              className="w-full rounded-xl border border-slate-200 bg-white py-3 pl-9 pr-3 text-sm outline-none focus:border-teal-600"
            >
              <option value="All">All statuses</option>
              <option value="Waiting">Waiting</option>
              <option value="In Consultation">In Consultation</option>
              <option value="Completed">Completed</option>
            </select>
          </div>

          <select
            value={priorityFilter}
            onChange={(event) => setPriorityFilter(event.target.value)}
            className="w-full rounded-xl border border-slate-200 bg-white px-3 py-3 text-sm outline-none focus:border-teal-600"
          >
            <option value="All">All priorities</option>
            <option value="Routine">Routine</option>
            <option value="Priority">Priority</option>
            <option value="Urgent">Urgent</option>
          </select>
        </div>
      </section>

      <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 p-5">
          <div>
            <h3 className="font-bold text-[#10243B]">Today&apos;s patient list</h3>
            <p className="mt-1 text-sm text-slate-500">
              Showing {filteredPatients.length} of {patients.length} patients
            </p>
          </div>
          <span className="rounded-full bg-teal-50 px-3 py-1.5 text-xs font-semibold text-teal-800">
            General Medicine · Room 04
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[900px] text-left text-sm">
            <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
              <tr>
                <th className="px-5 py-4 font-semibold">Token / Patient</th>
                <th className="px-5 py-4 font-semibold">Reason for visit</th>
                <th className="px-5 py-4 font-semibold">Arrival / Wait</th>
                <th className="px-5 py-4 font-semibold">Priority</th>
                <th className="px-5 py-4 font-semibold">Status</th>
                <th className="px-5 py-4 text-right font-semibold">Action</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">
              {filteredPatients.map((patient) => (
                <tr key={patient.id} className="hover:bg-slate-50">
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-teal-50 font-semibold text-teal-800">
                        {patient.name
                          .split(" ")
                          .map((part) => part[0])
                          .join("")}
                      </div>
                      <div>
                        <p className="font-semibold text-slate-800">
                          {patient.name}
                        </p>
                        <p className="mt-1 text-xs text-slate-500">
                          {patient.token} · {patient.age} yrs · {patient.gender}
                        </p>
                        <p className="mt-1 text-xs text-slate-400">
                          {patient.id}
                        </p>
                      </div>
                    </div>
                  </td>

                  <td className="px-5 py-4 text-slate-600">
                    {patient.reason}
                  </td>

                  <td className="px-5 py-4">
                    <p className="text-slate-700">{patient.arrival}</p>
                    <p
                      className={`mt-1 text-xs ${
                        patient.waitMinutes >= 20
                          ? "font-semibold text-rose-600"
                          : "text-slate-500"
                      }`}
                    >
                      {patient.waitMinutes === 0
                        ? "No wait"
                        : `${patient.waitMinutes} min wait`}
                    </p>
                  </td>

                  <td className="px-5 py-4">
                    <span
                      className={`rounded-full px-3 py-1.5 text-xs font-medium ${priorityStyles[patient.priority]}`}
                    >
                      {patient.priority}
                    </span>
                  </td>

                  <td className="px-5 py-4">
                    <span
                      className={`whitespace-nowrap rounded-full px-3 py-1.5 text-xs font-medium ${statusStyles[patient.status]}`}
                    >
                      {patient.status}
                    </span>
                  </td>

                  <td className="px-5 py-4 text-right">
                    {patient.status === "Waiting" && (
                      <button
                        type="button"
                        onClick={() => startConsultation(patient.id)}
                        className="whitespace-nowrap rounded-lg bg-[#116B70] px-3 py-2 text-xs font-semibold text-white hover:bg-teal-800"
                      >
                        Start consultation
                      </button>
                    )}

                    {patient.status === "In Consultation" && (
                      <button
                        type="button"
                        onClick={() => completeConsultation(patient.id)}
                        className="whitespace-nowrap rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-2 text-xs font-semibold text-emerald-700 hover:bg-emerald-100"
                      >
                        Mark completed
                      </button>
                    )}

                    {patient.status === "Completed" && (
                      <span className="text-xs font-medium text-emerald-700">
                        Finished
                      </span>
                    )}
                  </td>
                </tr>
              ))}

              {filteredPatients.length === 0 && (
                <tr>
                  <td
                    colSpan={6}
                    className="px-5 py-12 text-center text-sm text-slate-500"
                  >
                    No patients match your search or filters.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>

      <p className="text-xs leading-5 text-slate-500">
        Demo only: patient details, waiting times, priorities and status changes
        are local UI state. No real patient records are updated.
      </p>
    </div>
  );
}
