
"use client";

import { useMemo, useState, type FormEvent } from "react";
import Link from "next/link";
import {
  Activity,
  AlertTriangle,
  ArrowRight,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Clock3,
  ClipboardList,
  FileText,
  Filter,
  Pill,
  Search,
  ShieldCheck,
  UserRound,
  X,
} from "lucide-react";

type MedicationStatus =
  | "Scheduled"
  | "Administered"
  | "Held"
  | "Not Administered";

type MedicationTask = {
  id: number;
  patient: string;
  patientId: string;
  bed: string;
  medication: string;
  dose: string;
  route: string;
  scheduledTime: string;
  prescriber: string;
  status: MedicationStatus;
  notes: string;
};

const initialTasks: MedicationTask[] = [
  {
    id: 1,
    patient: "Rajesh Kumar",
    patientId: "HOSP-2026-000124",
    bed: "C-201",
    medication: "Demo Medication A",
    dose: "As prescribed",
    route: "Oral",
    scheduledTime: "09:00 AM",
    prescriber: "Dr. Priya Rao",
    status: "Scheduled",
    notes: "",
  },
  {
    id: 2,
    patient: "Anita Sharma",
    patientId: "HOSP-2026-000125",
    bed: "G-302",
    medication: "Demo Medication B",
    dose: "As prescribed",
    route: "Oral",
    scheduledTime: "09:30 AM",
    prescriber: "Dr. Amit Mehta",
    status: "Administered",
    notes: "Illustrative entry.",
  },
  {
    id: 3,
    patient: "Mohammed Ali",
    patientId: "HOSP-2026-000126",
    bed: "G-304",
    medication: "Demo Medication C",
    dose: "As prescribed",
    route: "Topical",
    scheduledTime: "10:00 AM",
    prescriber: "Dr. Priya Rao",
    status: "Scheduled",
    notes: "",
  },
  {
    id: 4,
    patient: "Lakshmi Devi",
    patientId: "HOSP-2026-000127",
    bed: "C-204",
    medication: "Demo Medication D",
    dose: "As prescribed",
    route: "Oral",
    scheduledTime: "10:15 AM",
    prescriber: "Dr. Sandeep Rao",
    status: "Held",
    notes: "Illustrative hold; verify the authorized order.",
  },
  {
    id: 5,
    patient: "Arjun Reddy",
    patientId: "HOSP-2026-000128",
    bed: "O-105",
    medication: "Demo Medication E",
    dose: "As prescribed",
    route: "Oral",
    scheduledTime: "11:00 AM",
    prescriber: "Dr. Neha Kapoor",
    status: "Scheduled",
    notes: "",
  },
  {
    id: 6,
    patient: "Meera Nair",
    patientId: "HOSP-2026-000129",
    bed: "G-306",
    medication: "Demo Medication F",
    dose: "As prescribed",
    route: "Inhalation",
    scheduledTime: "11:30 AM",
    prescriber: "Dr. Amit Mehta",
    status: "Not Administered",
    notes: "Illustrative record; follow documented clinical workflow.",
  },
];

const statusStyles: Record<MedicationStatus, string> = {
  Scheduled: "bg-blue-50 text-blue-700 ring-blue-200",
  Administered: "bg-emerald-50 text-emerald-700 ring-emerald-200",
  Held: "bg-amber-50 text-amber-700 ring-amber-200",
  "Not Administered": "bg-rose-50 text-rose-700 ring-rose-200",
};

function SummaryCard({
  title,
  value,
  icon: Icon,
  color,
  helper,
}: {
  title: string;
  value: number;
  icon: typeof Pill;
  color: string;
  helper: string;
}) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-sm text-slate-500">{title}</p>
          <p className="mt-3 text-3xl font-bold text-[#10243B]">
            {String(value).padStart(2, "0")}
          </p>
        </div>
        <div className={`rounded-xl p-3 ${color}`}>
          <Icon size={21} />
        </div>
      </div>
      <p className="mt-3 text-xs text-slate-500">{helper}</p>
    </div>
  );
}

export default function NursingMedicationsPage() {
  const [tasks, setTasks] = useState(initialTasks);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All Statuses");
  const [routeFilter, setRouteFilter] = useState("All Routes");
  const [selectedTask, setSelectedTask] = useState<MedicationTask | null>(
    null
  );
  const [action, setAction] = useState<
    "Administered" | "Held" | "Not Administered"
  >("Administered");
  const [notes, setNotes] = useState("");
  const [message, setMessage] = useState("");

  const filteredTasks = useMemo(() => {
    const term = search.trim().toLowerCase();

    return tasks.filter((task) => {
      const matchesSearch =
        !term ||
        task.patient.toLowerCase().includes(term) ||
        task.patientId.toLowerCase().includes(term) ||
        task.medication.toLowerCase().includes(term) ||
        task.bed.toLowerCase().includes(term);

      const matchesStatus =
        statusFilter === "All Statuses" || task.status === statusFilter;

      const matchesRoute =
        routeFilter === "All Routes" || task.route === routeFilter;

      return matchesSearch && matchesStatus && matchesRoute;
    });
  }, [tasks, search, statusFilter, routeFilter]);

  const scheduledCount = tasks.filter(
    (task) => task.status === "Scheduled"
  ).length;

  const administeredCount = tasks.filter(
    (task) => task.status === "Administered"
  ).length;

  const attentionCount = tasks.filter(
    (task) =>
      task.status === "Held" || task.status === "Not Administered"
  ).length;

  function openAction(
    task: MedicationTask,
    nextAction: "Administered" | "Held" | "Not Administered"
  ) {
    setSelectedTask(task);
    setAction(nextAction);
    setNotes("");
    setMessage("");
  }

  function confirmAction(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!selectedTask) return;

    if (action !== "Administered" && !notes.trim()) {
      setMessage("Add a note for this demo status change.");
      return;
    }

    setTasks((current) =>
      current.map((task) =>
        task.id === selectedTask.id
          ? {
              ...task,
              status: action,
              notes: notes.trim() || "Demo confirmation only.",
            }
          : task
      )
    );

    setSelectedTask(null);
    setMessage(
      `Demo task updated to "${action}". No medication was administered.`
    );
  }

  return (
    <div className="space-y-7">
      <section className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <div className="mb-2 flex items-center gap-2 text-sm text-slate-500">
            <Link href="/nursing-portal" className="hover:text-teal-700">
              Nursing Portal
            </Link>
            <ChevronRight size={15} />
            <span className="text-teal-700">Medication Administration</span>
          </div>
          <h1 className="text-2xl font-bold tracking-tight text-[#10243B] sm:text-3xl">
            Medication Administration
          </h1>
          <p className="mt-2 text-sm text-slate-500">
            Review scheduled medication tasks and explore the demo status workflow.
          </p>
        </div>

        <div className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-600">
          <Clock3 size={17} className="text-teal-700" />
          Day shift · Demo schedule
        </div>
      </section>

      <div className="flex items-start gap-3 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3">
        <ShieldCheck size={20} className="mt-0.5 shrink-0 text-amber-800" />
        <div>
          <p className="text-sm font-semibold text-amber-900">
            Medication safety — prototype only
          </p>
          <p className="mt-1 text-xs leading-5 text-amber-800">
            These are fictional tasks with placeholder medication names and
            doses. This page does not validate prescriptions, allergies,
            patient identity, dosage, interactions, or medication rights.
            Never use it to guide actual medication administration.
          </p>
        </div>
      </div>

      {message && (
        <div className="flex items-start gap-2 rounded-xl border border-teal-200 bg-teal-50 px-4 py-3 text-sm text-teal-800">
          <CheckCircle2 size={18} className="mt-0.5 shrink-0" />
          <p>{message}</p>
        </div>
      )}

      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <SummaryCard
          title="Total Demo Tasks"
          value={tasks.length}
          icon={ClipboardList}
          color="bg-blue-50 text-blue-700"
          helper="Illustrative schedule"
        />
        <SummaryCard
          title="Scheduled"
          value={scheduledCount}
          icon={Clock3}
          color="bg-violet-50 text-violet-700"
          helper="Awaiting demo status review"
        />
        <SummaryCard
          title="Administered"
          value={administeredCount}
          icon={CheckCircle2}
          color="bg-emerald-50 text-emerald-700"
          helper="Demo status only"
        />
        <SummaryCard
          title="Requires Review"
          value={attentionCount}
          icon={AlertTriangle}
          color="bg-amber-50 text-amber-700"
          helper="Held or not administered"
        />
      </section>

      <section className="rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="flex flex-col justify-between gap-4 border-b border-slate-100 p-5 sm:p-6 xl:flex-row xl:items-center">
          <div>
            <h2 className="font-bold text-[#10243B]">Medication Task Register</h2>
            <p className="mt-1 text-xs text-slate-500">
              {filteredTasks.length} of {tasks.length} demo tasks
            </p>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:flex">
            <div className="relative">
              <Search
                size={17}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
              />
              <input
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search patient or medication..."
                className="w-full rounded-xl border border-slate-200 py-2.5 pl-9 pr-3 text-sm outline-none focus:border-teal-600 xl:w-64"
              />
            </div>

            <div className="relative">
              <Filter
                size={15}
                className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
              />
              <select
                value={statusFilter}
                onChange={(event) => setStatusFilter(event.target.value)}
                aria-label="Filter by medication status"
                className="w-full appearance-none rounded-xl border border-slate-200 bg-white py-2.5 pl-9 pr-9 text-sm outline-none focus:border-teal-600 sm:w-48"
              >
                <option>All Statuses</option>
                <option>Scheduled</option>
                <option>Administered</option>
                <option>Held</option>
                <option>Not Administered</option>
              </select>
              <ChevronDown
                size={15}
                className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-slate-400"
              />
            </div>

            <div className="relative">
              <select
                value={routeFilter}
                onChange={(event) => setRouteFilter(event.target.value)}
                aria-label="Filter by medication route"
                className="w-full appearance-none rounded-xl border border-slate-200 bg-white py-2.5 pl-3 pr-9 text-sm outline-none focus:border-teal-600 sm:w-40"
              >
                <option>All Routes</option>
                <option>Oral</option>
                <option>Topical</option>
                <option>Inhalation</option>
              </select>
              <ChevronDown
                size={15}
                className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-slate-400"
              />
            </div>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[1050px] text-left">
            <thead className="bg-slate-50">
              <tr className="text-xs uppercase tracking-wide text-slate-500">
                <th className="px-5 py-4 font-semibold">Patient</th>
                <th className="px-5 py-4 font-semibold">Medication</th>
                <th className="px-5 py-4 font-semibold">Schedule</th>
                <th className="px-5 py-4 font-semibold">Route</th>
                <th className="px-5 py-4 font-semibold">Prescriber</th>
                <th className="px-5 py-4 font-semibold">Status</th>
                <th className="px-5 py-4 text-right font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredTasks.map((task) => (
                <tr key={task.id} className="transition hover:bg-slate-50">
                  <td className="px-5 py-4">
                    <p className="text-sm font-semibold text-slate-800">
                      {task.patient}
                    </p>
                    <p className="mt-1 text-xs text-slate-500">
                      {task.patientId}
                    </p>
                    <span className="mt-1 inline-flex rounded-md bg-slate-100 px-2 py-1 text-xs text-slate-600">
                      Bed {task.bed}
                    </span>
                  </td>
                  <td className="px-5 py-4">
                    <div className="flex items-start gap-2">
                      <div className="rounded-lg bg-violet-50 p-2 text-violet-700">
                        <Pill size={17} />
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-slate-800">
                          {task.medication}
                        </p>
                        <p className="mt-1 text-xs text-slate-500">
                          {task.dose}
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="px-5 py-4">
                    <span className="inline-flex items-center gap-2 whitespace-nowrap text-sm text-slate-700">
                      <Clock3 size={15} className="text-slate-400" />
                      {task.scheduledTime}
                    </span>
                  </td>
                  <td className="px-5 py-4 text-sm text-slate-600">
                    {task.route}
                  </td>
                  <td className="px-5 py-4 text-sm text-slate-600">
                    {task.prescriber}
                  </td>
                  <td className="px-5 py-4">
                    <span
                      className={`inline-flex whitespace-nowrap rounded-full px-2.5 py-1.5 text-xs font-semibold ring-1 ring-inset ${statusStyles[task.status]}`}
                    >
                      {task.status}
                    </span>
                  </td>
                  <td className="px-5 py-4 text-right">
                    {task.status === "Scheduled" ? (
                      <div className="flex justify-end gap-2">
                        <button
                          type="button"
                          onClick={() => openAction(task, "Administered")}
                          className="inline-flex items-center gap-1 rounded-lg bg-teal-700 px-3 py-2 text-xs font-semibold text-white hover:bg-teal-800"
                        >
                          <Check size={14} />
                          Review
                        </button>
                        <button
                          type="button"
                          onClick={() => openAction(task, "Held")}
                          aria-label={`Mark demo task for ${task.patient} as held`}
                          className="rounded-lg border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-100"
                        >
                          Hold
                        </button>
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => {
                          setSelectedTask(task);
                          setAction(
                            task.status === "Held"
                              ? "Held"
                              : task.status === "Not Administered"
                                ? "Not Administered"
                                : "Administered"
                          );
                          setNotes(task.notes);
                          setMessage("");
                        }}
                        className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-100"
                      >
                        <FileText size={14} />
                        Details
                      </button>
                    )}
                  </td>
                </tr>
              ))}
              {filteredTasks.length === 0 && (
                <tr>
                  <td colSpan={7} className="px-5 py-12 text-center">
                    <Search size={28} className="mx-auto text-slate-300" />
                    <p className="mt-3 text-sm font-semibold text-slate-700">
                      No medication tasks found
                    </p>
                    <p className="mt-1 text-xs text-slate-500">
                      Try changing your search or filters.
                    </p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="flex flex-col gap-2 border-t border-slate-100 px-5 py-4 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <span>Demo register · No live medication orders</span>
          <span>Task changes are held in local page state only</span>
        </div>
      </section>

      <section className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-blue-50 p-3 text-blue-700">
              <UserRound size={20} />
            </div>
            <div>
              <h3 className="font-semibold text-[#10243B]">
                Patient Assignments
              </h3>
              <p className="mt-1 text-xs text-slate-500">
                Review the ward assignment list
              </p>
            </div>
          </div>
          <Link
            href="/nursing-portal/patients"
            className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-teal-700 hover:text-teal-900"
          >
            View assigned patients <ArrowRight size={16} />
          </Link>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-teal-50 p-3 text-teal-700">
              <Activity size={20} />
            </div>
            <div>
              <h3 className="font-semibold text-[#10243B]">
                Vitals & Observations
              </h3>
              <p className="mt-1 text-xs text-slate-500">
                Open the observations workspace
              </p>
            </div>
          </div>
          <Link
            href="/nursing-portal/vitals"
            className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-teal-700 hover:text-teal-900"
          >
            View observations <ArrowRight size={16} />
          </Link>
        </div>
      </section>

      {selectedTask && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center overflow-y-auto bg-slate-950/40 p-4">
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="medication-review-title"
            className="my-6 w-full max-w-lg rounded-2xl bg-white shadow-2xl"
          >
            <div className="flex items-start justify-between border-b border-slate-100 p-5 sm:p-6">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-teal-700">
                  Demo workflow
                </p>
                <h2
                  id="medication-review-title"
                  className="mt-2 text-xl font-bold text-[#10243B]"
                >
                  Review Medication Task
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                  {selectedTask.patient} · Bed {selectedTask.bed}
                </p>
              </div>
              <button
                type="button"
                aria-label="Close medication review"
                onClick={() => setSelectedTask(null)}
                className="rounded-lg p-2 text-slate-500 hover:bg-slate-100"
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={confirmAction} className="space-y-5 p-5 sm:p-6">
              <div className="rounded-xl border border-slate-200 p-4">
                <div className="flex items-start gap-3">
                  <div className="rounded-xl bg-violet-50 p-3 text-violet-700">
                    <Pill size={21} />
                  </div>
                  <div>
                    <p className="font-semibold text-slate-800">
                      {selectedTask.medication}
                    </p>
                    <p className="mt-1 text-sm text-slate-500">
                      {selectedTask.dose} · {selectedTask.route}
                    </p>
                    <p className="mt-1 text-xs text-slate-500">
                      Scheduled {selectedTask.scheduledTime}
                    </p>
                  </div>
                </div>
              </div>

              <div className="rounded-xl border border-amber-200 bg-amber-50 p-3 text-xs leading-5 text-amber-900">
                This prototype cannot verify an authorized prescription,
                patient identity, allergies, dosage, or clinical suitability.
                Do not use this screen to administer actual medication.
              </div>

              <label className="block">
                <span className="mb-2 block text-sm font-medium text-slate-700">
                  Demo status
                </span>
                <select
                  value={action}
                  onChange={(event) =>
                    setAction(
                      event.target.value as
                        | "Administered"
                        | "Held"
                        | "Not Administered"
                    )
                  }
                  className="w-full rounded-xl border border-slate-200 bg-white px-3 py-3 text-sm outline-none focus:border-teal-600"
                >
                  <option value="Administered">Administered — demo only</option>
                  <option value="Held">Held — demo only</option>
                  <option value="Not Administered">
                    Not administered — demo only
                  </option>
                </select>
              </label>

              <label className="block">
                <span className="mb-2 block text-sm font-medium text-slate-700">
                  Notes {action !== "Administered" && "(required)"}
                </span>
                <textarea
                  value={notes}
                  onChange={(event) => {
                    setNotes(event.target.value);
                    setMessage("");
                  }}
                  rows={3}
                  maxLength={500}
                  required={action !== "Administered"}
                  placeholder="Enter demo notes or reason for holding..."
                  className="w-full rounded-xl border border-slate-200 px-3 py-3 text-sm outline-none focus:border-teal-600"
                />
              </label>

              {message && (
                <p className="text-sm text-rose-700">{message}</p>
              )}

              <div className="flex flex-col-reverse justify-end gap-3 border-t border-slate-100 pt-5 sm:flex-row">
                <button
                  type="button"
                  onClick={() => setSelectedTask(null)}
                  className="rounded-xl border border-slate-200 px-5 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#10243B] px-5 py-3 text-sm font-semibold text-white hover:bg-[#193b5b]"
                >
                  <CheckCircle2 size={17} />
                  Save demo status
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
