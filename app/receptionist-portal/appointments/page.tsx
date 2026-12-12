
"use client";

import { useMemo, useState } from "react";
import {
  ArrowDownWideNarrow,
  CalendarDays,
  CheckCircle2,
  Clock3,
  Plus,
  Search,
  Stethoscope,
  UserRound,
  X,
} from "lucide-react";

type AppointmentStatus =
  | "Scheduled"
  | "Checked In"
  | "Completed"
  | "Cancelled";

type Appointment = {
  id: string;
  patient: string;
  patientId: string;
  doctor: string;
  department: string;
  date: string;
  time: string;
  status: AppointmentStatus;
  type: string;
};

const initialAppointments: Appointment[] = [
  {
    id: "APT-001",
    patient: "Anita Sharma",
    patientId: "HOSP-2026-000125",
    doctor: "Dr. Priya Rao",
    department: "General Medicine",
    date: "2026-10-11",
    time: "09:00",
    status: "Checked In",
    type: "Follow-up",
  },
  {
    id: "APT-002",
    patient: "Rahul Verma",
    patientId: "HOSP-2026-000127",
    doctor: "Dr. Amit Shah",
    department: "Orthopedics",
    date: "2026-10-11",
    time: "09:15",
    status: "Scheduled",
    type: "Consultation",
  },
  {
    id: "APT-003",
    patient: "Meera Reddy",
    patientId: "HOSP-2026-000128",
    doctor: "Dr. Priya Rao",
    department: "General Medicine",
    date: "2026-10-11",
    time: "09:30",
    status: "Scheduled",
    type: "Consultation",
  },
  {
    id: "APT-004",
    patient: "Mohammed Ali",
    patientId: "HOSP-2026-000126",
    doctor: "Dr. Neha Kapoor",
    department: "Cardiology",
    date: "2026-10-11",
    time: "09:45",
    status: "Checked In",
    type: "Follow-up",
  },
  {
    id: "APT-005",
    patient: "Sneha Patel",
    patientId: "HOSP-2026-000129",
    doctor: "Dr. Amit Shah",
    department: "Orthopedics",
    date: "2026-10-12",
    time: "10:00",
    status: "Scheduled",
    type: "Consultation",
  },
  {
    id: "APT-006",
    patient: "Arjun Rao",
    patientId: "HOSP-2026-000130",
    doctor: "Dr. Neha Kapoor",
    department: "Cardiology",
    date: "2026-10-10",
    time: "11:00",
    status: "Completed",
    type: "Follow-up",
  },
];

const statusStyles: Record<AppointmentStatus, string> = {
  Scheduled: "bg-blue-50 text-blue-700 ring-blue-200",
  "Checked In": "bg-emerald-50 text-emerald-700 ring-emerald-200",
  Completed: "bg-slate-100 text-slate-600 ring-slate-200",
  Cancelled: "bg-rose-50 text-rose-700 ring-rose-200",
};

const inputClass =
  "w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-800 outline-none transition focus:border-teal-600 focus:ring-2 focus:ring-teal-100";

function formatDate(date: string) {
  if (!date) return "—";

  return new Date(`${date}T12:00:00`).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

function formatTime(time: string) {
  const [hours, minutes] = time.split(":").map(Number);

  // Use a fixed reference date to avoid reading the current time
  // during prerendering.
  const date = new Date(2000, 0, 1, hours, minutes, 0, 0);

  return date.toLocaleTimeString("en-IN", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  });
}

export default function ReceptionistAppointmentsPage() {
  const [appointments, setAppointments] =
    useState<Appointment[]>(initialAppointments);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [dateFilter, setDateFilter] = useState("");
  const [departmentFilter, setDepartmentFilter] = useState("All");
  const [showForm, setShowForm] = useState(false);
  const [notice, setNotice] = useState("");

  const [patient, setPatient] = useState("");
  const [patientId, setPatientId] = useState("");
  const [doctor, setDoctor] = useState("Dr. Priya Rao");
  const [department, setDepartment] = useState("General Medicine");
  const [date, setDate] = useState("2026-10-12");
  const [time, setTime] = useState("10:00");
  const [type, setType] = useState("Consultation");

  const filteredAppointments = useMemo(() => {
    const query = search.trim().toLowerCase();

    return appointments
      .filter((appointment) => {
        const matchesSearch =
          !query ||
          appointment.patient.toLowerCase().includes(query) ||
          appointment.patientId.toLowerCase().includes(query) ||
          appointment.id.toLowerCase().includes(query) ||
          appointment.doctor.toLowerCase().includes(query);

        const matchesStatus =
          statusFilter === "All" || appointment.status === statusFilter;

        const matchesDate =
          !dateFilter || appointment.date === dateFilter;

        const matchesDepartment =
          departmentFilter === "All" ||
          appointment.department === departmentFilter;

        return (
          matchesSearch &&
          matchesStatus &&
          matchesDate &&
          matchesDepartment
        );
      })
      .sort((a, b) =>
        `${a.date} ${a.time}`.localeCompare(`${b.date} ${b.time}`)
      );
  }, [appointments, search, statusFilter, dateFilter, departmentFilter]);

  const summary = [
    {
      label: "Total appointments",
      value: appointments.length,
      icon: CalendarDays,
      style: "bg-blue-50 text-blue-700",
    },
    {
      label: "Scheduled",
      value: appointments.filter((a) => a.status === "Scheduled").length,
      icon: Clock3,
      style: "bg-amber-50 text-amber-700",
    },
    {
      label: "Checked in",
      value: appointments.filter((a) => a.status === "Checked In").length,
      icon: CheckCircle2,
      style: "bg-emerald-50 text-emerald-700",
    },
    {
      label: "Completed",
      value: appointments.filter((a) => a.status === "Completed").length,
      icon: Stethoscope,
      style: "bg-violet-50 text-violet-700",
    },
  ];

  function resetForm() {
    setPatient("");
    setPatientId("");
    setDoctor("Dr. Priya Rao");
    setDepartment("General Medicine");
    setDate("2026-10-12");
    setTime("10:00");
    setType("Consultation");
  }

  function handleCreateAppointment(
    event: React.FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();

    const newAppointment: Appointment = {
      id: `APT-${String(Date.now()).slice(-6)}`,
      patient: patient.trim(),
      patientId: patientId.trim(),
      doctor,
      department,
      date,
      time,
      status: "Scheduled",
      type,
    };

    setAppointments((current) => [...current, newAppointment]);
    setNotice("Demo appointment created successfully.");
    setShowForm(false);
    resetForm();
  }

  function updateStatus(id: string, status: AppointmentStatus) {
    setAppointments((current) =>
      current.map((appointment) =>
        appointment.id === id ? { ...appointment, status } : appointment
      )
    );
    setNotice(`Appointment status updated to ${status}.`);
  }

  return (
    <div className="min-h-screen bg-slate-50/70 p-4 sm:p-6 lg:p-8">
      <div className="mx-auto max-w-7xl space-y-6">
        {/* Heading */}
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <div className="mb-2 flex items-center gap-2 text-sm text-slate-500">
              <span>Receptionist Portal</span>
              <span>/</span>
              <span className="text-teal-700">Appointments</span>
            </div>

            <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              Appointment Management
            </h1>
            <p className="mt-1 text-sm text-slate-500">
              Search appointments, manage check-ins, and register new bookings.
            </p>
          </div>

          <button
            onClick={() => {
              setShowForm((current) => !current);
              setNotice("");
            }}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#116B70] px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#0d5559]"
          >
            {showForm ? <X size={18} /> : <Plus size={18} />}
            {showForm ? "Close form" : "New appointment"}
          </button>
        </div>

        {/* Notice */}
        <div className="rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-800">
          <strong>Demo mode:</strong> Appointment records are fictional and
          changes remain in local page state. No live hospital schedule is
          modified.
        </div>

        {notice && (
          <div
            role="status"
            className="flex items-center justify-between gap-3 rounded-xl border border-teal-200 bg-teal-50 px-4 py-3 text-sm text-teal-800"
          >
            <span>{notice}</span>
            <button
              onClick={() => setNotice("")}
              aria-label="Dismiss notification"
              className="rounded-lg p-1 hover:bg-teal-100"
            >
              <X size={16} />
            </button>
          </div>
        )}

        {/* Summary cards */}
        <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {summary.map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.label}
                className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
              >
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p className="text-sm text-slate-500">{item.label}</p>
                    <p className="mt-2 text-3xl font-bold text-slate-900">
                      {item.value}
                    </p>
                  </div>
                  <div
                    className={`flex h-11 w-11 items-center justify-center rounded-xl ${item.style}`}
                  >
                    <Icon size={21} />
                  </div>
                </div>
              </div>
            );
          })}
        </section>

        {/* New appointment form */}
        {showForm && (
          <form
            onSubmit={handleCreateAppointment}
            className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6"
          >
            <div className="mb-5">
              <h2 className="text-lg font-bold text-slate-900">
                Create demo appointment
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                Enter fictional patient details for the UI demonstration.
              </p>
            </div>

            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
              <label className="space-y-1.5">
                <span className="text-sm font-medium text-slate-700">
                  Patient name
                </span>
                <input
                  required
                  value={patient}
                  onChange={(e) => setPatient(e.target.value)}
                  placeholder="Enter patient name"
                  className={inputClass}
                />
              </label>

              <label className="space-y-1.5">
                <span className="text-sm font-medium text-slate-700">
                  Patient ID
                </span>
                <input
                  required
                  value={patientId}
                  onChange={(e) => setPatientId(e.target.value)}
                  placeholder="HOSP-DEMO-001"
                  className={inputClass}
                />
              </label>

              <label className="space-y-1.5">
                <span className="text-sm font-medium text-slate-700">
                  Appointment type
                </span>
                <select
                  value={type}
                  onChange={(e) => setType(e.target.value)}
                  className={inputClass}
                >
                  <option>Consultation</option>
                  <option>Follow-up</option>
                  <option>Review</option>
                </select>
              </label>

              <label className="space-y-1.5">
                <span className="text-sm font-medium text-slate-700">
                  Doctor
                </span>
                <select
                  value={doctor}
                  onChange={(e) => {
                    const nextDoctor = e.target.value;
                    setDoctor(nextDoctor);

                    if (nextDoctor === "Dr. Priya Rao") {
                      setDepartment("General Medicine");
                    } else if (nextDoctor === "Dr. Amit Shah") {
                      setDepartment("Orthopedics");
                    } else {
                      setDepartment("Cardiology");
                    }
                  }}
                  className={inputClass}
                >
                  <option>Dr. Priya Rao</option>
                  <option>Dr. Amit Shah</option>
                  <option>Dr. Neha Kapoor</option>
                </select>
              </label>

              <label className="space-y-1.5">
                <span className="text-sm font-medium text-slate-700">
                  Department
                </span>
                <select
                  value={department}
                  onChange={(e) => setDepartment(e.target.value)}
                  className={inputClass}
                >
                  <option>General Medicine</option>
                  <option>Orthopedics</option>
                  <option>Cardiology</option>
                </select>
              </label>

              <label className="space-y-1.5">
                <span className="text-sm font-medium text-slate-700">
                  Date
                </span>
                <input
                  type="date"
                  required
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className={inputClass}
                />
              </label>

              <label className="space-y-1.5">
                <span className="text-sm font-medium text-slate-700">
                  Time
                </span>
                <input
                  type="time"
                  required
                  value={time}
                  onChange={(e) => setTime(e.target.value)}
                  className={inputClass}
                />
              </label>
            </div>

            <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
              <button
                type="button"
                onClick={() => {
                  setShowForm(false);
                  resetForm();
                }}
                className="rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="rounded-xl bg-[#116B70] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#0d5559]"
              >
                Create appointment
              </button>
            </div>
          </form>
        )}

        {/* Filters */}
        <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
          <div className="mb-4 flex items-center gap-2">
            <ArrowDownWideNarrow size={18} className="text-teal-700" />
            <h2 className="text-sm font-semibold text-slate-800">
              Search and filters
            </h2>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
            <div className="relative">
              <Search
                size={17}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
              />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Patient, doctor, or ID"
                className={`${inputClass} pl-9`}
              />
            </div>

            <input
              type="date"
              value={dateFilter}
              onChange={(e) => setDateFilter(e.target.value)}
              aria-label="Filter by appointment date"
              className={inputClass}
            />

            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              aria-label="Filter by status"
              className={inputClass}
            >
              <option value="All">All statuses</option>
              <option value="Scheduled">Scheduled</option>
              <option value="Checked In">Checked In</option>
              <option value="Completed">Completed</option>
              <option value="Cancelled">Cancelled</option>
            </select>

            <select
              value={departmentFilter}
              onChange={(e) => setDepartmentFilter(e.target.value)}
              aria-label="Filter by department"
              className={inputClass}
            >
              <option value="All">All departments</option>
              <option>General Medicine</option>
              <option>Orthopedics</option>
              <option>Cardiology</option>
            </select>
          </div>

          {(search || dateFilter || statusFilter !== "All" || departmentFilter !== "All") && (
            <button
              onClick={() => {
                setSearch("");
                setDateFilter("");
                setStatusFilter("All");
                setDepartmentFilter("All");
              }}
              className="mt-3 text-sm font-semibold text-teal-700 hover:text-teal-900"
            >
              Clear all filters
            </button>
          )}
        </section>

        {/* Appointment table */}
        <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="flex flex-col justify-between gap-2 border-b border-slate-100 p-5 sm:flex-row sm:items-center">
            <div>
              <h2 className="font-bold text-slate-900">Appointments</h2>
              <p className="mt-1 text-sm text-slate-500">
                Showing {filteredAppointments.length} of {appointments.length} records
              </p>
            </div>
          </div>

          {filteredAppointments.length === 0 ? (
            <div className="px-6 py-16 text-center">
              <CalendarDays
                size={36}
                className="mx-auto text-slate-300"
              />
              <h3 className="mt-3 font-semibold text-slate-800">
                No appointments found
              </h3>
              <p className="mt-1 text-sm text-slate-500">
                Change your search or filters to see other appointments.
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[950px] text-left">
                <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
                  <tr>
                    <th className="px-5 py-3 font-semibold">Appointment</th>
                    <th className="px-5 py-3 font-semibold">Patient</th>
                    <th className="px-5 py-3 font-semibold">Doctor / Department</th>
                    <th className="px-5 py-3 font-semibold">Type</th>
                    <th className="px-5 py-3 font-semibold">Status</th>
                    <th className="px-5 py-3 font-semibold">Actions</th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-slate-100">
                  {filteredAppointments.map((appointment) => (
                    <tr
                      key={appointment.id}
                      className="transition hover:bg-slate-50/70"
                    >
                      <td className="px-5 py-4">
                        <p className="whitespace-nowrap text-sm font-semibold text-slate-800">
                          {formatDate(appointment.date)}
                        </p>
                        <p className="mt-1 text-xs text-slate-500">
                          {formatTime(appointment.time)}
                        </p>
                        <p className="mt-1 text-xs text-slate-400">
                          {appointment.id}
                        </p>
                      </td>

                      <td className="px-5 py-4">
                        <div className="flex items-start gap-2">
                          <UserRound
                            size={17}
                            className="mt-0.5 shrink-0 text-slate-400"
                          />
                          <div>
                            <p className="whitespace-nowrap text-sm font-semibold text-slate-800">
                              {appointment.patient}
                            </p>
                            <p className="mt-1 text-xs text-slate-500">
                              {appointment.patientId}
                            </p>
                          </div>
                        </div>
                      </td>

                      <td className="px-5 py-4">
                        <p className="whitespace-nowrap text-sm font-medium text-slate-800">
                          {appointment.doctor}
                        </p>
                        <p className="mt-1 text-xs text-slate-500">
                          {appointment.department}
                        </p>
                      </td>

                      <td className="px-5 py-4 text-sm text-slate-600">
                        {appointment.type}
                      </td>

                      <td className="px-5 py-4">
                        <span
                          className={`whitespace-nowrap rounded-full px-2.5 py-1.5 text-xs font-semibold ring-1 ring-inset ${statusStyles[appointment.status]}`}
                        >
                          {appointment.status}
                        </span>
                      </td>

                      <td className="px-5 py-4">
                        <div className="flex flex-wrap gap-2">
                          {appointment.status === "Scheduled" && (
                            <button
                              onClick={() =>
                                updateStatus(appointment.id, "Checked In")
                              }
                              className="whitespace-nowrap rounded-lg bg-teal-50 px-3 py-2 text-xs font-semibold text-teal-800 hover:bg-teal-100"
                            >
                              Check in
                            </button>
                          )}

                          {appointment.status === "Checked In" && (
                            <button
                              onClick={() =>
                                updateStatus(appointment.id, "Completed")
                              }
                              className="whitespace-nowrap rounded-lg bg-emerald-50 px-3 py-2 text-xs font-semibold text-emerald-800 hover:bg-emerald-100"
                            >
                              Complete (demo)
                            </button>
                          )}

                          {(appointment.status === "Scheduled" ||
                            appointment.status === "Checked In") && (
                            <button
                              onClick={() =>
                                updateStatus(appointment.id, "Cancelled")
                              }
                              className="whitespace-nowrap rounded-lg border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-600 hover:border-rose-200 hover:bg-rose-50 hover:text-rose-700"
                            >
                              Cancel
                            </button>
                          )}

                          {(appointment.status === "Completed" ||
                            appointment.status === "Cancelled") && (
                            <span className="text-xs text-slate-400">
                              No actions
                            </span>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>

        <div className="flex items-center gap-2 text-xs text-slate-400">
          <Stethoscope size={14} />
          Hospital OS · Receptionist Portal · Fictional demo records only
        </div>
      </div>
    </div>
  );
}
