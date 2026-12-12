
"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  Activity,
  AlertCircle,
  CalendarDays,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Clock3,
  ClipboardCheck,
  Filter,
  Search,
  UserRound,
} from "lucide-react";

type TaskStatus = "Pending" | "In Progress" | "Completed";
type Priority = "High" | "Medium" | "Low";
type Category = "Patient Care" | "Documentation" | "Ward" | "Coordination";

type NursingTask = {
  id: number;
  title: string;
  description: string;
  patient: string;
  patientId: string;
  bed: string;
  category: Category;
  priority: Priority;
  dueTime: string;
  status: TaskStatus;
};

const initialTasks: NursingTask[] = [
  {
    id: 1,
    title: "Review assigned patient observations",
    description: "Review the scheduled observation checklist.",
    patient: "Rajesh Kumar",
    patientId: "HOSP-2026-000124",
    bed: "C-201",
    category: "Patient Care",
    priority: "High",
    dueTime: "09:00 AM",
    status: "Pending",
  },
  {
    id: 2,
    title: "Update nursing notes",
    description: "Review and complete the illustrative nursing documentation.",
    patient: "Anita Sharma",
    patientId: "HOSP-2026-000125",
    bed: "G-302",
    category: "Documentation",
    priority: "Medium",
    dueTime: "09:30 AM",
    status: "In Progress",
  },
  {
    id: 3,
    title: "Review ward equipment checklist",
    description: "Check the demo ward equipment checklist.",
    patient: "",
    patientId: "",
    bed: "Cardiology",
    category: "Ward",
    priority: "Medium",
    dueTime: "10:00 AM",
    status: "Pending",
  },
  {
    id: 4,
    title: "Review pending care requests",
    description: "Review outstanding requests in the demo queue.",
    patient: "Mohammed Ali",
    patientId: "HOSP-2026-000126",
    bed: "G-304",
    category: "Coordination",
    priority: "High",
    dueTime: "10:15 AM",
    status: "Pending",
  },
  {
    id: 5,
    title: "Complete shift documentation checklist",
    description: "Review required handover documentation fields.",
    patient: "",
    patientId: "",
    bed: "Nursing Station",
    category: "Documentation",
    priority: "Low",
    dueTime: "11:00 AM",
    status: "Completed",
  },
  {
    id: 6,
    title: "Review patient comfort checklist",
    description: "Review the assigned care checklist.",
    patient: "Lakshmi Devi",
    patientId: "HOSP-2026-000127",
    bed: "C-204",
    category: "Patient Care",
    priority: "Medium",
    dueTime: "11:30 AM",
    status: "Pending",
  },
];

const priorityStyles: Record<Priority, string> = {
  High: "bg-rose-50 text-rose-700 ring-rose-200",
  Medium: "bg-amber-50 text-amber-700 ring-amber-200",
  Low: "bg-slate-100 text-slate-600 ring-slate-200",
};

const statusStyles: Record<TaskStatus, string> = {
  Pending: "bg-blue-50 text-blue-700 ring-blue-200",
  "In Progress": "bg-violet-50 text-violet-700 ring-violet-200",
  Completed: "bg-emerald-50 text-emerald-700 ring-emerald-200",
};

const categories: Array<"All Categories" | Category> = [
  "All Categories",
  "Patient Care",
  "Documentation",
  "Ward",
  "Coordination",
];

const statuses: Array<"All Statuses" | TaskStatus> = [
  "All Statuses",
  "Pending",
  "In Progress",
  "Completed",
];

export default function NursingTasksPage() {
  const [tasks, setTasks] = useState(initialTasks);
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] =
    useState<(typeof categories)[number]>("All Categories");
  const [statusFilter, setStatusFilter] =
    useState<(typeof statuses)[number]>("All Statuses");
  const [priorityFilter, setPriorityFilter] = useState("All Priorities");
  const [showCompleted, setShowCompleted] = useState(true);
  const [notice, setNotice] = useState("");

  const completedCount = tasks.filter(
    (task) => task.status === "Completed"
  ).length;
  const pendingCount = tasks.filter(
    (task) => task.status === "Pending"
  ).length;
  const inProgressCount = tasks.filter(
    (task) => task.status === "In Progress"
  ).length;
  const highPriorityCount = tasks.filter(
    (task) => task.priority === "High" && task.status !== "Completed"
  ).length;

  const filteredTasks = useMemo(() => {
    const term = search.trim().toLowerCase();

    return tasks.filter((task) => {
      const matchesSearch =
        !term ||
        task.title.toLowerCase().includes(term) ||
        task.description.toLowerCase().includes(term) ||
        task.patient.toLowerCase().includes(term) ||
        task.patientId.toLowerCase().includes(term) ||
        task.bed.toLowerCase().includes(term);

      const matchesCategory =
        categoryFilter === "All Categories" ||
        task.category === categoryFilter;

      const matchesStatus =
        statusFilter === "All Statuses" || task.status === statusFilter;

      const matchesPriority =
        priorityFilter === "All Priorities" ||
        task.priority === priorityFilter;

      const matchesCompleted = showCompleted || task.status !== "Completed";

      return (
        matchesSearch &&
        matchesCategory &&
        matchesStatus &&
        matchesPriority &&
        matchesCompleted
      );
    });
  }, [
    tasks,
    search,
    categoryFilter,
    statusFilter,
    priorityFilter,
    showCompleted,
  ]);

  function updateStatus(id: number, status: TaskStatus) {
    setTasks((current) =>
      current.map((task) => (task.id === id ? { ...task, status } : task))
    );
    setNotice("Demo task status updated locally.");
  }

  function clearFilters() {
    setSearch("");
    setCategoryFilter("All Categories");
    setStatusFilter("All Statuses");
    setPriorityFilter("All Priorities");
    setShowCompleted(true);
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
            <span className="text-teal-700">Nursing Tasks</span>
          </div>

          <h1 className="text-2xl font-bold tracking-tight text-[#10243B] sm:text-3xl">
            Nursing Tasks
          </h1>
          <p className="mt-2 text-sm text-slate-500">
            Organize assigned work and track task progress for the shift.
          </p>
        </div>

        <div className="inline-flex items-center gap-2 self-start rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-600">
          <CalendarDays size={17} className="text-teal-700" />
          Day shift · Demo tasks
        </div>
      </section>

      <div className="flex items-start gap-3 rounded-xl border border-blue-100 bg-blue-50 px-4 py-3">
        <AlertCircle size={19} className="mt-0.5 shrink-0 text-blue-700" />
        <p className="text-sm leading-5 text-blue-800">
          <strong>Prototype mode:</strong> tasks are fictional and completion
          changes remain in local page state. They do not confirm that clinical
          care was performed or replace the hospital&apos;s approved documentation
          and escalation procedures.
        </p>
      </div>

      {notice && (
        <div className="flex items-center gap-2 rounded-xl border border-teal-200 bg-teal-50 px-4 py-3 text-sm text-teal-800">
          <CheckCircle2 size={18} />
          {notice}
          <button
            type="button"
            onClick={() => setNotice("")}
            className="ml-auto text-teal-800 underline"
          >
            Dismiss
          </button>
        </div>
      )}

      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {[
          {
            label: "Pending Tasks",
            value: pendingCount,
            helper: "Awaiting action",
            icon: Clock3,
            color: "bg-blue-50 text-blue-700",
          },
          {
            label: "In Progress",
            value: inProgressCount,
            helper: "Currently being worked on",
            icon: Activity,
            color: "bg-violet-50 text-violet-700",
          },
          {
            label: "Completed",
            value: completedCount,
            helper: "Marked complete in demo",
            icon: CheckCircle2,
            color: "bg-emerald-50 text-emerald-700",
          },
          {
            label: "High Priority",
            value: highPriorityCount,
            helper: "Open high-priority tasks",
            icon: AlertCircle,
            color: "bg-rose-50 text-rose-700",
          },
        ].map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.label}
              className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-sm text-slate-500">{item.label}</p>
                  <p className="mt-3 text-3xl font-bold text-[#10243B]">
                    {item.value}
                  </p>
                </div>
                <div className={`rounded-xl p-3 ${item.color}`}>
                  <Icon size={21} />
                </div>
              </div>
              <p className="mt-3 text-xs text-slate-500">{item.helper}</p>
            </div>
          );
        })}
      </section>

      <section className="rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="flex flex-col gap-4 border-b border-slate-100 p-5 sm:p-6">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
            <div>
              <h2 className="font-bold text-[#10243B]">Task Register</h2>
              <p className="mt-1 text-xs text-slate-500">
                Showing {filteredTasks.length} of {tasks.length} tasks
              </p>
            </div>

            <label className="flex items-center gap-2 text-sm text-slate-600">
              <input
                type="checkbox"
                checked={showCompleted}
                onChange={(event) => setShowCompleted(event.target.checked)}
                className="size-4 accent-teal-700"
              />
              Show completed tasks
            </label>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
            <div className="relative">
              <Search
                size={17}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
              />
              <input
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search tasks or patients..."
                className="w-full rounded-xl border border-slate-200 py-2.5 pl-9 pr-3 text-sm outline-none focus:border-teal-600"
              />
            </div>

            <div className="relative">
              <Filter
                size={15}
                className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
              />
              <select
                value={categoryFilter}
                onChange={(event) =>
                  setCategoryFilter(event.target.value as typeof categoryFilter)
                }
                aria-label="Filter by task category"
                className="w-full appearance-none rounded-xl border border-slate-200 bg-white py-2.5 pl-9 pr-9 text-sm outline-none focus:border-teal-600"
              >
                {categories.map((category) => (
                  <option key={category}>{category}</option>
                ))}
              </select>
              <ChevronDown
                size={15}
                className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-slate-400"
              />
            </div>

            <div className="relative">
              <select
                value={statusFilter}
                onChange={(event) =>
                  setStatusFilter(event.target.value as typeof statusFilter)
                }
                aria-label="Filter by task status"
                className="w-full appearance-none rounded-xl border border-slate-200 bg-white py-2.5 pl-3 pr-9 text-sm outline-none focus:border-teal-600"
              >
                {statuses.map((status) => (
                  <option key={status}>{status}</option>
                ))}
              </select>
              <ChevronDown
                size={15}
                className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-slate-400"
              />
            </div>

            <div className="relative">
              <select
                value={priorityFilter}
                onChange={(event) => setPriorityFilter(event.target.value)}
                aria-label="Filter by task priority"
                className="w-full appearance-none rounded-xl border border-slate-200 bg-white py-2.5 pl-3 pr-9 text-sm outline-none focus:border-teal-600"
              >
                <option>All Priorities</option>
                <option>High</option>
                <option>Medium</option>
                <option>Low</option>
              </select>
              <ChevronDown
                size={15}
                className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-slate-400"
              />
            </div>
          </div>

          <div className="flex justify-end">
            <button
              type="button"
              onClick={clearFilters}
              className="text-xs font-semibold text-teal-700 hover:text-teal-900"
            >
              Clear filters
            </button>
          </div>
        </div>

        <div className="divide-y divide-slate-100">
          {filteredTasks.map((task) => (
            <article
              key={task.id}
              className="p-5 transition hover:bg-slate-50/70 sm:p-6"
            >
              <div className="flex flex-col gap-4 xl:flex-row xl:items-center">
                <div className="flex min-w-0 flex-1 items-start gap-3">
                  <div
                    className={`mt-0.5 flex size-10 shrink-0 items-center justify-center rounded-xl ${
                      task.status === "Completed"
                        ? "bg-emerald-50 text-emerald-700"
                        : task.priority === "High"
                          ? "bg-rose-50 text-rose-700"
                          : "bg-teal-50 text-teal-700"
                    }`}
                  >
                    {task.status === "Completed" ? (
                      <CheckCircle2 size={20} />
                    ) : (
                      <ClipboardCheck size={20} />
                    )}
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3
                        className={`font-semibold ${
                          task.status === "Completed"
                            ? "text-slate-500 line-through"
                            : "text-[#10243B]"
                        }`}
                      >
                        {task.title}
                      </h3>
                      <span
                        className={`rounded-full px-2.5 py-1 text-xs font-semibold ring-1 ring-inset ${priorityStyles[task.priority]}`}
                      >
                        {task.priority} priority
                      </span>
                    </div>

                    <p className="mt-1 text-sm leading-5 text-slate-500">
                      {task.description}
                    </p>

                    <div className="mt-3 flex flex-wrap gap-x-4 gap-y-2 text-xs text-slate-500">
                      {task.patient ? (
                        <span className="inline-flex items-center gap-1.5">
                          <UserRound size={14} />
                          {task.patient} · {task.patientId}
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1.5">
                          <ClipboardCheck size={14} />
                          {task.bed}
                        </span>
                      )}
                      <span className="inline-flex items-center gap-1.5">
                        <Clock3 size={14} />
                        Due {task.dueTime}
                      </span>
                      <span className="rounded-md bg-slate-100 px-2 py-1">
                        {task.category}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3 xl:justify-end">
                  <span
                    className={`rounded-full px-3 py-1.5 text-xs font-semibold ring-1 ring-inset ${statusStyles[task.status]}`}
                  >
                    {task.status}
                  </span>

                  {task.status === "Pending" && (
                    <button
                      type="button"
                      onClick={() => updateStatus(task.id, "In Progress")}
                      className="rounded-xl border border-slate-200 px-3 py-2.5 text-xs font-semibold text-slate-700 hover:bg-slate-100"
                    >
                      Start task
                    </button>
                  )}

                  {task.status === "In Progress" && (
                    <button
                      type="button"
                      onClick={() => updateStatus(task.id, "Completed")}
                      className="inline-flex items-center gap-1.5 rounded-xl bg-teal-700 px-3 py-2.5 text-xs font-semibold text-white hover:bg-teal-800"
                    >
                      <Check size={15} />
                      Complete
                    </button>
                  )}

                  {task.status === "Completed" && (
                    <button
                      type="button"
                      onClick={() => updateStatus(task.id, "Pending")}
                      className="rounded-xl border border-slate-200 px-3 py-2.5 text-xs font-semibold text-slate-600 hover:bg-slate-100"
                    >
                      Reopen demo task
                    </button>
                  )}
                </div>
              </div>
            </article>
          ))}

          {filteredTasks.length === 0 && (
            <div className="px-5 py-14 text-center">
              <Search size={28} className="mx-auto text-slate-300" />
              <p className="mt-3 font-semibold text-slate-700">
                No matching tasks
              </p>
              <p className="mt-1 text-sm text-slate-500">
                Change your filters or search terms.
              </p>
              <button
                type="button"
                onClick={clearFilters}
                className="mt-4 text-sm font-semibold text-teal-700 hover:text-teal-900"
              >
                Reset filters
              </button>
            </div>
          )}
        </div>

        <div className="flex items-center justify-between border-t border-slate-100 px-5 py-4 text-xs text-slate-500 sm:px-6">
          <span>Illustrative nursing task list</span>
          <span>{completedCount} completed overall</span>
        </div>
      </section>

      <section className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <Link
          href="/nursing-portal/vitals"
          className="group flex items-center justify-between rounded-2xl border border-slate-200 bg-white p-5 hover:border-teal-200 hover:bg-teal-50/30"
        >
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-teal-50 p-3 text-teal-700">
              <Activity size={21} />
            </div>
            <div>
              <h3 className="font-semibold text-[#10243B]">
                Vitals & Observations
              </h3>
              <p className="mt-1 text-xs text-slate-500">
                Open the observation workspace
              </p>
            </div>
          </div>
          <ChevronRight
            size={19}
            className="text-slate-400 group-hover:text-teal-700"
          />
        </Link>

        <Link
          href="/nursing-portal/medications"
          className="group flex items-center justify-between rounded-2xl border border-slate-200 bg-white p-5 hover:border-teal-200 hover:bg-teal-50/30"
        >
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-violet-50 p-3 text-violet-700">
              <ClipboardCheck size={21} />
            </div>
            <div>
              <h3 className="font-semibold text-[#10243B]">
                Medication Administration
              </h3>
              <p className="mt-1 text-xs text-slate-500">
                Review demo medication tasks
              </p>
            </div>
          </div>
          <ChevronRight
            size={19}
            className="text-slate-400 group-hover:text-teal-700"
          />
        </Link>
      </section>
    </div>
  );
}
