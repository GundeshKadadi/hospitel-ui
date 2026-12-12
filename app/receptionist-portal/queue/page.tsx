
"use client";

import { useMemo, useState } from "react";
import {
  Search,
  Users,
  Clock3,
  Stethoscope,
  CheckCircle2,
  ArrowRight,
  RefreshCw,
  UserCheck,
  AlertTriangle,
} from "lucide-react";

type QueueStatus = "Waiting" | "Checked In" | "With Doctor" | "Completed";
type Priority = "Normal" | "Priority" | "Urgent";

type QueuePatient = {
  id: string;
  token: string;
  name: string;
  uhid: string;
  age: number;
  doctor: string;
  department: string;
  appointmentTime: string;
  waitingMinutes: number;
  priority: Priority;
  status: QueueStatus;
};

const initialQueue: QueuePatient[] = [
  {
    id: "1",
    token: "A01",
    name: "Anita Sharma",
    uhid: "HOSP-2026-000125",
    age: 34,
    doctor: "Dr. Priya Rao",
    department: "General Medicine",
    appointmentTime: "09:30 AM",
    waitingMinutes: 24,
    priority: "Normal",
    status: "Checked In",
  },
  {
    id: "2",
    token: "C01",
    name: "Rajesh Kumar",
    uhid: "HOSP-2026-000124",
    age: 56,
    doctor: "Dr. Arjun Mehta",
    department: "Cardiology",
    appointmentTime: "09:45 AM",
    waitingMinutes: 18,
    priority: "Priority",
    status: "With Doctor",
  },
  {
    id: "3",
    token: "A02",
    name: "Mohammed Ali",
    uhid: "HOSP-2026-000126",
    age: 42,
    doctor: "Dr. Priya Rao",
    department: "General Medicine",
    appointmentTime: "10:00 AM",
    waitingMinutes: 15,
    priority: "Normal",
    status: "Waiting",
  },
  {
    id: "4",
    token: "D01",
    name: "Sneha Reddy",
    uhid: "HOSP-2026-000127",
    age: 29,
    doctor: "Dr. Kavita Nair",
    department: "Dermatology",
    appointmentTime: "10:15 AM",
    waitingMinutes: 10,
    priority: "Normal",
    status: "Waiting",
  },
  {
    id: "5",
    token: "C02",
    name: "Vikram Singh",
    uhid: "HOSP-2026-000128",
    age: 63,
    doctor: "Dr. Arjun Mehta",
    department: "Cardiology",
    appointmentTime: "10:30 AM",
    waitingMinutes: 35,
    priority: "Urgent",
    status: "Waiting",
  },
  {
    id: "6",
    token: "A03",
    name: "Meera Joshi",
    uhid: "HOSP-2026-000129",
    age: 47,
    doctor: "Dr. Priya Rao",
    department: "General Medicine",
    appointmentTime: "10:45 AM",
    waitingMinutes: 5,
    priority: "Normal",
    status: "Completed",
  },
];

const statusStyles: Record<QueueStatus, string> = {
  Waiting: "bg-amber-50 text-amber-700",
  "Checked In": "bg-teal-50 text-teal-700",
  "With Doctor": "bg-blue-50 text-blue-700",
  Completed: "bg-emerald-50 text-emerald-700",
};

const priorityStyles: Record<Priority, string> = {
  Normal: "bg-slate-100 text-slate-600",
  Priority: "bg-orange-50 text-orange-700",
  Urgent: "bg-rose-50 text-rose-700",
};

export default function PatientQueuePage() {
  const [patients, setPatients] = useState(initialQueue);
  const [search, setSearch] = useState("");
  const [department, setDepartment] = useState("All Departments");
  const [statusFilter, setStatusFilter] = useState("All Statuses");
  const [notice, setNotice] = useState("");

  const departments = [
    "All Departments",
    ...Array.from(new Set(initialQueue.map((p) => p.department))),
  ];

  const waitingCount = patients.filter(
    (p) => p.status === "Waiting"
  ).length;

  const inConsultationCount = patients.filter(
    (p) => p.status === "With Doctor"
  ).length;

  const checkedInCount = patients.filter(
    (p) => p.status === "Checked In"
  ).length;

  const filteredPatients = useMemo(() => {
    const query = search.trim().toLowerCase();

    return patients
      .filter((patient) => {
        const matchesSearch =
          !query ||
          patient.name.toLowerCase().includes(query) ||
          patient.uhid.toLowerCase().includes(query) ||
          patient.token.toLowerCase().includes(query);

        const matchesDepartment =
          department === "All Departments" ||
          patient.department === department;

        const matchesStatus =
          statusFilter === "All Statuses" ||
          patient.status === statusFilter;

        return matchesSearch && matchesDepartment && matchesStatus;
      })
      .sort((a, b) => {
        const order: Record<QueueStatus, number> = {
          "With Doctor": 0,
          "Checked In": 1,
          Waiting: 2,
          Completed: 3,
        };

        return order[a.status] - order[b.status];
      });
  }, [patients, search, department, statusFilter]);

  function updateStatus(id: string, status: QueueStatus) {
    const patient = patients.find((p) => p.id === id);
    if (!patient) return;

    setPatients((current) =>
      current.map((p) => (p.id === id ? { ...p, status } : p))
    );

    setNotice(`${patient.name}: status updated to "${status}".`);
  }

  function refreshQueue() {
    setSearch("");
    setDepartment("All Departments");
    setStatusFilter("All Statuses");
    setNotice("Queue view refreshed. Demo data remains unchanged.");
  }

  return (
    <div className="mx-auto space-y-6 p-4 sm:p-6 lg:p-8">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <p className="text-sm font-medium text-teal-700">
            Receptionist Portal
          </p>
          <h1 className="mt-1 text-2xl font-bold tracking-tight text-slate-900">
            Patient Queue
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Monitor patient flow and consultation progress across departments.
          </p>
        </div>

        <button
          type="button"
          onClick={refreshQueue}
          className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50"
        >
          <RefreshCw size={16} />
          Refresh View
        </button>
      </div>

      {notice && (
        <div
          role="status"
          className="flex items-center justify-between gap-3 rounded-xl border border-teal-100 bg-teal-50 px-4 py-3 text-sm text-teal-800"
        >
          <span>{notice}</span>
          <button
            type="button"
            onClick={() => setNotice("")}
            className="font-semibold hover:underline"
          >
            Dismiss
          </button>
        </div>
      )}

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <SummaryCard
          title="Waiting Patients"
          value={String(waitingCount)}
          subtitle="Awaiting consultation"
          icon={<Clock3 size={20} />}
          iconClass="bg-amber-50 text-amber-700"
        />
        <SummaryCard
          title="Checked In"
          value={String(checkedInCount)}
          subtitle="Ready to be called"
          icon={<UserCheck size={20} />}
          iconClass="bg-teal-50 text-teal-700"
        />
        <SummaryCard
          title="With Doctor"
          value={String(inConsultationCount)}
          subtitle="Consultations in progress"
          icon={<Stethoscope size={20} />}
          iconClass="bg-blue-50 text-blue-700"
        />
        <SummaryCard
          title="Total Queue"
          value={String(patients.filter((p) => p.status !== "Completed").length)}
          subtitle="Active appointments"
          icon={<Users size={20} />}
          iconClass="bg-slate-100 text-slate-700"
        />
      </div>

      <div className="grid gap-4 xl:grid-cols-[1.4fr_1fr]">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <h2 className="font-semibold text-slate-900">
            Department Overview
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Current patient distribution by department.
          </p>

          <div className="mt-5 space-y-5">
            {departments
              .filter((d) => d !== "All Departments")
              .map((d) => {
                const total = patients.filter(
                  (p) => p.department === d && p.status !== "Completed"
                ).length;

                const activeTotal = Math.max(
                  1,
                  patients.filter((p) => p.status !== "Completed").length
                );

                return (
                  <div key={d}>
                    <div className="mb-2 flex items-center justify-between gap-3">
                      <span className="text-sm font-medium text-slate-700">
                        {d}
                      </span>
                      <span className="text-sm font-semibold text-slate-900">
                        {total} patients
                      </span>
                    </div>
                    <div className="h-2 overflow-hidden rounded-full bg-slate-100">
                      <div
                        className="h-full rounded-full bg-teal-700 transition-all"
                        style={{
                          width: `${(total / activeTotal) * 100}%`,
                        }}
                      />
                    </div>
                  </div>
                );
              })}
          </div>
        </div>

        <div className="rounded-2xl border border-rose-100 bg-white p-5 shadow-sm">
          <div className="flex items-center gap-2">
            <AlertTriangle size={19} className="text-rose-600" />
            <h2 className="font-semibold text-slate-900">
              Priority Attention
            </h2>
          </div>
          <p className="mt-1 text-sm text-slate-500">
            Demo patients marked for priority review.
          </p>

          <div className="mt-4 space-y-3">
            {patients
              .filter(
                (p) =>
                  (p.priority === "Urgent" || p.priority === "Priority") &&
                  p.status !== "Completed"
              )
              .map((patient) => (
                <div
                  key={patient.id}
                  className="rounded-xl border border-slate-100 p-3"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="font-semibold text-slate-800">
                        {patient.name}
                      </p>
                      <p className="mt-1 text-xs text-slate-500">
                        Token {patient.token} · {patient.department}
                      </p>
                    </div>
                    <span
                      className={`rounded-full px-2 py-1 text-xs font-semibold ${priorityStyles[patient.priority]}`}
                    >
                      {patient.priority}
                    </span>
                  </div>
                  <p className="mt-2 text-xs text-slate-500">
                    Waiting {patient.waitingMinutes} minutes
                  </p>
                </div>
              ))}

            {patients.every(
              (p) =>
                (p.priority !== "Urgent" && p.priority !== "Priority") ||
                p.status === "Completed"
            ) && (
              <p className="rounded-xl bg-slate-50 p-4 text-sm text-slate-500">
                No active priority patients in this demo queue.
              </p>
            )}
          </div>
        </div>
      </div>

      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="border-b border-slate-100 p-5">
          <h2 className="font-semibold text-slate-900">Queue Board</h2>
          <p className="mt-1 text-sm text-slate-500">
            Update patient statuses as they move through the clinic.
          </p>

          <div className="mt-4 grid gap-3 md:grid-cols-3">
            <div className="relative">
              <Search
                size={17}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
              />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search name, UHID, token..."
                className="h-10 w-full rounded-xl border border-slate-200 pl-9 pr-3 text-sm outline-none focus:border-teal-600 focus:ring-2 focus:ring-teal-100"
              />
            </div>

            <select
              value={department}
              onChange={(e) => setDepartment(e.target.value)}
              className="h-10 rounded-xl border border-slate-200 px-3 text-sm outline-none focus:border-teal-600"
            >
              {departments.map((d) => (
                <option key={d} value={d}>
                  {d}
                </option>
              ))}
            </select>

            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="h-10 rounded-xl border border-slate-200 px-3 text-sm outline-none focus:border-teal-600"
            >
              {[
                "All Statuses",
                "Waiting",
                "Checked In",
                "With Doctor",
                "Completed",
              ].map((status) => (
                <option key={status} value={status}>
                  {status}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[1050px] text-left">
            <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
              <tr>
                <th className="px-5 py-3 font-semibold">Token / Patient</th>
                <th className="px-5 py-3 font-semibold">Doctor</th>
                <th className="px-5 py-3 font-semibold">Appointment</th>
                <th className="px-5 py-3 font-semibold">Waiting</th>
                <th className="px-5 py-3 font-semibold">Priority</th>
                <th className="px-5 py-3 font-semibold">Status</th>
                <th className="px-5 py-3 font-semibold">Update</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">
              {filteredPatients.map((patient) => (
                <tr key={patient.id} className="hover:bg-slate-50/70">
                  <td className="px-5 py-4">
                    <span className="inline-flex rounded-lg bg-slate-100 px-2.5 py-1 text-xs font-bold text-slate-700">
                      {patient.token}
                    </span>
                    <p className="mt-2 font-semibold text-slate-900">
                      {patient.name}
                    </p>
                    <p className="mt-1 text-xs text-slate-500">
                      {patient.uhid} · {patient.age} years
                    </p>
                  </td>

                  <td className="px-5 py-4">
                    <p className="text-sm font-medium text-slate-800">
                      {patient.doctor}
                    </p>
                    <p className="mt-1 text-xs text-slate-500">
                      {patient.department}
                    </p>
                  </td>

                  <td className="px-5 py-4 text-sm text-slate-700">
                    {patient.appointmentTime}
                  </td>

                  <td className="px-5 py-4">
                    <span
                      className={`text-sm font-semibold ${
                        patient.waitingMinutes >= 30
                          ? "text-rose-600"
                          : "text-slate-700"
                      }`}
                    >
                      {patient.status === "With Doctor"
                        ? "In consultation"
                        : `${patient.waitingMinutes} min`}
                    </span>
                  </td>

                  <td className="px-5 py-4">
                    <span
                      className={`rounded-full px-2.5 py-1 text-xs font-semibold ${priorityStyles[patient.priority]}`}
                    >
                      {patient.priority}
                    </span>
                  </td>

                  <td className="px-5 py-4">
                    <span
                      className={`rounded-full px-2.5 py-1 text-xs font-semibold ${statusStyles[patient.status]}`}
                    >
                      {patient.status}
                    </span>
                  </td>

                  <td className="px-5 py-4">
                    {patient.status === "Waiting" && (
                      <button
                        type="button"
                        onClick={() => updateStatus(patient.id, "Checked In")}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-teal-200 px-3 py-2 text-xs font-semibold text-teal-800 hover:bg-teal-50"
                      >
                        <UserCheck size={14} />
                        Check in
                      </button>
                    )}

                    {patient.status === "Checked In" && (
                      <button
                        type="button"
                        onClick={() => updateStatus(patient.id, "With Doctor")}
                        className="inline-flex items-center gap-1.5 rounded-lg bg-blue-700 px-3 py-2 text-xs font-semibold text-white hover:bg-blue-800"
                      >
                        Call patient
                        <ArrowRight size={14} />
                      </button>
                    )}

                    {patient.status === "With Doctor" && (
                      <button
                        type="button"
                        onClick={() => updateStatus(patient.id, "Completed")}
                        className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-700 px-3 py-2 text-xs font-semibold text-white hover:bg-emerald-800"
                      >
                        <CheckCircle2 size={14} />
                        Complete
                      </button>
                    )}

                    {patient.status === "Completed" && (
                      <span className="text-xs text-slate-400">
                        Visit completed
                      </span>
                    )}
                  </td>
                </tr>
              ))}

              {filteredPatients.length === 0 && (
                <tr>
                  <td colSpan={7} className="px-5 py-12 text-center">
                    <Users size={28} className="mx-auto text-slate-300" />
                    <p className="mt-3 font-medium text-slate-700">
                      No matching patients
                    </p>
                    <p className="mt-1 text-sm text-slate-500">
                      Change your search or filters to see more patients.
                    </p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      <p className="text-xs text-slate-400">
        UI demo only. Queue statuses are held in local page state and reset on
        refresh. Waiting times and priority labels are illustrative, not
        live clinical data.
      </p>
    </div>
  );
}

function SummaryCard({
  title,
  value,
  subtitle,
  icon,
  iconClass,
}: {
  title: string;
  value: string;
  subtitle: string;
  icon: React.ReactNode;
  iconClass: string;
}) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-sm text-slate-500">{title}</p>
          <p className="mt-2 text-2xl font-bold text-slate-900">{value}</p>
          <p className="mt-1 text-xs text-slate-500">{subtitle}</p>
        </div>
        <div className={`rounded-xl p-3 ${iconClass}`}>{icon}</div>
      </div>
    </div>
  );
}
