
"use client";

import { useMemo, useState, type FormEvent } from "react";
import Link from "next/link";
import {
  Activity,
  ArrowUp,
  Calendar,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Clock3,
  HeartPulse,
  Plus,
  Search,
  Thermometer,
  UserRound,
  Wind,
  X,
} from "lucide-react";

type Observation = {
  id: number;
  patientId: string;
  patient: string;
  bed: string;
  recordedAt: string;
  temperature: number;
  systolic: number;
  diastolic: number;
  pulse: number;
  respiratoryRate: number;
  spo2: number;
  notes: string;
};

const initialObservations: Observation[] = [
  {
    id: 1,
    patientId: "HOSP-2026-000124",
    patient: "Rajesh Kumar",
    bed: "C-201",
    recordedAt: "11 Oct 2026, 08:30 AM",
    temperature: 37.1,
    systolic: 124,
    diastolic: 82,
    pulse: 86,
    respiratoryRate: 18,
    spo2: 97,
    notes: "Illustrative observation entry.",
  },
  {
    id: 2,
    patientId: "HOSP-2026-000125",
    patient: "Anita Sharma",
    bed: "G-302",
    recordedAt: "11 Oct 2026, 08:15 AM",
    temperature: 36.8,
    systolic: 118,
    diastolic: 76,
    pulse: 78,
    respiratoryRate: 16,
    spo2: 98,
    notes: "Illustrative observation entry.",
  },
  {
    id: 3,
    patientId: "HOSP-2026-000126",
    patient: "Mohammed Ali",
    bed: "G-304",
    recordedAt: "11 Oct 2026, 07:55 AM",
    temperature: 36.9,
    systolic: 120,
    diastolic: 80,
    pulse: 82,
    respiratoryRate: 17,
    spo2: 98,
    notes: "Illustrative observation entry.",
  },
  {
    id: 4,
    patientId: "HOSP-2026-000127",
    patient: "Lakshmi Devi",
    bed: "C-204",
    recordedAt: "11 Oct 2026, 07:40 AM",
    temperature: 37.2,
    systolic: 132,
    diastolic: 84,
    pulse: 90,
    respiratoryRate: 19,
    spo2: 96,
    notes: "Illustrative observation entry.",
  },
];

const patientOptions = [
  {
    id: "HOSP-2026-000124",
    name: "Rajesh Kumar",
    bed: "C-201",
  },
  {
    id: "HOSP-2026-000125",
    name: "Anita Sharma",
    bed: "G-302",
  },
  {
    id: "HOSP-2026-000126",
    name: "Mohammed Ali",
    bed: "G-304",
  },
  {
    id: "HOSP-2026-000127",
    name: "Lakshmi Devi",
    bed: "C-204",
  },
  {
    id: "HOSP-2026-000128",
    name: "Arjun Reddy",
    bed: "O-105",
  },
];

function MetricCard({
  label,
  value,
  unit,
  icon: Icon,
  color,
  helper,
}: {
  label: string;
  value: string;
  unit: string;
  icon: typeof Activity;
  color: string;
  helper: string;
}) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-sm text-slate-500">{label}</p>
          <div className="mt-3 flex items-baseline gap-1.5">
            <span className="text-3xl font-bold tracking-tight text-[#10243B]">
              {value}
            </span>
            <span className="text-xs text-slate-500">{unit}</span>
          </div>
        </div>
        <div className={`rounded-xl p-3 ${color}`}>
          <Icon size={21} />
        </div>
      </div>
      <p className="mt-4 text-xs text-slate-500">{helper}</p>
    </div>
  );
}

function Field({
  label,
  name,
  value,
  onChange,
  type = "number",
  min,
  max,
  step,
  unit,
}: {
  label: string;
  name: string;
  value: string;
  onChange: (value: string) => void;
  type?: string;
  min?: number;
  max?: number;
  step?: number;
  unit?: string;
}) {
  return (
    <label className="block">
      <span className="mb-2 block text-sm font-medium text-slate-700">
        {label}
      </span>
      <div className="relative">
        <input
          name={name}
          type={type}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          min={min}
          max={max}
          step={step}
          required
          className="w-full rounded-xl border border-slate-200 bg-white px-3 py-3 pr-14 text-sm outline-none transition focus:border-teal-600 focus:ring-2 focus:ring-teal-100"
        />
        {unit && (
          <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-xs text-slate-400">
            {unit}
          </span>
        )}
      </div>
    </label>
  );
}

export default function NursingVitalsPage() {
  const [observations, setObservations] = useState(initialObservations);
  const [search, setSearch] = useState("");
  const [selectedPatientId, setSelectedPatientId] = useState("all");
  const [showForm, setShowForm] = useState(false);
  const [savedMessage, setSavedMessage] = useState("");

  const [form, setForm] = useState({
    patientId: patientOptions[0].id,
    temperature: "36.8",
    systolic: "120",
    diastolic: "80",
    pulse: "80",
    respiratoryRate: "16",
    spo2: "98",
    notes: "",
  });

  const filteredObservations = useMemo(() => {
    const term = search.trim().toLowerCase();

    return observations.filter((item) => {
      const matchesSearch =
        !term ||
        item.patient.toLowerCase().includes(term) ||
        item.patientId.toLowerCase().includes(term) ||
        item.bed.toLowerCase().includes(term);

      const matchesPatient =
        selectedPatientId === "all" ||
        item.patientId === selectedPatientId;

      return matchesSearch && matchesPatient;
    });
  }, [observations, search, selectedPatientId]);

  const latest = observations[0];

  function updateForm(name: keyof typeof form, value: string) {
    setForm((current) => ({ ...current, [name]: value }));
    setSavedMessage("");
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const patient = patientOptions.find(
      (item) => item.id === form.patientId
    );

    if (!patient) return;

    const values = [
      Number(form.temperature),
      Number(form.systolic),
      Number(form.diastolic),
      Number(form.pulse),
      Number(form.respiratoryRate),
      Number(form.spo2),
    ];

    if (
      values.some((value) => !Number.isFinite(value)) ||
      Number(form.temperature) < 25 ||
      Number(form.temperature) > 45 ||
      Number(form.systolic) < 40 ||
      Number(form.systolic) > 300 ||
      Number(form.diastolic) < 20 ||
      Number(form.diastolic) > 200 ||
      Number(form.pulse) < 1 ||
      Number(form.pulse) > 300 ||
      Number(form.respiratoryRate) < 1 ||
      Number(form.respiratoryRate) > 100 ||
      Number(form.spo2) < 1 ||
      Number(form.spo2) > 100
    ) {
      setSavedMessage("Enter values within the allowed demo input ranges.");
      return;
    }

    const newObservation: Observation = {
      id: Date.now(),
      patientId: patient.id,
      patient: patient.name,
      bed: patient.bed,
      recordedAt: new Date().toLocaleString("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      }),
      temperature: Number(form.temperature),
      systolic: Number(form.systolic),
      diastolic: Number(form.diastolic),
      pulse: Number(form.pulse),
      respiratoryRate: Number(form.respiratoryRate),
      spo2: Number(form.spo2),
      notes: form.notes.trim() || "No additional demo notes.",
    };

    setObservations((current) => [newObservation, ...current]);
    setSelectedPatientId(patient.id);
    setSearch("");
    setShowForm(false);
    setSavedMessage("Demo observation added to this page's local state.");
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
            <span className="text-teal-700">Vitals & Observations</span>
          </div>
          <h1 className="text-2xl font-bold tracking-tight text-[#10243B] sm:text-3xl">
            Vitals & Observations
          </h1>
          <p className="mt-2 text-sm text-slate-500">
            Review illustrative observations and explore the recording workflow.
          </p>
        </div>

        <button
          type="button"
          onClick={() => {
            setShowForm(true);
            setSavedMessage("");
          }}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#10243B] px-4 py-3 text-sm font-semibold text-white hover:bg-[#193b5b]"
        >
          <Plus size={18} />
          Record observations
        </button>
      </section>

      <div className="flex items-start gap-3 rounded-xl border border-blue-100 bg-blue-50 px-4 py-3">
        <Activity size={19} className="mt-0.5 shrink-0 text-blue-700" />
        <p className="text-sm leading-5 text-blue-800">
          <strong>Demo mode:</strong> all values are fictional. New entries stay
          in browser memory for this page only. This prototype does not provide
          clinical alerts or determine whether a patient&apos;s condition is safe.
        </p>
      </div>

      {savedMessage && (
        <div className="flex items-start gap-2 rounded-xl border border-teal-200 bg-teal-50 px-4 py-3 text-sm text-teal-800">
          <CheckCircle2 size={18} className="mt-0.5 shrink-0" />
          <p>{savedMessage}</p>
        </div>
      )}

      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <MetricCard
          label="Latest Temperature"
          value={`${latest.temperature.toFixed(1)}°`}
          unit="C"
          icon={Thermometer}
          color="bg-rose-50 text-rose-700"
          helper="Latest demo entry"
        />
        <MetricCard
          label="Blood Pressure"
          value={`${latest.systolic}/${latest.diastolic}`}
          unit="mmHg"
          icon={HeartPulse}
          color="bg-violet-50 text-violet-700"
          helper="Latest demo entry"
        />
        <MetricCard
          label="Pulse Rate"
          value={String(latest.pulse)}
          unit="bpm"
          icon={Activity}
          color="bg-teal-50 text-teal-700"
          helper="Latest demo entry"
        />
        <MetricCard
          label="Oxygen Saturation"
          value={String(latest.spo2)}
          unit="%"
          icon={Wind}
          color="bg-blue-50 text-blue-700"
          helper="Latest demo entry"
        />
      </section>

      <section className="rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="flex flex-col justify-between gap-4 border-b border-slate-100 p-5 sm:flex-row sm:items-center sm:p-6">
          <div>
            <h2 className="font-bold text-[#10243B]">Observation History</h2>
            <p className="mt-1 text-xs text-slate-500">
              {filteredObservations.length} entries shown
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">
            <div className="relative">
              <Search
                size={17}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
              />
              <input
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search patient or bed..."
                className="w-full rounded-xl border border-slate-200 py-2.5 pl-9 pr-3 text-sm outline-none focus:border-teal-600 sm:w-60"
              />
            </div>

            <div className="relative">
              <select
                value={selectedPatientId}
                onChange={(event) => setSelectedPatientId(event.target.value)}
                aria-label="Filter by patient"
                className="w-full appearance-none rounded-xl border border-slate-200 bg-white py-2.5 pl-3 pr-9 text-sm outline-none focus:border-teal-600 sm:w-56"
              >
                <option value="all">All patients</option>
                {patientOptions.map((patient) => (
                  <option key={patient.id} value={patient.id}>
                    {patient.name}
                  </option>
                ))}
              </select>
              <ChevronDown
                size={15}
                className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-slate-400"
              />
            </div>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[1000px] text-left">
            <thead className="bg-slate-50">
              <tr className="text-xs uppercase tracking-wide text-slate-500">
                <th className="px-5 py-4 font-semibold">Patient</th>
                <th className="px-5 py-4 font-semibold">Recorded At</th>
                <th className="px-5 py-4 font-semibold">Temperature</th>
                <th className="px-5 py-4 font-semibold">Blood Pressure</th>
                <th className="px-5 py-4 font-semibold">Pulse</th>
                <th className="px-5 py-4 font-semibold">Resp. Rate</th>
                <th className="px-5 py-4 font-semibold">SpO₂</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredObservations.map((item) => (
                <tr key={item.id} className="hover:bg-slate-50">
                  <td className="px-5 py-4">
                    <p className="text-sm font-semibold text-slate-800">
                      {item.patient}
                    </p>
                    <p className="mt-1 text-xs text-slate-500">
                      {item.patientId}
                    </p>
                    <span className="mt-1 inline-block rounded-md bg-slate-100 px-2 py-1 text-xs text-slate-600">
                      Bed {item.bed}
                    </span>
                  </td>
                  <td className="px-5 py-4">
                    <span className="inline-flex items-center gap-2 whitespace-nowrap text-xs text-slate-600">
                      <Calendar size={14} className="text-slate-400" />
                      {item.recordedAt}
                    </span>
                  </td>
                  <td className="px-5 py-4 text-sm font-semibold text-slate-800">
                    {item.temperature.toFixed(1)} °C
                  </td>
                  <td className="px-5 py-4 text-sm font-semibold text-slate-800">
                    {item.systolic}/{item.diastolic}
                    <span className="ml-1 text-xs font-normal text-slate-400">
                      mmHg
                    </span>
                  </td>
                  <td className="px-5 py-4 text-sm text-slate-700">
                    {item.pulse} bpm
                  </td>
                  <td className="px-5 py-4 text-sm text-slate-700">
                    {item.respiratoryRate}/min
                  </td>
                  <td className="px-5 py-4 text-sm font-semibold text-slate-800">
                    {item.spo2}%
                  </td>
                </tr>
              ))}
              {filteredObservations.length === 0 && (
                <tr>
                  <td colSpan={7} className="px-5 py-12 text-center">
                    <Search size={26} className="mx-auto text-slate-300" />
                    <p className="mt-3 text-sm font-semibold text-slate-700">
                      No observations found
                    </p>
                    <p className="mt-1 text-xs text-slate-500">
                      Try another patient or search term.
                    </p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="flex items-center justify-between border-t border-slate-100 px-5 py-4 text-xs text-slate-500 sm:px-6">
          <span>Demo observation records</span>
          <span>{filteredObservations.length} results</span>
        </div>
      </section>

      <section className="grid grid-cols-1 gap-4 md:grid-cols-3">
        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-teal-50 p-3 text-teal-700">
              <Clock3 size={20} />
            </div>
            <div>
              <p className="font-semibold text-[#10243B]">Observation schedule</p>
              <p className="mt-1 text-xs text-slate-500">
                Review assigned observation times
              </p>
            </div>
          </div>
          <p className="mt-4 text-sm leading-6 text-slate-600">
            The production workflow should show due times based on authorized
            clinical orders and ward protocols.
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-amber-50 p-3 text-amber-700">
              <ArrowUp size={20} />
            </div>
            <div>
              <p className="font-semibold text-[#10243B]">Escalation workflow</p>
              <p className="mt-1 text-xs text-slate-500">
                Future clinical integration
              </p>
            </div>
          </div>
          <p className="mt-4 text-sm leading-6 text-slate-600">
            Real escalation rules require clinically approved thresholds,
            validated measurements, and clear acknowledgement tracking.
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-blue-50 p-3 text-blue-700">
              <UserRound size={20} />
            </div>
            <div>
              <p className="font-semibold text-[#10243B]">Patient assignments</p>
              <p className="mt-1 text-xs text-slate-500">
                Return to the assigned ward list
              </p>
            </div>
          </div>
          <Link
            href="/nursing-portal/patients"
            className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-teal-700 hover:text-teal-900"
          >
            View assignments <ChevronRight size={16} />
          </Link>
        </div>
      </section>

      {showForm && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center overflow-y-auto bg-slate-950/40 p-4">
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="observation-form-title"
            className="my-6 w-full max-w-2xl rounded-2xl bg-white shadow-2xl"
          >
            <div className="flex items-start justify-between border-b border-slate-100 p-5 sm:p-6">
              <div>
                <h2
                  id="observation-form-title"
                  className="text-xl font-bold text-[#10243B]"
                >
                  Record Demo Observations
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                  Enter illustrative values to preview the UI workflow.
                </p>
              </div>
              <button
                type="button"
                aria-label="Close form"
                onClick={() => setShowForm(false)}
                className="rounded-lg p-2 text-slate-500 hover:bg-slate-100"
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5 p-5 sm:p-6">
              <label className="block">
                <span className="mb-2 block text-sm font-medium text-slate-700">
                  Patient
                </span>
                <select
                  value={form.patientId}
                  onChange={(event) =>
                    updateForm("patientId", event.target.value)
                  }
                  className="w-full rounded-xl border border-slate-200 bg-white px-3 py-3 text-sm outline-none focus:border-teal-600"
                >
                  {patientOptions.map((patient) => (
                    <option key={patient.id} value={patient.id}>
                      {patient.name} — {patient.bed}
                    </option>
                  ))}
                </select>
              </label>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <Field
                  label="Temperature"
                  name="temperature"
                  value={form.temperature}
                  onChange={(value) => updateForm("temperature", value)}
                  min={25}
                  max={45}
                  step={0.1}
                  unit="°C"
                />
                <Field
                  label="Systolic blood pressure"
                  name="systolic"
                  value={form.systolic}
                  onChange={(value) => updateForm("systolic", value)}
                  min={40}
                  max={300}
                  unit="mmHg"
                />
                <Field
                  label="Diastolic blood pressure"
                  name="diastolic"
                  value={form.diastolic}
                  onChange={(value) => updateForm("diastolic", value)}
                  min={20}
                  max={200}
                  unit="mmHg"
                />
                <Field
                  label="Pulse rate"
                  name="pulse"
                  value={form.pulse}
                  onChange={(value) => updateForm("pulse", value)}
                  min={1}
                  max={300}
                  unit="bpm"
                />
                <Field
                  label="Respiratory rate"
                  name="respiratoryRate"
                  value={form.respiratoryRate}
                  onChange={(value) =>
                    updateForm("respiratoryRate", value)
                  }
                  min={1}
                  max={100}
                  unit="/min"
                />
                <Field
                  label="Oxygen saturation"
                  name="spo2"
                  value={form.spo2}
                  onChange={(value) => updateForm("spo2", value)}
                  min={1}
                  max={100}
                  unit="%"
                />
              </div>

              <label className="block">
                <span className="mb-2 block text-sm font-medium text-slate-700">
                  Notes (optional)
                </span>
                <textarea
                  value={form.notes}
                  onChange={(event) => updateForm("notes", event.target.value)}
                  rows={3}
                  maxLength={500}
                  placeholder="Add illustrative notes..."
                  className="w-full resize-y rounded-xl border border-slate-200 px-3 py-3 text-sm outline-none focus:border-teal-600"
                />
              </label>

              {savedMessage && (
                <p className="text-sm text-rose-700">{savedMessage}</p>
              )}

              <div className="flex flex-col-reverse justify-end gap-3 border-t border-slate-100 pt-5 sm:flex-row">
                <button
                  type="button"
                  onClick={() => setShowForm(false)}
                  className="rounded-xl border border-slate-200 px-5 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#10243B] px-5 py-3 text-sm font-semibold text-white hover:bg-[#193b5b]"
                >
                  <CheckCircle2 size={17} />
                  Add demo entry
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
