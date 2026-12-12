"use client";

import Link from "next/link";
import {
  Activity,
  ArrowRight,
  CalendarDays,
  CheckCircle2,
  Clock3,
  Plus,
  Stethoscope,
  Users,
} from "lucide-react";

import AppShell from "@/components/layout/app-shell";
import OPDStatCard from "@/components/opd/opd-stat-card";
import OPDQueue, {
  type OPDPatient,
} from "@/components/opd/opd-queue";
import { Button } from "@/components/ui/button";
import { recordNumber, recordText } from "@/lib/module-records";
import { useModuleRecords } from "@/lib/use-module-records";

type OPDData = Record<string, unknown>;

const departmentColors = [
  ["bg-blue-500", "bg-blue-50 text-blue-700"],
  ["bg-violet-500", "bg-violet-50 text-violet-700"],
  ["bg-rose-500", "bg-rose-50 text-rose-700"],
];

export default function OPDPage() {
  const { records } = useModuleRecords<OPDData>("opd");
  const opdPatients: OPDPatient[] = records.map((record, index) => {
    const data = record.data;
    const status = recordText(data, "status", record.status).toUpperCase();
    return {
      id: record.id,
      token: recordText(data, "token", String(index + 1).padStart(2, "0")),
      patientId: recordText(data, "patientId", "Not linked"),
      patientName: recordText(data, "patientName", record.title),
      age: recordNumber(data, "age"),
      gender: recordText(data, "gender", "Not specified"),
      doctor: recordText(data, "doctor", "Not assigned"),
      department: recordText(data, "department", "Unassigned"),
      appointmentTime: recordText(data, "appointmentTime", recordText(data, "scheduledAt", "Not scheduled")),
      status: ["WAITING", "IN_CONSULTATION", "COMPLETED"].includes(status)
        ? status as OPDPatient["status"]
        : "WAITING",
    };
  });
  const departmentGroups = new Map<string, { doctor: string; patients: number }>();
  for (const patient of opdPatients) {
    const current = departmentGroups.get(patient.department) ?? { doctor: patient.doctor, patients: 0 };
    current.patients++;
    departmentGroups.set(patient.department, current);
  }
  const departments = [...departmentGroups].map(([name, value], index) => ({
    name,
    ...value,
    color: departmentColors[index % departmentColors.length][0],
    light: departmentColors[index % departmentColors.length][1],
  }));

  return (
    <AppShell>
      <div className="space-y-6">
        {/* Page heading */}
        <section className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-[#10243B] via-[#163653] to-[#116B70] p-5 text-white shadow-sm sm:p-7">
          <div className="pointer-events-none absolute -right-10 -top-20 h-64 w-64 rounded-full border border-white/10" />
          <div className="pointer-events-none absolute -right-2 -top-12 h-48 w-48 rounded-full border border-white/10" />

          <div className="relative flex flex-col justify-between gap-5 lg:flex-row lg:items-center">
            <div>
              <div className="mb-3 flex items-center gap-2">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/10">
                  <Stethoscope size={17} />
                </span>
                <span className="text-xs font-semibold uppercase tracking-[0.16em] text-teal-100">
                  Patient care
                </span>
              </div>

              <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
                Outpatient Department
              </h1>

              <p className="mt-2 max-w-xl text-sm leading-6 text-slate-200">
                Manage appointments, monitor patient queues, and coordinate
                doctor consultations from one workspace.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <div className="flex h-10 items-center gap-2 rounded-xl border border-white/15 bg-white/10 px-3 text-sm">
                <CalendarDays size={16} className="text-teal-200" />
                <span>Today&apos;s overview</span>
              </div>

              <Link href="/appointments/new">
                <Button className="h-10 gap-2 rounded-xl bg-white px-4 font-semibold text-[#10243B] shadow-sm hover:bg-teal-50">
                  <Plus size={17} />
                  New Appointment
                </Button>
              </Link>
            </div>
          </div>
        </section>

        {/* Live overview */}
        <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <OPDStatCard
            title="Today's Appointments"
            value="82"
            description="Scheduled today"
            icon={CalendarDays}
          />

          <OPDStatCard
            title="Waiting"
            value="18"
            description="Patients waiting"
            icon={Clock3}
          />

          <OPDStatCard
            title="In Consultation"
            value="7"
            description="Currently with doctors"
            icon={Users}
          />

          <OPDStatCard
            title="Completed"
            value="57"
            description="Consultations completed"
            icon={CheckCircle2}
          />
        </section>

        {/* Queue and department overview */}
        <section className="grid items-start gap-6 xl:grid-cols-[minmax(0,1fr)_300px]">
          <div className="min-w-0">
            <OPDQueue patients={opdPatients} />
          </div>

          <aside className="space-y-5">
            {/* Queue summary */}
            <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-sm font-bold text-slate-900">
                    Queue overview
                  </h2>
                  <p className="mt-1 text-xs text-slate-500">
                    Today&apos;s patient flow
                  </p>
                </div>

                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-teal-50 text-teal-700">
                  <Activity size={18} />
                </span>
              </div>

              <div className="mt-5">
                <div className="flex items-end justify-between">
                  <p className="text-3xl font-bold tracking-tight text-[#10243B]">
                    82
                  </p>
                  <p className="text-xs text-slate-500">Appointments</p>
                </div>

                <div className="mt-3 flex h-2 overflow-hidden rounded-full bg-slate-100">
                  <div className="h-full bg-teal-500" style={{ width: "69.5%" }} />
                  <div className="h-full bg-blue-500" style={{ width: "8.5%" }} />
                  <div className="h-full bg-amber-400" style={{ width: "22%" }} />
                </div>

                <div className="mt-4 space-y-3">
                  <QueueLegend
                    label="Completed"
                    value="57"
                    color="bg-teal-500"
                  />
                  <QueueLegend
                    label="In consultation"
                    value="7"
                    color="bg-blue-500"
                  />
                  <QueueLegend
                    label="Remaining"
                    value="18"
                    color="bg-amber-400"
                  />
                </div>
              </div>
            </div>

            {/* Departments */}
            <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <h2 className="text-sm font-bold text-slate-900">
                    Departments
                  </h2>
                  <p className="mt-1 text-xs text-slate-500">
                    Selected OPD units
                  </p>
                </div>

                <Users size={18} className="text-slate-400" />
              </div>

              <div className="mt-4 space-y-4">
                {departments.map((department) => (
                  <div key={department.name} className="space-y-2">
                    <div className="flex items-start gap-3">
                      <span
                        className={`mt-1 h-2.5 w-2.5 shrink-0 rounded-full ${department.color}`}
                      />

                      <div className="min-w-0 flex-1">
                        <p className="text-xs font-semibold text-slate-800">
                          {department.name}
                        </p>
                        <p className="mt-1 truncate text-[11px] text-slate-500">
                          {department.doctor}
                        </p>
                      </div>

                      <span
                        className={`shrink-0 rounded-lg px-2 py-1 text-xs font-bold ${department.light}`}
                      >
                        {department.patients}
                      </span>
                    </div>
                  </div>
                ))}
              </div>

              <Link
                href="/departments"
                className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4 text-xs font-semibold text-teal-700 transition hover:text-teal-800"
              >
                View departments
                <ArrowRight size={15} />
              </Link>
            </div>

            {/* Helpful reminder */}
            <div className="rounded-2xl border border-amber-200/80 bg-amber-50/70 p-4">
              <div className="flex gap-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white text-amber-600 shadow-sm">
                  <Clock3 size={18} />
                </span>

                <div>
                  <h3 className="text-xs font-bold text-amber-900">
                    Queue reminder
                  </h3>
                  <p className="mt-1 text-xs leading-5 text-amber-800/80">
                    Review waiting patients regularly to keep consultations
                    moving smoothly.
                  </p>
                </div>
              </div>
            </div>
          </aside>
        </section>
      </div>
    </AppShell>
  );
}

function QueueLegend({
  label,
  value,
  color,
}: {
  label: string;
  value: string;
  color: string;
}) {
  return (
    <div className="flex items-center justify-between gap-3">
      <div className="flex items-center gap-2">
        <span className={`h-2 w-2 rounded-full ${color}`} />
        <span className="text-xs text-slate-600">{label}</span>
      </div>
      <span className="text-xs font-semibold tabular-nums text-slate-800">
        {value}
      </span>
    </div>
  );
}
