
"use client";

import { useMemo, useState } from "react";
import {
  Search,
  UserCheck,
  Clock3,
  CheckCircle2,
  CalendarDays,
  ClipboardCheck,
  ArrowRight,
  Stethoscope,
  Phone,
} from "lucide-react";

type CheckInStatus = "Waiting" | "Checked In" | "With Doctor";

type Patient = {
  id: string;
  name: string;
  uhid: string;
  phone: string;
  doctor: string;
  department: string;
  appointmentTime: string;
  status: CheckInStatus;
};

const initialPatients: Patient[] = [
  {
    id: "1",
    name: "Anita Sharma",
    uhid: "HOSP-2026-000125",
    phone: "98765 43210",
    doctor: "Dr. Priya Rao",
    department: "General Medicine",
    appointmentTime: "09:30 AM",
    status: "Waiting",
  },
  {
    id: "2",
    name: "Rajesh Kumar",
    uhid: "HOSP-2026-000124",
    phone: "98765 12340",
    doctor: "Dr. Arjun Mehta",
    department: "Cardiology",
    appointmentTime: "09:45 AM",
    status: "Checked In",
  },
  {
    id: "3",
    name: "Mohammed Ali",
    uhid: "HOSP-2026-000126",
    phone: "98450 12345",
    doctor: "Dr. Priya Rao",
    department: "General Medicine",
    appointmentTime: "10:00 AM",
    status: "Waiting",
  },
  {
    id: "4",
    name: "Sneha Reddy",
    uhid: "HOSP-2026-000127",
    phone: "99001 23456",
    doctor: "Dr. Kavita Nair",
    department: "Dermatology",
    appointmentTime: "10:15 AM",
    status: "With Doctor",
  },
  {
    id: "5",
    name: "Vikram Singh",
    uhid: "HOSP-2026-000128",
    phone: "98111 22334",
    doctor: "Dr. Arjun Mehta",
    department: "Cardiology",
    appointmentTime: "10:30 AM",
    status: "Waiting",
  },
];

const statusStyles: Record<CheckInStatus, string> = {
  Waiting: "bg-amber-50 text-amber-700",
  "Checked In": "bg-emerald-50 text-emerald-700",
  "With Doctor": "bg-blue-50 text-blue-700",
};

export default function PatientCheckInPage() {
  const [patients, setPatients] = useState(initialPatients);
  const [search, setSearch] = useState("");
  const [department, setDepartment] = useState("All Departments");
  const [message, setMessage] = useState("");

  const departments = [
    "All Departments",
    ...Array.from(new Set(initialPatients.map((p) => p.department))),
  ];

  const filteredPatients = useMemo(() => {
    const query = search.trim().toLowerCase();

    return patients.filter((patient) => {
      const matchesSearch =
        !query ||
        patient.name.toLowerCase().includes(query) ||
        patient.uhid.toLowerCase().includes(query) ||
        patient.phone.includes(query);

      const matchesDepartment =
        department === "All Departments" ||
        patient.department === department;

      return matchesSearch && matchesDepartment;
    });
  }, [patients, search, department]);

  const waitingCount = patients.filter(
    (patient) => patient.status === "Waiting"
  ).length;

  const checkedInCount = patients.filter(
    (patient) => patient.status === "Checked In"
  ).length;

  const consultingCount = patients.filter(
    (patient) => patient.status === "With Doctor"
  ).length;

  function handleCheckIn(patientId: string) {
    const patient = patients.find((item) => item.id === patientId);

    if (!patient || patient.status !== "Waiting") return;

    setPatients((current) =>
      current.map((item) =>
        item.id === patientId
          ? { ...item, status: "Checked In" }
          : item
      )
    );

    setMessage(`${patient.name} has been checked in successfully.`);
  }

  return (
    <div className="mx-auto space-y-6 p-4 sm:p-6 lg:p-8">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <p className="text-sm font-medium text-teal-700">
            Receptionist Portal
          </p>
          <h1 className="mt-1 text-2xl font-bold tracking-tight text-slate-900">
            Patient Check-in
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Verify appointments and update patient arrival status.
          </p>
        </div>

        <div className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-600">
          <CalendarDays size={18} className="text-teal-700" />
          <span>Today&apos;s appointments</span>
        </div>
      </div>

      {message && (
        <div
          role="status"
          className="flex items-center justify-between gap-3 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800"
        >
          <span className="flex items-center gap-2">
            <CheckCircle2 size={18} />
            {message}
          </span>
          <button
            type="button"
            onClick={() => setMessage("")}
            className="font-semibold hover:underline"
          >
            Dismiss
          </button>
        </div>
      )}

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <SummaryCard
          title="Total Appointments"
          value={String(patients.length)}
          detail="Today's demo list"
          icon={<ClipboardCheck size={20} />}
          iconClass="bg-slate-100 text-slate-700"
        />
        <SummaryCard
          title="Awaiting Check-in"
          value={String(waitingCount)}
          detail="Patients not checked in"
          icon={<Clock3 size={20} />}
          iconClass="bg-amber-50 text-amber-700"
        />
        <SummaryCard
          title="Checked In"
          value={String(checkedInCount)}
          detail="Ready for consultation"
          icon={<UserCheck size={20} />}
          iconClass="bg-emerald-50 text-emerald-700"
        />
        <SummaryCard
          title="With Doctor"
          value={String(consultingCount)}
          detail="Consultations in progress"
          icon={<Stethoscope size={20} />}
          iconClass="bg-blue-50 text-blue-700"
        />
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <div className="mb-5">
          <h2 className="text-base font-semibold text-slate-900">
            Find Patient
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Search by patient name, UHID, or phone number.
          </p>
        </div>

        <div className="grid gap-3 md:grid-cols-[1fr_240px]">
          <div className="relative">
            <Search
              size={18}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
            />
            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search patient, UHID, phone..."
              className="h-11 w-full rounded-xl border border-slate-200 bg-white pl-10 pr-4 text-sm outline-none transition focus:border-teal-600 focus:ring-2 focus:ring-teal-100"
            />
          </div>

          <select
            value={department}
            onChange={(event) => setDepartment(event.target.value)}
            className="h-11 rounded-xl border border-slate-200 bg-white px-3 text-sm text-slate-700 outline-none focus:border-teal-600 focus:ring-2 focus:ring-teal-100"
          >
            {departments.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="flex flex-col justify-between gap-2 border-b border-slate-100 px-5 py-4 sm:flex-row sm:items-center">
          <div>
            <h2 className="font-semibold text-slate-900">
              Appointment Check-in List
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              {filteredPatients.length} patient
              {filteredPatients.length === 1 ? "" : "s"} found
            </p>
          </div>
          <span className="w-fit rounded-lg bg-teal-50 px-3 py-1.5 text-xs font-semibold text-teal-800">
            UI Demo
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[900px] text-left">
            <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
              <tr>
                <th className="px-5 py-3 font-semibold">Patient</th>
                <th className="px-5 py-3 font-semibold">Appointment</th>
                <th className="px-5 py-3 font-semibold">Doctor</th>
                <th className="px-5 py-3 font-semibold">Status</th>
                <th className="px-5 py-3 text-right font-semibold">Action</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">
              {filteredPatients.map((patient) => (
                <tr
                  key={patient.id}
                  className="transition hover:bg-slate-50/70"
                >
                  <td className="px-5 py-4">
                    <p className="font-semibold text-slate-900">
                      {patient.name}
                    </p>
                    <p className="mt-1 text-xs text-slate-500">
                      {patient.uhid}
                    </p>
                    <p className="mt-1 flex items-center gap-1 text-xs text-slate-500">
                      <Phone size={12} />
                      {patient.phone}
                    </p>
                  </td>

                  <td className="px-5 py-4">
                    <p className="text-sm font-medium text-slate-800">
                      {patient.appointmentTime}
                    </p>
                    <p className="mt-1 text-xs text-slate-500">
                      {patient.department}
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

                  <td className="px-5 py-4">
                    <span
                      className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ${statusStyles[patient.status]}`}
                    >
                      {patient.status}
                    </span>
                  </td>

                  <td className="px-5 py-4 text-right">
                    {patient.status === "Waiting" ? (
                      <button
                        type="button"
                        onClick={() => handleCheckIn(patient.id)}
                        className="inline-flex items-center gap-2 rounded-lg bg-teal-700 px-3 py-2 text-xs font-semibold text-white transition hover:bg-teal-800"
                      >
                        <UserCheck size={15} />
                        Check in
                      </button>
                    ) : (
                      <span className="inline-flex items-center gap-1 text-xs font-medium text-slate-400">
                        {patient.status === "Checked In" ? (
                          <>
                            <CheckCircle2 size={15} />
                            Completed
                          </>
                        ) : (
                          <>
                            Consulting
                            <ArrowRight size={14} />
                          </>
                        )}
                      </span>
                    )}
                  </td>
                </tr>
              ))}

              {filteredPatients.length === 0 && (
                <tr>
                  <td colSpan={5} className="px-5 py-12 text-center">
                    <Search
                      size={28}
                      className="mx-auto text-slate-300"
                    />
                    <p className="mt-3 font-medium text-slate-700">
                      No patients found
                    </p>
                    <p className="mt-1 text-sm text-slate-500">
                      Try another name, UHID, phone number, or department.
                    </p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      <p className="text-xs text-slate-400">
        Demo only: check-in updates are held in local page state and reset on
        refresh. No real patient records are stored or updated.
      </p>
    </div>
  );
}

function SummaryCard({
  title,
  value,
  detail,
  icon,
  iconClass,
}: {
  title: string;
  value: string;
  detail: string;
  icon: React.ReactNode;
  iconClass: string;
}) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-sm text-slate-500">{title}</p>
          <p className="mt-2 text-2xl font-bold tracking-tight text-slate-900">
            {value}
          </p>
          <p className="mt-1 text-xs text-slate-500">{detail}</p>
        </div>
        <div className={`rounded-xl p-3 ${iconClass}`}>{icon}</div>
      </div>
    </div>
  );
}
