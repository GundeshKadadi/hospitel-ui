
"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Activity,
  ArrowRight,
  CheckCircle2,
  ClipboardList,
  FileText,
  HeartPulse,
  Save,
  Search,
  Stethoscope,
  UserRound,
} from "lucide-react";

type Patient = {
  id: string;
  name: string;
  age: number;
  gender: string;
  token: string;
  reason: string;
  status: "Waiting" | "In Consultation" | "Completed";
};

const demoPatients: Patient[] = [
  {
    id: "HOSP-2026-000124",
    name: "Rajesh Kumar",
    age: 54,
    gender: "Male",
    token: "A02",
    reason: "Blood pressure follow-up",
    status: "In Consultation",
  },
  {
    id: "HOSP-2026-000127",
    name: "Meera Reddy",
    age: 41,
    gender: "Female",
    token: "A03",
    reason: "Headache and fatigue",
    status: "Waiting",
  },
  {
    id: "HOSP-2026-000126",
    name: "Mohammed Ali",
    age: 47,
    gender: "Male",
    token: "A04",
    reason: "Diabetes follow-up",
    status: "Waiting",
  },
  {
    id: "HOSP-2026-000128",
    name: "Kavya Nair",
    age: 29,
    gender: "Female",
    token: "A05",
    reason: "Fever and weakness",
    status: "Waiting",
  },
];

const initialNotes = {
  symptoms: "",
  history: "",
  examination: "",
  diagnosis: "",
  treatmentPlan: "",
  followUp: "",
};

export default function DoctorConsultationsPage() {
  const [patients, setPatients] = useState(demoPatients);
  const [selectedPatientId, setSelectedPatientId] = useState(demoPatients[0].id);
  const [search, setSearch] = useState("");
  const [notes, setNotes] = useState(initialNotes);
  const [vitals, setVitals] = useState({
    bloodPressure: "",
    pulse: "",
    temperature: "",
    spo2: "",
    weight: "",
  });
  const [savedMessage, setSavedMessage] = useState("");

  const selectedPatient = patients.find(
    (patient) => patient.id === selectedPatientId
  );

  const filteredPatients = patients.filter((patient) =>
    `${patient.name} ${patient.id} ${patient.token}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  function updateNote(field: keyof typeof initialNotes, value: string) {
    setNotes((current) => ({ ...current, [field]: value }));
    setSavedMessage("");
  }

  function updateVital(field: keyof typeof vitals, value: string) {
    setVitals((current) => ({ ...current, [field]: value }));
    setSavedMessage("");
  }

  function saveConsultation() {
    if (!selectedPatient) return;

    if (!notes.diagnosis.trim() && !notes.symptoms.trim()) {
      setSavedMessage("Enter symptoms or a diagnosis before saving.");
      return;
    }

    setPatients((current) =>
      current.map((patient) =>
        patient.id === selectedPatient.id
          ? { ...patient, status: "Completed" }
          : patient
      )
    );

    setSavedMessage(
      `Demo consultation saved for ${selectedPatient.name}. No patient record was sent to a server.`
    );
  }

  return (
    <div className="space-y-6">
      <section className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <p className="flex items-center gap-2 text-sm text-slate-500">
            <Stethoscope size={16} />
            Doctor workspace / Consultations
          </p>
          <h2 className="mt-2 text-2xl font-bold text-[#10243B]">
            Patient Consultation
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Review patient information and document a clinical encounter.
          </p>
        </div>

        <Link
          href="/doctor-portal/queue"
          className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-50"
        >
          <ClipboardList size={17} />
          Back to queue
        </Link>
      </section>

      <section className="grid grid-cols-1 gap-6 xl:grid-cols-[300px_minmax(0,1fr)]">
        <aside className="space-y-4">
          <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
            <h3 className="font-bold text-[#10243B]">Patient queue</h3>
            <p className="mt-1 text-xs text-slate-500">
              Select a patient to document a consultation.
            </p>

            <div className="relative mt-4">
              <Search
                size={17}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
              />
              <input
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search patients..."
                className="w-full rounded-xl border border-slate-200 py-2.5 pl-9 pr-3 text-sm outline-none focus:border-teal-600"
              />
            </div>

            <div className="mt-4 space-y-2">
              {filteredPatients.map((patient) => (
                <button
                  key={patient.id}
                  type="button"
                  onClick={() => {
                    setSelectedPatientId(patient.id);
                    setNotes(initialNotes);
                    setVitals({
                      bloodPressure: "",
                      pulse: "",
                      temperature: "",
                      spo2: "",
                      weight: "",
                    });
                    setSavedMessage("");
                  }}
                  className={`w-full rounded-xl border p-3 text-left transition ${
                    selectedPatientId === patient.id
                      ? "border-teal-600 bg-teal-50"
                      : "border-slate-200 hover:bg-slate-50"
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-slate-100 text-sm font-semibold text-slate-700">
                      {patient.name
                        .split(" ")
                        .map((part) => part[0])
                        .join("")}
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-semibold text-slate-800">
                        {patient.name}
                      </p>
                      <p className="mt-1 text-xs text-slate-500">
                        {patient.token} · {patient.age} years
                      </p>
                      <span
                        className={`mt-2 inline-flex rounded-full px-2 py-1 text-xs ${
                          patient.status === "Completed"
                            ? "bg-emerald-50 text-emerald-700"
                            : patient.status === "In Consultation"
                              ? "bg-blue-50 text-blue-700"
                              : "bg-amber-50 text-amber-700"
                        }`}
                      >
                        {patient.status}
                      </span>
                    </div>
                  </div>
                </button>
              ))}

              {filteredPatients.length === 0 && (
                <p className="py-5 text-center text-sm text-slate-500">
                  No patients found.
                </p>
              )}
            </div>
          </div>

          <div className="rounded-2xl border border-blue-100 bg-blue-50 p-4">
            <div className="flex items-center gap-2 text-blue-900">
              <HeartPulse size={19} />
              <h3 className="text-sm font-bold">Clinical reminder</h3>
            </div>
            <p className="mt-2 text-xs leading-5 text-blue-800">
              Confirm patient identity, review allergies and existing
              medications, and verify all clinical details before documenting
              or prescribing treatment.
            </p>
          </div>
        </aside>

        <div className="min-w-0 space-y-6">
          {selectedPatient ? (
            <>
              <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                  <div className="flex items-center gap-4">
                    <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-teal-50 text-teal-800">
                      <UserRound size={27} />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-[#10243B]">
                        {selectedPatient.name}
                      </h3>
                      <p className="mt-1 text-sm text-slate-500">
                        {selectedPatient.id}
                      </p>
                      <p className="mt-1 text-sm text-slate-600">
                        {selectedPatient.age} years · {selectedPatient.gender} ·
                        Token {selectedPatient.token}
                      </p>
                    </div>
                  </div>

                  <span className="w-fit rounded-full bg-teal-50 px-3 py-1.5 text-xs font-semibold text-teal-800">
                    General Medicine
                  </span>
                </div>

                <div className="mt-5 rounded-xl bg-slate-50 p-4">
                  <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                    Reason for visit
                  </p>
                  <p className="mt-1 text-sm font-medium text-slate-800">
                    {selectedPatient.reason}
                  </p>
                </div>
              </section>

              <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
                <div className="flex items-center gap-2">
                  <Activity size={20} className="text-teal-700" />
                  <div>
                    <h3 className="font-bold text-[#10243B]">
                      Vital signs
                    </h3>
                    <p className="mt-1 text-xs text-slate-500">
                      Enter measured values if available.
                    </p>
                  </div>
                </div>

                <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {[
                    {
                      label: "Blood pressure",
                      field: "bloodPressure" as const,
                      placeholder: "e.g. 120/80",
                      unit: "mmHg",
                    },
                    {
                      label: "Pulse",
                      field: "pulse" as const,
                      placeholder: "e.g. 72",
                      unit: "bpm",
                    },
                    {
                      label: "Temperature",
                      field: "temperature" as const,
                      placeholder: "e.g. 36.8",
                      unit: "°C",
                    },
                    {
                      label: "SpO₂",
                      field: "spo2" as const,
                      placeholder: "e.g. 98",
                      unit: "%",
                    },
                    {
                      label: "Weight",
                      field: "weight" as const,
                      placeholder: "e.g. 68",
                      unit: "kg",
                    },
                  ].map((item) => (
                    <label key={item.field} className="block">
                      <span className="mb-2 block text-sm font-medium text-slate-700">
                        {item.label}
                      </span>
                      <div className="relative">
                        <input
                          value={vitals[item.field]}
                          onChange={(event) =>
                            updateVital(item.field, event.target.value)
                          }
                          placeholder={item.placeholder}
                          className="w-full rounded-xl border border-slate-200 px-3 py-3 pr-14 text-sm outline-none focus:border-teal-600 focus:ring-2 focus:ring-teal-100"
                        />
                        <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-slate-400">
                          {item.unit}
                        </span>
                      </div>
                    </label>
                  ))}
                </div>
              </section>

              <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
                <div className="flex items-center gap-2">
                  <FileText size={20} className="text-teal-700" />
                  <div>
                    <h3 className="font-bold text-[#10243B]">
                      Clinical documentation
                    </h3>
                    <p className="mt-1 text-xs text-slate-500">
                      Complete the relevant fields for this encounter.
                    </p>
                  </div>
                </div>

                <div className="mt-5 space-y-5">
                  {[
                    {
                      label: "Presenting symptoms",
                      field: "symptoms" as const,
                      placeholder:
                        "Describe the symptoms reported by the patient...",
                    },
                    {
                      label: "Medical history",
                      field: "history" as const,
                      placeholder:
                        "Relevant medical history, allergies and current medications...",
                    },
                    {
                      label: "Examination findings",
                      field: "examination" as const,
                      placeholder:
                        "Record examination findings and observations...",
                    },
                    {
                      label: "Clinical diagnosis",
                      field: "diagnosis" as const,
                      placeholder: "Enter the clinician's assessment...",
                    },
                    {
                      label: "Treatment plan",
                      field: "treatmentPlan" as const,
                      placeholder:
                        "Document the planned care, advice or further investigations...",
                    },
                    {
                      label: "Follow-up instructions",
                      field: "followUp" as const,
                      placeholder:
                        "Enter follow-up timing and instructions...",
                    },
                  ].map((item) => (
                    <label key={item.field} className="block">
                      <span className="mb-2 block text-sm font-semibold text-slate-700">
                        {item.label}
                      </span>
                      <textarea
                        value={notes[item.field]}
                        onChange={(event) =>
                          updateNote(item.field, event.target.value)
                        }
                        placeholder={item.placeholder}
                        rows={3}
                        className="w-full resize-y rounded-xl border border-slate-200 px-4 py-3 text-sm leading-6 outline-none focus:border-teal-600 focus:ring-2 focus:ring-teal-100"
                      />
                    </label>
                  ))}
                </div>

                {savedMessage && (
                  <div
                    role="status"
                    className={`mt-5 flex items-start gap-2 rounded-xl p-4 text-sm ${
                      savedMessage.startsWith("Demo consultation saved")
                        ? "bg-emerald-50 text-emerald-800"
                        : "bg-amber-50 text-amber-800"
                    }`}
                  >
                    <CheckCircle2 size={18} className="mt-0.5 shrink-0" />
                    {savedMessage}
                  </div>
                )}

                <div className="mt-6 flex flex-col justify-end gap-3 border-t border-slate-100 pt-5 sm:flex-row">
                  <button
                    type="button"
                    onClick={() => {
                      setNotes(initialNotes);
                      setVitals({
                        bloodPressure: "",
                        pulse: "",
                        temperature: "",
                        spo2: "",
                        weight: "",
                      });
                      setSavedMessage("");
                    }}
                    className="rounded-xl border border-slate-200 px-5 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-50"
                  >
                    Clear form
                  </button>

                  <button
                    type="button"
                    onClick={saveConsultation}
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#116B70] px-5 py-3 text-sm font-semibold text-white hover:bg-teal-800"
                  >
                    <Save size={17} />
                    Save demo consultation
                  </button>

                  <Link
                    href="/doctor-portal/prescriptions"
                    className="inline-flex items-center justify-center gap-2 rounded-xl border border-teal-200 px-5 py-3 text-sm font-semibold text-teal-800 hover:bg-teal-50"
                  >
                    Prescriptions
                    <ArrowRight size={16} />
                  </Link>
                </div>
              </section>
            </>
          ) : (
            <div className="rounded-2xl border border-slate-200 bg-white p-12 text-center">
              <UserRound className="mx-auto text-slate-400" size={32} />
              <h3 className="mt-4 font-bold text-[#10243B]">
                Select a patient
              </h3>
              <p className="mt-2 text-sm text-slate-500">
                Choose a patient from the queue to open the consultation form.
              </p>
            </div>
          )}
        </div>
      </section>

      <p className="text-xs leading-5 text-slate-500">
        UI prototype only. All patient information is fictional demo data.
        Saving changes local React state only; nothing is persisted or sent to a
        server. Do not enter real patient information.
      </p>
    </div>
  );
}
