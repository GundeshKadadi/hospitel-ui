
"use client";

import { useMemo, useState } from "react";
import {
  Activity,
  CalendarDays,
  CheckCircle2,
  Clock3,
  FileText,
  Plus,
  Printer,
  Search,
  ShieldAlert,
  Trash2,
  UserRound,
  X,
} from "lucide-react";

type PrescriptionStatus = "Draft" | "Issued" | "Completed";

type Prescription = {
  id: string;
  patient: string;
  patientId: string;
  date: string;
  diagnosis: string;
  medicines: string[];
  status: PrescriptionStatus;
};

const initialPrescriptions: Prescription[] = [
  {
    id: "RX-2026-001",
    patient: "Rajesh Kumar",
    patientId: "HOSP-2026-000124",
    date: "2026-10-11",
    diagnosis: "Sample consultation record",
    medicines: ["Sample medication A"],
    status: "Issued",
  },
  {
    id: "RX-2026-002",
    patient: "Anita Sharma",
    patientId: "HOSP-2026-000125",
    date: "2026-10-11",
    diagnosis: "Demo follow-up record",
    medicines: ["Sample medication B", "Sample medication C"],
    status: "Draft",
  },
  {
    id: "RX-2026-003",
    patient: "Mohammed Ali",
    patientId: "HOSP-2026-000126",
    date: "2026-10-10",
    diagnosis: "Sample review record",
    medicines: ["Sample medication D"],
    status: "Completed",
  },
];

const statusStyles: Record<PrescriptionStatus, string> = {
  Draft: "bg-amber-50 text-amber-700 ring-amber-200",
  Issued: "bg-blue-50 text-blue-700 ring-blue-200",
  Completed: "bg-emerald-50 text-emerald-700 ring-emerald-200",
};

const inputClass =
  "w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-teal-600 focus:ring-2 focus:ring-teal-100";

export default function DoctorPrescriptionsPage() {
  const [prescriptions, setPrescriptions] =
    useState<Prescription[]>(initialPrescriptions);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [showForm, setShowForm] = useState(false);
  const [patient, setPatient] = useState("");
  const [patientId, setPatientId] = useState("");
  const [diagnosis, setDiagnosis] = useState("");
  const [medicine, setMedicine] = useState("");
  const [notice, setNotice] = useState("");

  const filteredPrescriptions = useMemo(() => {
    const query = search.trim().toLowerCase();

    return prescriptions.filter((prescription) => {
      const matchesSearch =
        !query ||
        prescription.patient.toLowerCase().includes(query) ||
        prescription.patientId.toLowerCase().includes(query) ||
        prescription.id.toLowerCase().includes(query);

      const matchesStatus =
        statusFilter === "All" || prescription.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [prescriptions, search, statusFilter]);

  const stats = [
    {
      label: "Total prescriptions",
      value: prescriptions.length,
      icon: FileText,
      color: "bg-blue-50 text-blue-700",
    },
    {
      label: "Drafts",
      value: prescriptions.filter((item) => item.status === "Draft").length,
      icon: Clock3,
      color: "bg-amber-50 text-amber-700",
    },
    {
      label: "Issued",
      value: prescriptions.filter((item) => item.status === "Issued").length,
      icon: CheckCircle2,
      color: "bg-emerald-50 text-emerald-700",
    },
  ];

  function resetForm() {
    setPatient("");
    setPatientId("");
    setDiagnosis("");
    setMedicine("");
  }

  function savePrescription(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const newPrescription: Prescription = {
      id: `RX-DEMO-${String(Date.now()).slice(-6)}`,
      patient: patient.trim(),
      patientId: patientId.trim(),
      date: new Date().toISOString().slice(0, 10),
      diagnosis: diagnosis.trim(),
      medicines: medicine
        .split(",")
        .map((item) => item.trim())
        .filter(Boolean),
      status: "Draft",
    };

    setPrescriptions((current) => [newPrescription, ...current]);
    setNotice("Demo prescription saved as a draft.");
    setShowForm(false);
    resetForm();
  }

  function updateStatus(id: string, status: PrescriptionStatus) {
    setPrescriptions((current) =>
      current.map((item) => (item.id === id ? { ...item, status } : item))
    );
  }

  function deleteDraft(id: string) {
    setPrescriptions((current) =>
      current.filter((item) => item.id !== id)
    );
    setNotice("Demo draft removed.");
  }

  return (
    <div className="min-h-screen bg-slate-50/70">
      <div className="mx-auto max-w-7xl space-y-6">
        {/* Page heading */}
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <div className="mb-2 flex items-center gap-2 text-sm text-slate-500">
              <span>Doctor Portal</span>
              <span>/</span>
              <span className="text-teal-700">Prescriptions</span>
            </div>

            <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              Prescriptions
            </h1>

            <p className="mt-1 text-sm text-slate-500">
              Review and manage prescription demo records.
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
            {showForm ? "Close form" : "Create prescription"}
          </button>
        </div>

        {notice && (
          <div className="flex items-center justify-between gap-3 rounded-xl border border-teal-200 bg-teal-50 px-4 py-3 text-sm text-teal-800">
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

        {/* Demo-only safety notice */}
        <div className="flex items-start gap-3 rounded-xl border border-amber-200 bg-amber-50 p-4">
          <ShieldAlert className="mt-0.5 shrink-0 text-amber-700" size={20} />
          <div>
            <p className="text-sm font-semibold text-amber-900">
              UI demonstration only
            </p>
            <p className="mt-1 text-sm leading-5 text-amber-800">
              These records and medication labels are fictional placeholders.
              This screen does not create, validate, or transmit real
              prescriptions. Do not use it for clinical decisions.
            </p>
          </div>
        </div>

        {/* Statistics */}
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {stats.map((stat) => {
            const Icon = stat.icon;

            return (
              <div
                key={stat.label}
                className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-slate-500">{stat.label}</p>
                    <p className="mt-2 text-3xl font-bold text-slate-900">
                      {stat.value}
                    </p>
                  </div>
                  <div
                    className={`flex h-12 w-12 items-center justify-center rounded-xl ${stat.color}`}
                  >
                    <Icon size={22} />
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Create form */}
        {showForm && (
          <form
            onSubmit={savePrescription}
            className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6"
          >
            <div className="mb-5">
              <h2 className="text-lg font-bold text-slate-900">
                Create demo prescription
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                The record will be added locally with Draft status.
              </p>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <label className="space-y-1.5">
                <span className="text-sm font-medium text-slate-700">
                  Patient name
                </span>
                <input
                  required
                  value={patient}
                  onChange={(event) => setPatient(event.target.value)}
                  placeholder="Enter sample patient name"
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
                  onChange={(event) => setPatientId(event.target.value)}
                  placeholder="e.g. HOSP-DEMO-001"
                  className={inputClass}
                />
              </label>

              <label className="space-y-1.5 md:col-span-2">
                <span className="text-sm font-medium text-slate-700">
                  Demo diagnosis / visit note
                </span>
                <input
                  required
                  value={diagnosis}
                  onChange={(event) => setDiagnosis(event.target.value)}
                  placeholder="Enter a fictional visit note"
                  className={inputClass}
                />
              </label>

              <label className="space-y-1.5 md:col-span-2">
                <span className="text-sm font-medium text-slate-700">
                  Placeholder medication labels
                </span>
                <input
                  required
                  value={medicine}
                  onChange={(event) => setMedicine(event.target.value)}
                  placeholder="Sample medication A, Sample medication B"
                  className={inputClass}
                />
                <span className="block text-xs text-slate-500">
                  Separate multiple labels with commas. Do not enter real
                  treatment instructions.
                </span>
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
                Save demo draft
              </button>
            </div>
          </form>
        )}

        {/* Prescription list */}
        <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="flex flex-col gap-4 border-b border-slate-100 p-5 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <h2 className="text-lg font-bold text-slate-900">
                Prescription records
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                {filteredPrescriptions.length} record
                {filteredPrescriptions.length === 1 ? "" : "s"} found
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row">
              <div className="relative">
                <Search
                  size={18}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                />
                <input
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                  placeholder="Search patient or ID..."
                  className={`${inputClass} pl-10 sm:w-64`}
                />
              </div>

              <select
                value={statusFilter}
                onChange={(event) => setStatusFilter(event.target.value)}
                className={`${inputClass} sm:w-40`}
                aria-label="Filter by prescription status"
              >
                <option value="All">All statuses</option>
                <option value="Draft">Draft</option>
                <option value="Issued">Issued</option>
                <option value="Completed">Completed</option>
              </select>
            </div>
          </div>

          {filteredPrescriptions.length === 0 ? (
            <div className="px-6 py-16 text-center">
              <FileText className="mx-auto text-slate-300" size={36} />
              <h3 className="mt-3 font-semibold text-slate-800">
                No prescriptions found
              </h3>
              <p className="mt-1 text-sm text-slate-500">
                Try another search or status filter.
              </p>
            </div>
          ) : (
            <div className="divide-y divide-slate-100">
              {filteredPrescriptions.map((prescription) => (
                <article
                  key={prescription.id}
                  className="p-5 transition hover:bg-slate-50/70"
                >
                  <div className="flex flex-col justify-between gap-4 xl:flex-row xl:items-start">
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-semibold text-slate-900">
                          {prescription.id}
                        </span>
                        <span
                          className={`rounded-full px-2.5 py-1 text-xs font-semibold ring-1 ring-inset ${statusStyles[prescription.status]}`}
                        >
                          {prescription.status}
                        </span>
                      </div>

                      <div className="mt-3 flex flex-col gap-2 text-sm text-slate-600 sm:flex-row sm:flex-wrap sm:items-center sm:gap-5">
                        <span className="inline-flex items-center gap-2">
                          <UserRound size={16} className="text-slate-400" />
                          {prescription.patient}
                        </span>
                        <span className="text-slate-400">
                          {prescription.patientId}
                        </span>
                        <span className="inline-flex items-center gap-2">
                          <CalendarDays
                            size={16}
                            className="text-slate-400"
                          />
                          {prescription.date}
                        </span>
                      </div>

                      <div className="mt-4 rounded-xl bg-slate-50 p-3">
                        <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                          Demo visit note
                        </p>
                        <p className="mt-1 text-sm text-slate-800">
                          {prescription.diagnosis}
                        </p>
                        <div className="mt-3 flex flex-wrap gap-2">
                          {prescription.medicines.map((item, index) => (
                            <span
                              key={`${prescription.id}-${index}`}
                              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs text-slate-700"
                            >
                              <Activity
                                size={13}
                                className="text-teal-700"
                              />
                              {item}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-2 xl:justify-end">
                      {prescription.status === "Draft" && (
                        <>
                          <button
                            onClick={() =>
                              updateStatus(prescription.id, "Issued")
                            }
                            className="rounded-lg bg-teal-50 px-3 py-2 text-xs font-semibold text-teal-800 hover:bg-teal-100"
                          >
                            Mark issued (demo)
                          </button>
                          <button
                            onClick={() => deleteDraft(prescription.id)}
                            aria-label={`Delete draft ${prescription.id}`}
                            className="rounded-lg border border-slate-200 p-2 text-slate-500 hover:border-red-200 hover:bg-red-50 hover:text-red-600"
                          >
                            <Trash2 size={16} />
                          </button>
                        </>
                      )}

                      {prescription.status === "Issued" && (
                        <button
                          onClick={() =>
                            updateStatus(prescription.id, "Completed")
                          }
                          className="rounded-lg border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-100"
                        >
                          Mark completed (demo)
                        </button>
                      )}

                      <button
                        onClick={() => window.print()}
                        className="inline-flex items-center gap-2 rounded-lg border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-100"
                      >
                        <Printer size={15} />
                        Print page
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>

        <p className="text-center text-xs text-slate-400">
          Hospital OS · Doctor Portal · Demo data only
        </p>
      </div>
    </div>
  );
}
