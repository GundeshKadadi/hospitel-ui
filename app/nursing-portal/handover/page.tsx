
"use client";

import { useState } from "react";
import Link from "next/link";
import {
  AlertCircle,
  ArrowRightLeft,
  Check,
  CheckCircle2,
  ChevronRight,
  ClipboardList,
  Clock3,
  FileText,
  MessageSquare,
  Plus,
  Search,
  ShieldAlert,
  UserRound,
  Users,
} from "lucide-react";

type HandoverPatient = {
  id: number;
  name: string;
  patientId: string;
  bed: string;
  department: string;
  condition: string;
  priority: "High" | "Medium" | "Low";
  pendingTasks: string[];
  notes: string;
};

const initialPatients: HandoverPatient[] = [
  {
    id: 1,
    name: "Rajesh Kumar",
    patientId: "HOSP-2026-000124",
    bed: "C-201",
    department: "Cardiology",
    condition: "Under observation",
    priority: "High",
    pendingTasks: [
      "Review outstanding observation checklist",
      "Confirm pending nursing documentation",
    ],
    notes:
      "Review the current care plan and confirm outstanding tasks with the responsible clinical team.",
  },
  {
    id: 2,
    name: "Anita Sharma",
    patientId: "HOSP-2026-000125",
    bed: "G-302",
    department: "General Medicine",
    condition: "Stable",
    priority: "Medium",
    pendingTasks: ["Complete documentation review"],
    notes:
      "Review the latest documented observations and outstanding care requirements during handover.",
  },
  {
    id: 3,
    name: "Mohammed Ali",
    patientId: "HOSP-2026-000126",
    bed: "G-304",
    department: "General Medicine",
    condition: "Review required",
    priority: "High",
    pendingTasks: [
      "Review pending care requests",
      "Confirm assigned follow-up",
    ],
    notes:
      "Discuss pending requests and verify follow-up responsibilities with the incoming team.",
  },
  {
    id: 4,
    name: "Lakshmi Devi",
    patientId: "HOSP-2026-000127",
    bed: "C-204",
    department: "Cardiology",
    condition: "Routine care",
    priority: "Low",
    pendingTasks: ["Review routine care checklist"],
    notes:
      "Review the routine care checklist and document any outstanding items.",
  },
];

const priorityStyles = {
  High: "bg-rose-50 text-rose-700 ring-rose-200",
  Medium: "bg-amber-50 text-amber-700 ring-amber-200",
  Low: "bg-slate-100 text-slate-600 ring-slate-200",
};

export default function NursingHandoverPage() {
  const [patients, setPatients] = useState(initialPatients);
  const [search, setSearch] = useState("");
  const [selectedId, setSelectedId] = useState<number>(1);
  const [outgoingNurse, setOutgoingNurse] = useState("Nurse Staff");
  const [incomingNurse, setIncomingNurse] = useState("");
  const [shift, setShift] = useState("Day Shift → Evening Shift");
  const [generalNotes, setGeneralNotes] = useState("");
  const [acknowledged, setAcknowledged] = useState(false);
  const [signedOff, setSignedOff] = useState(false);
  const [message, setMessage] = useState("");

  const selectedPatient = patients.find(
    (patient) => patient.id === selectedId
  );

  const filteredPatients = patients.filter((patient) => {
    const query = search.trim().toLowerCase();

    return (
      !query ||
      patient.name.toLowerCase().includes(query) ||
      patient.patientId.toLowerCase().includes(query) ||
      patient.bed.toLowerCase().includes(query) ||
      patient.department.toLowerCase().includes(query)
    );
  });

  const highPriorityCount = patients.filter(
    (patient) => patient.priority === "High"
  ).length;

  const pendingCount = patients.reduce(
    (total, patient) => total + patient.pendingTasks.length,
    0
  );

  function updatePatientNotes(id: number, notes: string) {
    setPatients((current) =>
      current.map((patient) =>
        patient.id === id ? { ...patient, notes } : patient
      )
    );
    setSignedOff(false);
  }

  function addPendingTask(id: number) {
    const task = window.prompt("Enter the pending task:");

    if (!task?.trim()) return;

    setPatients((current) =>
      current.map((patient) =>
        patient.id === id
          ? {
              ...patient,
              pendingTasks: [...patient.pendingTasks, task.trim()],
            }
          : patient
      )
    );

    setSignedOff(false);
    setMessage("Pending task added to the demo handover.");
  }

  function removePendingTask(patientId: number, taskIndex: number) {
    setPatients((current) =>
      current.map((patient) =>
        patient.id === patientId
          ? {
              ...patient,
              pendingTasks: patient.pendingTasks.filter(
                (_, index) => index !== taskIndex
              ),
            }
          : patient
      )
    );

    setSignedOff(false);
  }

  function submitHandover() {
    if (!outgoingNurse.trim() || !incomingNurse.trim()) {
      setMessage("Enter both outgoing and incoming nurse names.");
      return;
    }

    if (!acknowledged) {
      setMessage("Confirm that the handover details have been reviewed.");
      return;
    }

    setSignedOff(true);
    setMessage("Demo handover marked as acknowledged.");
  }

  return (
    <div className="space-y-7">
      <section>
        <div className="mb-2 flex items-center gap-2 text-sm text-slate-500">
          <Link href="/nursing-portal" className="hover:text-teal-700">
            Nursing Portal
          </Link>
          <ChevronRight size={15} />
          <span className="text-teal-700">Shift Handover</span>
        </div>

        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-[#10243B] sm:text-3xl">
              Shift Handover
            </h1>
            <p className="mt-2 text-sm text-slate-500">
              Review patient summaries, outstanding tasks, and handover notes.
            </p>
          </div>

          <div
            className={`inline-flex items-center gap-2 self-start rounded-xl border px-4 py-3 text-sm font-medium ${
              signedOff
                ? "border-emerald-200 bg-emerald-50 text-emerald-700"
                : "border-slate-200 bg-white text-slate-600"
            }`}
          >
            {signedOff ? (
              <CheckCircle2 size={18} />
            ) : (
              <Clock3 size={18} />
            )}
            {signedOff ? "Demo acknowledged" : "Handover in progress"}
          </div>
        </div>
      </section>

      <div className="flex items-start gap-3 rounded-xl border border-amber-200 bg-amber-50 p-4">
        <ShieldAlert size={20} className="mt-0.5 shrink-0 text-amber-700" />
        <p className="text-sm leading-5 text-amber-900">
          <strong>Prototype only:</strong> patient details are fictional.
          Handover notes and acknowledgements are held in local page state and
          are not saved to a hospital record. This page is not a substitute for
          an approved clinical handover process.
        </p>
      </div>

      {message && (
        <div className="flex items-center gap-2 rounded-xl border border-teal-200 bg-teal-50 px-4 py-3 text-sm text-teal-800">
          <CheckCircle2 size={18} />
          <span>{message}</span>
          <button
            type="button"
            onClick={() => setMessage("")}
            className="ml-auto font-semibold underline"
          >
            Dismiss
          </button>
        </div>
      )}

      <section className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <p className="text-sm text-slate-500">Assigned Patients</p>
            <Users size={20} className="text-teal-700" />
          </div>
          <p className="mt-3 text-3xl font-bold text-[#10243B]">
            {patients.length}
          </p>
          <p className="mt-2 text-xs text-slate-500">
            Patients in this demo handover
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <p className="text-sm text-slate-500">Outstanding Tasks</p>
            <ClipboardList size={20} className="text-amber-600" />
          </div>
          <p className="mt-3 text-3xl font-bold text-[#10243B]">
            {pendingCount}
          </p>
          <p className="mt-2 text-xs text-slate-500">
            Items listed for follow-up
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <p className="text-sm text-slate-500">High-Priority Patients</p>
            <AlertCircle size={20} className="text-rose-600" />
          </div>
          <p className="mt-3 text-3xl font-bold text-[#10243B]">
            {highPriorityCount}
          </p>
          <p className="mt-2 text-xs text-slate-500">
            Review with the clinical team
          </p>
        </div>
      </section>

      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
        <div className="mb-5 flex items-center gap-3">
          <div className="rounded-xl bg-teal-50 p-3 text-teal-700">
            <ArrowRightLeft size={21} />
          </div>
          <div>
            <h2 className="font-bold text-[#10243B]">Shift Information</h2>
            <p className="mt-1 text-xs text-slate-500">
              Identify the staff involved in this handover.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          <label className="space-y-2 text-sm font-medium text-slate-700">
            Outgoing Nurse
            <input
              value={outgoingNurse}
              onChange={(event) => {
                setOutgoingNurse(event.target.value);
                setSignedOff(false);
              }}
              placeholder="Outgoing nurse name"
              className="w-full rounded-xl border border-slate-200 px-3 py-2.5 font-normal outline-none focus:border-teal-600"
            />
          </label>

          <label className="space-y-2 text-sm font-medium text-slate-700">
            Incoming Nurse
            <input
              value={incomingNurse}
              onChange={(event) => {
                setIncomingNurse(event.target.value);
                setSignedOff(false);
              }}
              placeholder="Incoming nurse name"
              className="w-full rounded-xl border border-slate-200 px-3 py-2.5 font-normal outline-none focus:border-teal-600"
            />
          </label>

          <label className="space-y-2 text-sm font-medium text-slate-700">
            Shift Transition
            <select
              value={shift}
              onChange={(event) => {
                setShift(event.target.value);
                setSignedOff(false);
              }}
              className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 font-normal outline-none focus:border-teal-600"
            >
              <option>Day Shift → Evening Shift</option>
              <option>Evening Shift → Night Shift</option>
              <option>Night Shift → Day Shift</option>
            </select>
          </label>
        </div>
      </section>

      <section className="grid grid-cols-1 gap-5 xl:grid-cols-[0.9fr_1.1fr]">
        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="border-b border-slate-100 p-5">
            <h2 className="font-bold text-[#10243B]">Patient Handover List</h2>
            <p className="mt-1 text-xs text-slate-500">
              Select a patient to review their summary.
            </p>

            <div className="relative mt-4">
              <Search
                size={17}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
              />
              <input
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search patient, ID, or bed..."
                className="w-full rounded-xl border border-slate-200 py-2.5 pl-9 pr-3 text-sm outline-none focus:border-teal-600"
              />
            </div>
          </div>

          <div className="divide-y divide-slate-100">
            {filteredPatients.map((patient) => (
              <button
                type="button"
                key={patient.id}
                onClick={() => setSelectedId(patient.id)}
                className={`w-full p-4 text-left transition hover:bg-slate-50 ${
                  selectedId === patient.id
                    ? "border-l-4 border-teal-700 bg-teal-50/60"
                    : "border-l-4 border-transparent"
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex min-w-0 items-start gap-3">
                    <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-slate-600">
                      <UserRound size={19} />
                    </div>
                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold text-[#10243B]">
                        {patient.name}
                      </p>
                      <p className="mt-1 text-xs text-slate-500">
                        {patient.patientId}
                      </p>
                      <p className="mt-1 text-xs text-slate-500">
                        {patient.department} · Bed {patient.bed}
                      </p>
                    </div>
                  </div>

                  <span
                    className={`shrink-0 rounded-full px-2.5 py-1 text-xs font-semibold ring-1 ring-inset ${priorityStyles[patient.priority]}`}
                  >
                    {patient.priority}
                  </span>
                </div>

                <div className="mt-3 flex items-center justify-between">
                  <span className="text-xs text-slate-500">
                    {patient.pendingTasks.length} outstanding task
                    {patient.pendingTasks.length === 1 ? "" : "s"}
                  </span>
                  <ChevronRight size={16} className="text-slate-400" />
                </div>
              </button>
            ))}

            {filteredPatients.length === 0 && (
              <p className="p-8 text-center text-sm text-slate-500">
                No matching patients found.
              </p>
            )}
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
          {selectedPatient ? (
            <>
              <div className="flex flex-col justify-between gap-3 border-b border-slate-100 pb-5 sm:flex-row sm:items-start">
                <div>
                  <span className="text-xs font-semibold uppercase tracking-wide text-teal-700">
                    Patient Summary
                  </span>
                  <h2 className="mt-2 text-xl font-bold text-[#10243B]">
                    {selectedPatient.name}
                  </h2>
                  <p className="mt-1 text-sm text-slate-500">
                    {selectedPatient.patientId}
                  </p>
                </div>

                <span
                  className={`self-start rounded-full px-3 py-1.5 text-xs font-semibold ring-1 ring-inset ${priorityStyles[selectedPatient.priority]}`}
                >
                  {selectedPatient.priority} priority
                </span>
              </div>

              <div className="grid grid-cols-2 gap-3 py-5">
                <div className="rounded-xl bg-slate-50 p-3">
                  <p className="text-xs text-slate-500">Ward / Department</p>
                  <p className="mt-1 text-sm font-semibold text-[#10243B]">
                    {selectedPatient.department}
                  </p>
                </div>
                <div className="rounded-xl bg-slate-50 p-3">
                  <p className="text-xs text-slate-500">Bed</p>
                  <p className="mt-1 text-sm font-semibold text-[#10243B]">
                    {selectedPatient.bed}
                  </p>
                </div>
                <div className="col-span-2 rounded-xl bg-slate-50 p-3">
                  <p className="text-xs text-slate-500">Demo status</p>
                  <p className="mt-1 text-sm font-semibold text-[#10243B]">
                    {selectedPatient.condition}
                  </p>
                </div>
              </div>

              <div className="border-t border-slate-100 pt-5">
                <div className="flex items-center justify-between gap-3">
                  <h3 className="font-semibold text-[#10243B]">
                    Outstanding Tasks
                  </h3>
                  <button
                    type="button"
                    onClick={() => addPendingTask(selectedPatient.id)}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-2 text-xs font-semibold text-teal-700 hover:bg-teal-50"
                  >
                    <Plus size={15} />
                    Add task
                  </button>
                </div>

                {selectedPatient.pendingTasks.length > 0 ? (
                  <ul className="mt-4 space-y-3">
                    {selectedPatient.pendingTasks.map((task, index) => (
                      <li
                        key={`${selectedPatient.id}-${index}`}
                        className="flex items-start gap-3 rounded-xl border border-slate-100 p-3"
                      >
                        <Clock3
                          size={17}
                          className="mt-0.5 shrink-0 text-amber-600"
                        />
                        <span className="flex-1 text-sm leading-5 text-slate-700">
                          {task}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            removePendingTask(selectedPatient.id, index)
                          }
                          aria-label={`Remove task: ${task}`}
                          className="text-xs font-medium text-slate-500 hover:text-rose-600"
                        >
                          Remove
                        </button>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="mt-4 rounded-xl bg-slate-50 p-4 text-sm text-slate-500">
                    No outstanding tasks listed in this demo.
                  </p>
                )}
              </div>

              <div className="mt-5 border-t border-slate-100 pt-5">
                <label className="flex items-center gap-2 font-semibold text-[#10243B]">
                  <MessageSquare size={17} className="text-teal-700" />
                  Handover Notes
                </label>
                <textarea
                  value={selectedPatient.notes}
                  onChange={(event) =>
                    updatePatientNotes(selectedPatient.id, event.target.value)
                  }
                  rows={5}
                  placeholder="Enter the handover summary..."
                  className="mt-3 w-full resize-y rounded-xl border border-slate-200 p-3 text-sm leading-6 outline-none focus:border-teal-600"
                />
                <p className="mt-2 text-xs text-slate-400">
                  Notes are temporary and will be lost when the page state resets.
                </p>
              </div>
            </>
          ) : (
            <div className="flex min-h-64 flex-col items-center justify-center text-center">
              <FileText size={32} className="text-slate-300" />
              <p className="mt-3 font-semibold text-slate-700">
                Select a patient
              </p>
              <p className="mt-1 text-sm text-slate-500">
                Choose a patient from the list to review their handover details.
              </p>
            </div>
          )}
        </div>
      </section>

      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
        <div className="mb-5 flex items-center gap-3">
          <div className="rounded-xl bg-violet-50 p-3 text-violet-700">
            <FileText size={21} />
          </div>
          <div>
            <h2 className="font-bold text-[#10243B]">General Shift Notes</h2>
            <p className="mt-1 text-xs text-slate-500">
              Add non-patient-specific notes for the incoming team.
            </p>
          </div>
        </div>

        <textarea
          value={generalNotes}
          onChange={(event) => {
            setGeneralNotes(event.target.value);
            setSignedOff(false);
          }}
          rows={4}
          placeholder="Enter general ward updates, equipment issues, or coordination items..."
          className="w-full resize-y rounded-xl border border-slate-200 p-4 text-sm leading-6 outline-none focus:border-teal-600"
        />

        <label className="mt-5 flex items-start gap-3 rounded-xl bg-slate-50 p-4 text-sm leading-5 text-slate-700">
          <input
            type="checkbox"
            checked={acknowledged}
            onChange={(event) => {
              setAcknowledged(event.target.checked);
              setSignedOff(false);
            }}
            className="mt-0.5 size-4 shrink-0 accent-teal-700"
          />
          <span>
            I confirm that I have reviewed the information entered on this
            prototype handover screen.
          </span>
        </label>

        <div className="mt-5 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <p className="text-xs leading-5 text-slate-500">
            {shift} · Demo handover only
          </p>

          <button
            type="button"
            onClick={submitHandover}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#116B70] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#0d5559]"
          >
            {signedOff ? (
              <CheckCircle2 size={17} />
            ) : (
              <Check size={17} />
            )}
            {signedOff ? "Acknowledged in Demo" : "Acknowledge Handover"}
          </button>
        </div>

        {signedOff && (
          <p className="mt-4 rounded-xl border border-emerald-200 bg-emerald-50 p-3 text-sm text-emerald-800">
            Demo acknowledgement recorded in the current page state for{" "}
            <strong>{incomingNurse}</strong>. No clinical record was saved.
          </p>
        )}
      </section>
    </div>
  );
}
