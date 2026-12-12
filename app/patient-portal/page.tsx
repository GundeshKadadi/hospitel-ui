
"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import {
  Activity,
  ArrowRight,
  CalendarDays,
  CheckCircle2,
  Clock3,
  FileText,
  HeartPulse,
  MapPin,
  Pill,
  Plus,
  ShieldCheck,
  Stethoscope,
} from "lucide-react";
import { apiRequest } from "@/lib/api";

type PatientPortalData = {
  patient: { firstName: string; lastName: string };
  appointments: Array<{
    id: string;
    scheduledAt: string;
    status: string;
    doctor: { firstName: string; lastName: string; specialization: string; department: string };
  }>;
};

type PatientRecord = {
  id: string;
  title: string;
  module: string;
  createdAt: string;
};

const quickActions = [
  {
    title: "Find a Doctor",
    description: "Explore specialists and availability",
    href: "/patient-portal/doctors",
    icon: Stethoscope,
    color: "bg-teal-50 text-teal-700",
  },
  {
    title: "Book Appointment",
    description: "Schedule your next consultation",
    href: "/patient-portal/appointments/new",
    icon: CalendarDays,
    color: "bg-blue-50 text-blue-700",
  },
  {
    title: "Medical Records",
    description: "View your health history",
    href: "/patient-portal/records",
    icon: FileText,
    color: "bg-violet-50 text-violet-700",
  },
  {
    title: "Prescriptions",
    description: "Review your medications",
    href: "/patient-portal/prescriptions",
    icon: Pill,
    color: "bg-amber-50 text-amber-700",
  },
];

export default function PatientPortalPage() {
  const [portal, setPortal] = useState<PatientPortalData | null>(null);
  const [records, setRecords] = useState<PatientRecord[]>([]);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    void Promise.all([
      apiRequest<{ data: PatientPortalData }>("/portal/patient/overview"),
      apiRequest<{ data: PatientRecord[] }>("/portal/patient/records"),
    ])
      .then(([overview, recordResponse]) => {
        if (!active) return;
        setPortal(overview.data);
        setRecords(recordResponse.data);
      })
      .catch((reason: unknown) => {
        if (active) setError(reason instanceof Error ? reason.message : "Unable to load your health overview.");
      });
    return () => {
      active = false;
    };
  }, []);

  const upcomingAppointments = (portal?.appointments ?? []).slice(0, 3).map((appointment) => {
    const doctor = `Dr. ${appointment.doctor.firstName} ${appointment.doctor.lastName}`;
    const initials = appointment.doctor.firstName[0] + appointment.doctor.lastName[0];
    const scheduledAt = new Date(appointment.scheduledAt);
    return {
      id: appointment.id,
      doctor,
      specialty: appointment.doctor.specialization || appointment.doctor.department,
      date: scheduledAt.toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" }),
      time: scheduledAt.toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" }),
      status: appointment.status,
      initials,
      color: "bg-teal-100 text-teal-700",
    };
  });
  const healthRecords = records.slice(0, 4).map((record) => ({
    title: record.title,
    category: record.module.charAt(0).toUpperCase() + record.module.slice(1),
    date: new Date(record.createdAt).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" }),
    icon: record.module === "pharmacy" ? Pill : record.module === "laboratory" ? Activity : FileText,
  }));

  return (
    <div className="mx-auto max-w-7xl space-y-8">
      {/* Welcome section */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-[#10243B] via-[#153D54] to-[#116B70] p-6 text-white shadow-sm sm:p-9">
        <div className="relative z-10 max-w-2xl">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-medium text-teal-50">
            <HeartPulse size={15} />
            Your personal health dashboard
          </div>

          <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
            Welcome back{portal ? `, ${portal.patient.firstName}` : ""}!
          </h2>

          <p className="mt-3 max-w-xl text-sm leading-6 text-slate-200 sm:text-base">
            Stay on top of your healthcare journey. Manage appointments,
            connect with doctors, and keep your health information organized.
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href="/patient-portal/appointments/new"
              className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-semibold text-[#10243B] transition hover:bg-teal-50"
            >
              <Plus size={18} />
              Book an Appointment
            </Link>

            <Link
              href="/patient-portal/doctors"
              className="inline-flex items-center gap-2 rounded-xl border border-white/30 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
            >
              Find a Doctor
              <ArrowRight size={17} />
            </Link>
          </div>
        </div>

        <div className="pointer-events-none absolute -right-10 -top-16 hidden h-72 w-72 rounded-full border-[35px] border-white/5 lg:block" />
        <div className="pointer-events-none absolute -bottom-28 right-32 hidden h-64 w-64 rounded-full border-[35px] border-white/5 lg:block" />
        <HeartPulse
          size={150}
          className="pointer-events-none absolute bottom-5 right-12 hidden text-white/10 lg:block"
        />
      </section>

      {error && <p role="alert" className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">{error}</p>}

      {/* Patient summary */}
      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <div className="flex items-center justify-between">
            <div className="rounded-xl bg-teal-50 p-3 text-teal-700">
              <CalendarDays size={21} />
            </div>
            <span className="text-xs font-medium text-slate-400">
              Upcoming
            </span>
          </div>
          <p className="mt-5 text-2xl font-bold text-[#10243B]">{upcomingAppointments.length}</p>
          <p className="mt-1 text-sm text-slate-500">
            Scheduled appointments
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <div className="flex items-center justify-between">
            <div className="rounded-xl bg-blue-50 p-3 text-blue-700">
              <FileText size={21} />
            </div>
            <span className="text-xs font-medium text-slate-400">
              Available
            </span>
          </div>
          <p className="mt-5 text-2xl font-bold text-[#10243B]">{records.length}</p>
          <p className="mt-1 text-sm text-slate-500">Medical records</p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <div className="flex items-center justify-between">
            <div className="rounded-xl bg-violet-50 p-3 text-violet-700">
              <Pill size={21} />
            </div>
            <span className="text-xs font-medium text-slate-400">
              Current
            </span>
          </div>
          <p className="mt-5 text-2xl font-bold text-[#10243B]">{records.filter((record) => record.module === "pharmacy").length}</p>
          <p className="mt-1 text-sm text-slate-500">
            Active prescriptions
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <div className="flex items-center justify-between">
            <div className="rounded-xl bg-amber-50 p-3 text-amber-700">
              <ShieldCheck size={21} />
            </div>
            <span className="text-xs font-medium text-slate-400">
              Profile
            </span>
          </div>
          <p className="mt-5 text-2xl font-bold text-[#10243B]">{portal ? "Active" : "—"}</p>
          <p className="mt-1 text-sm text-slate-500">Patient information</p>
        </div>
      </section>

      {/* Quick actions */}
      <section>
        <div className="mb-4">
          <h2 className="text-lg font-bold text-[#10243B]">Quick Actions</h2>
          <p className="mt-1 text-sm text-slate-500">
            Everything you need for your next healthcare visit.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {quickActions.map(({ title, description, href, icon: Icon, color }) => (
            <Link
              key={title}
              href={href}
              className="group rounded-2xl border border-slate-200 bg-white p-5 transition hover:-translate-y-0.5 hover:border-teal-200 hover:shadow-md"
            >
              <div className="flex items-start justify-between">
                <div className={`rounded-xl p-3 ${color}`}>
                  <Icon size={22} />
                </div>
                <ArrowRight
                  size={18}
                  className="text-slate-300 transition group-hover:translate-x-1 group-hover:text-teal-700"
                />
              </div>
              <h3 className="mt-4 font-semibold text-[#10243B]">{title}</h3>
              <p className="mt-1 text-sm leading-5 text-slate-500">
                {description}
              </p>
            </Link>
          ))}
        </div>
      </section>

      {/* Appointments and health records */}
      <section className="grid grid-cols-1 gap-6 xl:grid-cols-5">
        <div className="rounded-2xl border border-slate-200 bg-white xl:col-span-3">
          <div className="flex items-center justify-between border-b border-slate-100 p-5 sm:p-6">
            <div>
              <h2 className="font-bold text-[#10243B]">
                Upcoming Appointments
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                Your scheduled consultations
              </p>
            </div>

            <Link
              href="/patient-portal/appointments/new"
              className="inline-flex items-center gap-1 text-sm font-semibold text-[#116B70] hover:underline"
            >
              Book
              <ArrowRight size={16} />
            </Link>
          </div>

          <div className="divide-y divide-slate-100">
            {upcomingAppointments.length ? upcomingAppointments.map((appointment) => (
              <div key={appointment.id} className="p-5 sm:p-6">
                <div className="flex items-start gap-4">
                  <div
                    className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl text-sm font-bold ${appointment.color}`}
                  >
                    {appointment.initials}
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="font-semibold text-[#10243B]">
                        {appointment.doctor}
                      </h3>
                      <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-medium text-emerald-700">
                        <CheckCircle2 size={13} />
                        {appointment.status}
                      </span>
                    </div>

                    <p className="mt-1 text-sm text-slate-500">
                      {appointment.specialty}
                    </p>

                    <div className="mt-3 flex flex-wrap gap-x-4 gap-y-2 text-xs text-slate-500">
                      <span className="inline-flex items-center gap-1.5">
                        <CalendarDays size={14} />
                        {appointment.date}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <Clock3 size={14} />
                        {appointment.time}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            )) : <p className="p-6 text-sm text-slate-500">No upcoming appointments.</p>}
          </div>

          <div className="border-t border-slate-100 p-5">
            <Link
              href="/patient-portal/appointments/new"
              className="flex items-center justify-center gap-2 rounded-xl border border-dashed border-slate-300 px-4 py-3 text-sm font-medium text-slate-600 transition hover:border-teal-400 hover:bg-teal-50 hover:text-teal-800"
            >
              <Plus size={17} />
              Schedule another appointment
            </Link>
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white xl:col-span-2">
          <div className="flex items-center justify-between border-b border-slate-100 p-5 sm:p-6">
            <div>
              <h2 className="font-bold text-[#10243B]">Recent Health Records</h2>
              <p className="mt-1 text-sm text-slate-500">
                Your latest health documents
              </p>
            </div>
            <FileText size={20} className="text-slate-400" />
          </div>

          <div className="divide-y divide-slate-100">
            {healthRecords.length ? healthRecords.map(({ title, category, date, icon: Icon }) => (
              <div key={title} className="flex items-start gap-3 p-5">
                <div className="rounded-xl bg-slate-100 p-2.5 text-slate-600">
                  <Icon size={19} />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-semibold text-[#10243B]">
                    {title}
                  </p>
                  <p className="mt-1 text-xs text-slate-500">{category}</p>
                  <p className="mt-2 text-xs text-slate-400">{date}</p>
                </div>
              </div>
            )) : <p className="p-6 text-sm text-slate-500">No health records are available yet.</p>}
          </div>

          <div className="border-t border-slate-100 p-5">
            <Link
              href="/patient-portal/records"
              className="flex items-center justify-center gap-2 text-sm font-semibold text-[#116B70] hover:underline"
            >
              View all records
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* Patient support */}
      <section className="flex flex-col gap-4 rounded-2xl border border-teal-100 bg-teal-50/70 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
        <div className="flex items-start gap-3">
          <div className="rounded-xl bg-white p-3 text-[#116B70]">
            <MapPin size={21} />
          </div>
          <div>
            <h2 className="font-semibold text-[#10243B]">
              Need help with your visit?
            </h2>
            <p className="mt-1 text-sm leading-5 text-slate-600">
              Contact the hospital reception for assistance with appointments
              and visits.
            </p>
          </div>
        </div>

        <Link
          href="/patient-portal/doctors"
          className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-[#116B70] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#0D5559]"
        >
          Explore Doctors
          <ArrowRight size={17} />
        </Link>
      </section>

      <p className="text-center text-xs text-slate-400">
        Demo dashboard · Sample patient data for development only
      </p>
    </div>
  );
}
