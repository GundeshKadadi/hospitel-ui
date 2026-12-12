
"use client";

import Link from "next/link";
import { useState } from "react";
import { useModuleRecords } from "@/lib/use-module-records";
import { recordText } from "@/lib/module-records";
import {
  Activity,
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  BellRing,
  CalendarClock,
  CheckCircle2,
  ChevronRight,
  Clock3,
  ClipboardCheck,
  HeartPulse,
  MoreHorizontal,
  Pill,
  Plus,
  Stethoscope,
  Thermometer,
  Users,
  Wind,
} from "lucide-react";

function MetricCard({
  title,
  value,
  description,
  icon: Icon,
  iconClass,
  trend,
}: {
  title: string;
  value: string;
  description: string;
  icon: typeof Users;
  iconClass: string;
  trend?: "up" | "down";
}) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-sm font-medium text-slate-500">{title}</p>
          <p className="mt-3 text-3xl font-bold tracking-tight text-[#10243B]">
            {value}
          </p>
        </div>
        <div className={`rounded-xl p-3 ${iconClass}`}>
          <Icon size={21} />
        </div>
      </div>
      <div className="mt-4 flex items-center gap-1.5 text-xs text-slate-500">
        {trend === "up" && (
          <ArrowUpRight size={15} className="text-emerald-600" />
        )}
        {trend === "down" && (
          <ArrowDownRight size={15} className="text-amber-600" />
        )}
        <span>{description}</span>
      </div>
    </div>
  );
}

export default function NursingDashboardPage() {
  const { records, loading, error, update } = useModuleRecords<Record<string, unknown>>("nursing");
  const [showAllPatients, setShowAllPatients] = useState(false);

  const taskRecords = records.filter((record) => record.data.recordType === "task");
  const patientRecords = records.filter((record) => record.data.recordType !== "task" && record.data.recordType !== "vital" && record.data.recordType !== "activity");
  const activityRecords = records.filter((record) => record.data.recordType === "activity");
  const tasks = taskRecords.map((record) => ({
    id: record.id,
    title: recordText(record.data, "title", record.title),
    patient: recordText(record.data, "patientName", recordText(record.data, "patient", "Unassigned")),
    bed: recordText(record.data, "bed", recordText(record.data, "bedNumber", "Not assigned")),
    time: recordText(record.data, "time", recordText(record.data, "dueTime", "Not scheduled")),
    priority: recordText(record.data, "priority", "Normal"),
    done: record.status === "COMPLETED" || record.data.done === true,
  }));
  const patients = patientRecords.map((record) => {
    const name = recordText(record.data, "name", record.title);
    return {
      id: recordText(record.data, "patientId", record.id),
      name,
      bed: recordText(record.data, "bed", recordText(record.data, "bedNumber", "Not assigned")),
      condition: recordText(record.data, "diagnosis", recordText(record.data, "condition", "Not recorded")),
      status: record.status,
      color: recordText(record.data, "priority", "NORMAL").toUpperCase() === "HIGH" ? "amber" : "emerald",
      initials: name.split(/\s+/).map((part) => part[0]).join("").slice(0, 2).toUpperCase(),
    };
  });
  const activities = activityRecords.map((record) => ({
    title: recordText(record.data, "title", record.title),
    detail: recordText(record.data, "description", "Nursing record updated"),
    time: recordText(record.data, "time", new Date(record.createdAt).toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" })),
    icon: Activity,
    color: "bg-teal-50 text-teal-700",
  }));

  const completedTasks = tasks.filter((task) => task.done).length;
  const pendingTasks = tasks.filter((task) => !task.done).length;

  async function toggleTask(id: string) {
    const task = tasks.find((item) => item.id === id);
    if (!task) return;
    await update(id, { status: task.done ? "OPEN" : "COMPLETED", data: { done: !task.done } });
  }

  return (
    <div className="space-y-7">
      {/* Page heading */}
      <section className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <div className="mb-2 flex items-center gap-2 text-sm text-slate-500">
            <span>Nursing Portal</span>
            <ChevronRight size={15} />
            <span className="text-teal-700">Overview</span>
          </div>
          <h2 className="text-2xl font-bold tracking-tight text-[#10243B] sm:text-3xl">
            Good morning, Nursing Team
          </h2>
          <p className="mt-2 text-sm text-slate-500">
            Your shift overview, patient assignments, and care tasks.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-600">
            <CalendarClock size={17} className="text-teal-700" />
            <span>Day shift · 7 AM – 3 PM</span>
          </div>
          <Link
            href="/nursing-portal/handover"
            className="inline-flex items-center gap-2 rounded-xl bg-[#10243B] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#193b5b]"
          >
            Shift handover
            <ArrowRight size={16} />
          </Link>
        </div>
      </section>

      {error && <p role="alert" className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">{error}</p>}
      {loading && <p className="text-sm text-slate-500">Loading nursing records...</p>}

      {/* Metrics */}
      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <MetricCard
          title="Assigned Patients"
          value={String(patients.length)}
          description="Across your assigned beds"
          icon={Users}
          iconClass="bg-blue-50 text-blue-700"
        />
        <MetricCard
          title="Pending Tasks"
          value={String(pendingTasks).padStart(2, "0")}
          description={`${completedTasks} of ${tasks.length} tasks completed`}
          icon={ClipboardCheck}
          iconClass="bg-violet-50 text-violet-700"
        />
        <MetricCard
          title="Medication Reviews"
          value={String(tasks.filter((task) => /medication|medicine/i.test(task.title) && !task.done).length)}
          description="Open medication tasks"
          icon={Pill}
          iconClass="bg-amber-50 text-amber-700"
        />
        <MetricCard
          title="Observations Due"
          value={String(records.filter((record) => record.data.recordType === "vital" && record.status !== "COMPLETED").length)}
          description="Open observations"
          icon={HeartPulse}
          iconClass="bg-teal-50 text-teal-700"
        />
      </section>

      {/* Alerts */}
      <section className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <div className="flex items-start gap-4 rounded-2xl border border-rose-200 bg-rose-50 p-5">
          <div className="rounded-xl bg-white p-3 text-rose-600">
            <BellRing size={21} />
          </div>
          <div className="flex-1">
            <p className="font-semibold text-rose-900">Clinical alert preview</p>
            <p className="mt-1 text-sm leading-5 text-rose-800">
              Example alert requiring review by authorized clinical staff.
            </p>
            <Link
              href="/nursing-portal/vitals"
              className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-rose-900 hover:underline"
            >
              View observations <ArrowRight size={15} />
            </Link>
          </div>
        </div>

        <div className="flex items-start gap-4 rounded-2xl border border-amber-200 bg-amber-50 p-5">
          <div className="rounded-xl bg-white p-3 text-amber-700">
            <Pill size={21} />
          </div>
          <div className="flex-1">
            <p className="font-semibold text-amber-900">
              Medication task reminders
            </p>
            <p className="mt-1 text-sm leading-5 text-amber-800">
              Review scheduled medication tasks using the hospital&apos;s
              medication administration protocol.
            </p>
            <Link
              href="/nursing-portal/medications"
              className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-amber-900 hover:underline"
            >
              Open medication tasks <ArrowRight size={15} />
            </Link>
          </div>
        </div>

        <div className="flex items-start gap-4 rounded-2xl border border-teal-200 bg-teal-50 p-5">
          <div className="rounded-xl bg-white p-3 text-teal-700">
            <Stethoscope size={21} />
          </div>
          <div className="flex-1">
            <p className="font-semibold text-teal-900">Shift coordination</p>
            <p className="mt-1 text-sm leading-5 text-teal-800">
              Review handover notes and outstanding tasks with the incoming
              nursing team.
            </p>
            <Link
              href="/nursing-portal/handover"
              className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-teal-900 hover:underline"
            >
              Review handover <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </section>

      {/* Patients and tasks */}
      <section className="grid grid-cols-1 gap-6 xl:grid-cols-[1.15fr_0.85fr]">
        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="flex items-center justify-between border-b border-slate-100 px-5 py-5 sm:px-6">
            <div>
              <h3 className="font-bold text-[#10243B]">Assigned Patients</h3>
              <p className="mt-1 text-xs text-slate-500">
                Nursing records assigned to your workspace
              </p>
            </div>
            <Link
              href="/nursing-portal/patients"
              className="inline-flex items-center gap-1 text-sm font-semibold text-teal-700 hover:text-teal-900"
            >
              View all <ArrowRight size={15} />
            </Link>
          </div>

          <div className="divide-y divide-slate-100">
            {(showAllPatients ? patients : patients.slice(0, 3)).map(
              (patient) => (
                <div
                  key={patient.id}
                  className="flex items-start gap-3 px-5 py-4 sm:px-6"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-slate-100 text-sm font-bold text-slate-600">
                    {patient.initials}
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <p className="text-sm font-semibold text-slate-800">
                        {patient.name}
                      </p>
                      <span
                        className={`rounded-full px-2.5 py-1 text-[11px] font-semibold ${
                          patient.color === "amber"
                            ? "bg-amber-50 text-amber-700"
                            : "bg-emerald-50 text-emerald-700"
                        }`}
                      >
                        {patient.status}
                      </span>
                    </div>
                    <p className="mt-1 truncate text-xs text-slate-500">
                      {patient.id}
                    </p>
                    <p className="mt-2 text-xs text-slate-600">
                      {patient.condition}
                    </p>
                  </div>

                  <div className="shrink-0 rounded-lg bg-slate-50 px-3 py-2 text-center">
                    <p className="text-[10px] uppercase tracking-wide text-slate-400">
                      Bed
                    </p>
                    <p className="mt-0.5 text-sm font-bold text-[#10243B]">
                      {patient.bed}
                    </p>
                  </div>
                </div>
              )
            )}
          </div>

          <button
            type="button"
            onClick={() => setShowAllPatients((value) => !value)}
            className="flex w-full items-center justify-center gap-2 border-t border-slate-100 px-5 py-4 text-sm font-semibold text-slate-600 hover:bg-slate-50"
          >
            {showAllPatients ? "Show fewer patients" : "Show patient summary"}
            <ChevronRight
              size={16}
              className={showAllPatients ? "rotate-90" : ""}
            />
          </button>
        </div>

        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="flex items-center justify-between border-b border-slate-100 px-5 py-5 sm:px-6">
            <div>
              <h3 className="font-bold text-[#10243B]">My Nursing Tasks</h3>
              <p className="mt-1 text-xs text-slate-500">
                Update task completion status
              </p>
            </div>
            <Link
              href="/nursing-portal/tasks"
              aria-label="Open all nursing tasks"
              className="rounded-lg p-2 text-slate-500 hover:bg-slate-100"
            >
              <MoreHorizontal size={20} />
            </Link>
          </div>

          <div className="divide-y divide-slate-100">
            {tasks.map((task) => (
              <div key={task.id} className="flex items-start gap-3 px-5 py-4">
                <button
                  type="button"
                  onClick={() => toggleTask(task.id)}
                  aria-label={
                    task.done ? "Mark task incomplete" : "Complete task"
                  }
                  className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border transition ${
                    task.done
                      ? "border-teal-700 bg-teal-700 text-white"
                      : "border-slate-300 bg-white text-transparent hover:border-teal-600"
                  }`}
                >
                  <CheckCircle2 size={14} />
                </button>

                <div className="min-w-0 flex-1">
                  <p
                    className={`text-sm font-semibold ${
                      task.done
                        ? "text-slate-400 line-through"
                        : "text-slate-800"
                    }`}
                  >
                    {task.title}
                  </p>
                  <p className="mt-1 text-xs text-slate-500">
                    {task.patient} · Bed {task.bed}
                  </p>
                  <div className="mt-2 flex flex-wrap items-center gap-3">
                    <span className="inline-flex items-center gap-1 text-xs text-slate-500">
                      <Clock3 size={13} /> {task.time}
                    </span>
                    <span
                      className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${
                        task.priority === "High"
                          ? "bg-rose-50 text-rose-700"
                          : "bg-slate-100 text-slate-600"
                      }`}
                    >
                      {task.priority} priority
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="border-t border-slate-100 p-4">
            <div className="mb-3 flex items-center justify-between text-xs">
              <span className="text-slate-500">Task completion</span>
              <span className="font-semibold text-slate-700">
                {completedTasks}/{tasks.length}
              </span>
            </div>
            <div className="h-2 overflow-hidden rounded-full bg-slate-100">
              <div
                className="h-full rounded-full bg-teal-600 transition-all"
                style={{ width: `${tasks.length ? (completedTasks / tasks.length) * 100 : 0}%` }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Activity and quick links */}
      <section className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-bold text-[#10243B]">Recent Shift Activity</h3>
              <p className="mt-1 text-xs text-slate-500">
                Recent nursing record updates
              </p>
            </div>
            <Activity size={20} className="text-teal-700" />
          </div>

          <div className="mt-5 space-y-5">
            {activities.map((item) => {
              const Icon = item.icon;

              return (
                <div key={item.title} className="flex items-start gap-3">
                  <div className={`rounded-xl p-3 ${item.color}`}>
                    <Icon size={18} />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-semibold text-slate-800">
                      {item.title}
                    </p>
                    <p className="mt-1 text-xs text-slate-500">
                      {item.detail}
                    </p>
                  </div>
                  <span className="shrink-0 text-xs text-slate-400">
                    {item.time}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
          <div>
            <h3 className="font-bold text-[#10243B]">Quick Actions</h3>
            <p className="mt-1 text-xs text-slate-500">
              Open a nursing workspace
            </p>
          </div>

          <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
            <Link
              href="/nursing-portal/vitals"
              className="group flex items-center gap-3 rounded-xl border border-slate-200 p-4 transition hover:border-teal-300 hover:bg-teal-50"
            >
              <div className="rounded-xl bg-rose-50 p-3 text-rose-700">
                <Thermometer size={20} />
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-sm font-semibold text-slate-800">
                  Record Vitals
                </p>
                <p className="mt-1 text-xs text-slate-500">
                  Observations UI
                </p>
              </div>
              <ArrowRight
                size={16}
                className="text-slate-400 group-hover:text-teal-700"
              />
            </Link>

            <Link
              href="/nursing-portal/medications"
              className="group flex items-center gap-3 rounded-xl border border-slate-200 p-4 transition hover:border-teal-300 hover:bg-teal-50"
            >
              <div className="rounded-xl bg-violet-50 p-3 text-violet-700">
                <Pill size={20} />
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-sm font-semibold text-slate-800">
                  Medications
                </p>
                <p className="mt-1 text-xs text-slate-500">
                  Review demo tasks
                </p>
              </div>
              <ArrowRight
                size={16}
                className="text-slate-400 group-hover:text-teal-700"
              />
            </Link>

            <Link
              href="/nursing-portal/tasks"
              className="group flex items-center gap-3 rounded-xl border border-slate-200 p-4 transition hover:border-teal-300 hover:bg-teal-50"
            >
              <div className="rounded-xl bg-blue-50 p-3 text-blue-700">
                <ClipboardCheck size={20} />
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-sm font-semibold text-slate-800">
                  Nursing Tasks
                </p>
                <p className="mt-1 text-xs text-slate-500">
                  Shift checklist
                </p>
              </div>
              <ArrowRight
                size={16}
                className="text-slate-400 group-hover:text-teal-700"
              />
            </Link>

            <Link
              href="/nursing-portal/handover"
              className="group flex items-center gap-3 rounded-xl border border-slate-200 p-4 transition hover:border-teal-300 hover:bg-teal-50"
            >
              <div className="rounded-xl bg-amber-50 p-3 text-amber-700">
                <Wind size={20} />
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-sm font-semibold text-slate-800">
                  Shift Handover
                </p>
                <p className="mt-1 text-xs text-slate-500">
                  Handover workspace
                </p>
              </div>
              <ArrowRight
                size={16}
                className="text-slate-400 group-hover:text-teal-700"
              />
            </Link>
          </div>

          <div className="mt-4 flex items-start gap-3 rounded-xl bg-slate-50 p-4">
            <Plus size={17} className="mt-0.5 text-slate-500" />
            <p className="text-xs leading-5 text-slate-500">
              These actions navigate to the corresponding UI screens. Clinical
              workflows require verified patient data and authorized backend
              services before real-world use.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
