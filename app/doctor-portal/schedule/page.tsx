
"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  CalendarDays,
  CheckCircle2,
  Clock3,
  Plus,
  UserRound,
} from "lucide-react";

type Appointment = {
  id: number;
  patient: string;
  patientId: string;
  time: string;
  duration: string;
  reason: string;
  status: "Completed" | "In Consultation" | "Waiting" | "Cancelled";
  date: string;
};

const appointments: Appointment[] = [
  {
    id: 1,
    patient: "Anita Sharma",
    patientId: "HOSP-2026-000125",
    time: "09:00 AM",
    duration: "20 min",
    reason: "General check-up",
    status: "Completed",
    date: "2026-10-11",
  },
  {
    id: 2,
    patient: "Rajesh Kumar",
    patientId: "HOSP-2026-000124",
    time: "09:30 AM",
    duration: "20 min",
    reason: "Blood pressure follow-up",
    status: "In Consultation",
    date: "2026-10-11",
  },
  {
    id: 3,
    patient: "Meera Reddy",
    patientId: "HOSP-2026-000127",
    time: "10:00 AM",
    duration: "20 min",
    reason: "Headache and fatigue",
    status: "Waiting",
    date: "2026-10-11",
  },
  {
    id: 4,
    patient: "Mohammed Ali",
    patientId: "HOSP-2026-000126",
    time: "10:30 AM",
    duration: "20 min",
    reason: "Diabetes follow-up",
    status: "Waiting",
    date: "2026-10-11",
  },
  {
    id: 5,
    patient: "Kavya Nair",
    patientId: "HOSP-2026-000128",
    time: "11:00 AM",
    duration: "20 min",
    reason: "Fever and weakness",
    status: "Waiting",
    date: "2026-10-11",
  },
  {
    id: 6,
    patient: "Arjun Rao",
    patientId: "HOSP-2026-000129",
    time: "11:30 AM",
    duration: "20 min",
    reason: "Routine follow-up",
    status: "Cancelled",
    date: "2026-10-11",
  },
];

const weekDays = [
  { label: "Mon", date: 12 },
  { label: "Tue", date: 13 },
  { label: "Wed", date: 14 },
  { label: "Thu", date: 15 },
  { label: "Fri", date: 16 },
  { label: "Sat", date: 17 },
  { label: "Sun", date: 18 },
];

const statusStyles: Record<Appointment["status"], string> = {
  Completed: "bg-emerald-50 text-emerald-700",
  "In Consultation": "bg-blue-50 text-blue-700",
  Waiting: "bg-amber-50 text-amber-700",
  Cancelled: "bg-rose-50 text-rose-700",
};

export default function DoctorSchedulePage() {
  const [selectedDate, setSelectedDate] = useState(11);
  const [selectedFilter, setSelectedFilter] = useState("All");
  const [weekOffset, setWeekOffset] = useState(0);

  const filteredAppointments = useMemo(() => {
    return appointments.filter((appointment) => {
      const matchesStatus =
        selectedFilter === "All" || appointment.status === selectedFilter;

      return matchesStatus;
    });
  }, [selectedFilter]);

  const dayName = selectedDate === 11 ? "Sunday" : "Selected day";

  return (
    <div className="space-y-6">
      <section className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <div className="flex items-center gap-2 text-sm text-slate-500">
            <CalendarDays size={16} />
            Doctor workspace / Schedule
          </div>
          <h2 className="mt-2 text-2xl font-bold text-[#10243B]">
            My Schedule
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Manage your OPD hours and review scheduled appointments.
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => setSelectedDate(11)}
            className="rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50"
          >
            Today
          </button>
          <button
            type="button"
            onClick={() =>
              alert("Demo only: appointment creation will be added later.")
            }
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#116B70] px-4 py-2.5 text-sm font-semibold text-white hover:bg-teal-800"
          >
            <Plus size={17} />
            New Appointment
          </button>
        </div>
      </section>

      <section className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <div className="flex items-center justify-between">
            <p className="text-sm text-slate-500">Scheduled</p>
            <CalendarDays className="text-blue-600" size={20} />
          </div>
          <p className="mt-3 text-3xl font-bold text-[#10243B]">18</p>
          <p className="mt-1 text-xs text-slate-500">Appointments today</p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <div className="flex items-center justify-between">
            <p className="text-sm text-slate-500">Completed</p>
            <CheckCircle2 className="text-emerald-600" size={20} />
          </div>
          <p className="mt-3 text-3xl font-bold text-[#10243B]">12</p>
          <p className="mt-1 text-xs text-slate-500">Consultations completed</p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <div className="flex items-center justify-between">
            <p className="text-sm text-slate-500">Available hours</p>
            <Clock3 className="text-teal-700" size={20} />
          </div>
          <p className="mt-3 text-3xl font-bold text-[#10243B]">6 hrs</p>
          <p className="mt-1 text-xs text-slate-500">OPD: 09:00 AM – 03:00 PM</p>
        </div>
      </section>

      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h3 className="font-bold text-[#10243B]">Weekly Calendar</h3>
            <p className="mt-1 text-sm text-slate-500">
              October {weekOffset === 0 ? "12–18" : "19–25"}, 2026
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              aria-label="Previous week"
              onClick={() => setWeekOffset((value) => Math.max(-1, value - 1))}
              className="rounded-lg border border-slate-200 p-2 hover:bg-slate-50"
            >
              <ArrowLeft size={18} />
            </button>
            <button
              type="button"
              aria-label="Next week"
              onClick={() => setWeekOffset((value) => Math.min(1, value + 1))}
              className="rounded-lg border border-slate-200 p-2 hover:bg-slate-50"
            >
              <ArrowRight size={18} />
            </button>
          </div>
        </div>

        <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-7">
          {weekDays.map((day) => {
            const date = day.date + weekOffset * 7;
            const isSelected = selectedDate === date;

            return (
              <button
                key={day.label}
                type="button"
                onClick={() => setSelectedDate(date)}
                className={`rounded-xl border p-4 text-left transition ${
                  isSelected
                    ? "border-[#116B70] bg-teal-50 ring-1 ring-[#116B70]"
                    : "border-slate-200 hover:border-teal-300 hover:bg-slate-50"
                }`}
              >
                <p className="text-xs font-medium text-slate-500">{day.label}</p>
                <p
                  className={`mt-2 text-xl font-bold ${
                    isSelected ? "text-teal-800" : "text-[#10243B]"
                  }`}
                >
                  {date}
                </p>
                <p className="mt-2 text-xs text-slate-500">
                  {day.label === "Sun" ? "6 appointments" : "3 appointments"}
                </p>
              </button>
            );
          })}
        </div>
      </section>

      <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="flex flex-col justify-between gap-4 border-b border-slate-100 p-5 sm:flex-row sm:items-center">
          <div>
            <h3 className="font-bold text-[#10243B]">
              {dayName}, October {selectedDate}, 2026
            </h3>
            <p className="mt-1 text-sm text-slate-500">
              Appointment list · Demo schedule
            </p>
          </div>

          <select
            value={selectedFilter}
            onChange={(event) => setSelectedFilter(event.target.value)}
            className="rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-teal-600"
          >
            <option value="All">All statuses</option>
            <option value="Waiting">Waiting</option>
            <option value="In Consultation">In Consultation</option>
            <option value="Completed">Completed</option>
            <option value="Cancelled">Cancelled</option>
          </select>
        </div>

        <div className="divide-y divide-slate-100">
          {filteredAppointments.length === 0 ? (
            <div className="p-10 text-center text-sm text-slate-500">
              No appointments match this status.
            </div>
          ) : (
            filteredAppointments.map((appointment) => (
              <div
                key={appointment.id}
                className="flex flex-col gap-4 p-5 transition hover:bg-slate-50 sm:flex-row sm:items-center"
              >
                <div className="flex items-center gap-3 sm:w-48">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-teal-50 text-teal-800">
                    <UserRound size={20} />
                  </div>
                  <div className="min-w-0">
                    <p className="font-semibold text-slate-800">
                      {appointment.patient}
                    </p>
                    <p className="truncate text-xs text-slate-500">
                      {appointment.patientId}
                    </p>
                  </div>
                </div>

                <div className="flex flex-1 flex-wrap gap-x-6 gap-y-2 text-sm text-slate-600">
                  <span className="inline-flex items-center gap-2">
                    <Clock3 size={15} />
                    {appointment.time}
                  </span>
                  <span>{appointment.duration}</span>
                  <span>{appointment.reason}</span>
                </div>

                <div className="flex items-center justify-between gap-3 sm:justify-end">
                  <span
                    className={`rounded-full px-3 py-1.5 text-xs font-medium ${statusStyles[appointment.status]}`}
                  >
                    {appointment.status}
                  </span>

                  <Link
                    href="/doctor-portal/queue"
                    className="text-sm font-semibold text-teal-700 hover:text-teal-900"
                  >
                    View
                  </Link>
                </div>
              </div>
            ))
          )}
        </div>
      </section>

      <p className="text-xs leading-5 text-slate-500">
        This page uses illustrative appointment data. Calendar navigation,
        filters, and date selection are local UI interactions; they do not
        change real appointment records or doctor availability.
      </p>
    </div>
  );
}
