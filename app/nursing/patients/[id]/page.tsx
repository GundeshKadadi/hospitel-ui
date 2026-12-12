"use client";

import { useRouter } from "next/navigation";
import {
  Activity,
  AlertTriangle,
  ArrowLeft,
  CheckCircle2,
  ClipboardList,
  Clock3,
  FileText,
  HeartPulse,
  Pill,
  Save,
  ShieldCheck,
  Stethoscope,
  UserRound,
} from "lucide-react";
import { useState } from "react";

import AppShell from "@/components/layout/app-shell";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { NativeSelect } from "@/components/ui/native-select";
import { Textarea } from "@/components/ui/textarea";

const initialVitals = {
  bp: "128/82",
  pulse: "76",
  temperature: "98.4",
  spo2: "98",
  respiratoryRate: "18",
};

export default function NursingPatientPage() {
  const router = useRouter();

  const [notes, setNotes] = useState("");
  const [careTask, setCareTask] = useState("");
  const [vitals, setVitals] = useState(initialVitals);

  function saveVitals() {
    alert("Vitals saved successfully. Demo only — no data was persisted.");
  }

  function saveNotes() {
    if (!notes.trim()) {
      alert("Enter a nursing note before saving.");
      return;
    }

    alert("Nursing note saved. Demo only — no data was persisted.");
  }

  function completeTask() {
    if (!careTask) {
      alert("Select a nursing task.");
      return;
    }

    alert("Task marked as completed. Demo only — no data was persisted.");
    setCareTask("");
  }

  return (
    <AppShell>
      <div className="mx-auto max-w-7xl space-y-6">
        {/* Back navigation */}
        <Button
          onClick={() => router.push("/nursing")}
          variant="ghost"
          className="h-9 gap-2 rounded-xl px-3 text-sm font-medium text-slate-600 hover:bg-white hover:text-teal-700"
        >
          <ArrowLeft size={17} />
          Back to Nursing
        </Button>

        {/* Patient profile */}
        <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#10243B] via-[#173B53] to-[#116B70] p-6 text-white shadow-lg sm:p-8">
          <div className="pointer-events-none absolute -right-12 -top-16 h-64 w-64 rounded-full border border-white/10" />
          <div className="pointer-events-none absolute right-8 top-8 h-36 w-36 rounded-full border border-white/10" />

          <div className="relative z-10 flex flex-col justify-between gap-6 xl:flex-row xl:items-center">
            <div className="flex items-start gap-4">
              <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border border-white/15 bg-white/10 sm:h-20 sm:w-20">
                <UserRound className="h-9 w-9 text-teal-200" />
              </div>

              <div className="min-w-0">
                <div className="mb-3 flex flex-wrap items-center gap-2">
                  <span className="rounded-full border border-white/15 bg-white/10 px-3 py-1 text-xs font-medium text-slate-200">
                    HOSP-2026-000124
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-red-300/30 bg-red-400/15 px-3 py-1 text-xs font-semibold text-red-100">
                    <AlertTriangle className="h-3.5 w-3.5" />
                    High Priority
                  </span>
                </div>

                <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
                  Rajesh Kumar
                </h1>

                <p className="mt-2 text-sm text-slate-200">
                  54 years · Male · Cardiology Ward
                </p>

                <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-xs text-slate-200 sm:text-sm">
                  <span className="inline-flex items-center gap-2">
                    <HeartPulse className="h-4 w-4 text-teal-200" />
                    Bed C-201
                  </span>
                  <span className="inline-flex items-center gap-2">
                    <Stethoscope className="h-4 w-4 text-teal-200" />
                    Dr. Arjun Mehta
                  </span>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur-sm xl:min-w-64">
              <p className="text-xs font-medium uppercase tracking-wider text-slate-300">
                Current diagnosis
              </p>
              <p className="mt-2 text-sm font-semibold leading-6 text-white">
                Acute chest pain / suspected CAD
              </p>
              <div className="mt-3 flex items-center gap-2 text-xs text-amber-100">
                <Clock3 className="h-4 w-4" />
                Requires attentive monitoring
              </div>
            </div>
          </div>
        </section>

        {/* Clinical reminder */}
        <section className="flex gap-3 rounded-2xl border border-amber-200 bg-amber-50 p-4 sm:p-5">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-100">
            <AlertTriangle className="h-5 w-5 text-amber-700" />
          </div>
          <div>
            <h2 className="text-sm font-semibold text-amber-950">
              Priority patient monitoring
            </h2>
            <p className="mt-1 text-sm leading-5 text-amber-800">
              Follow the treating clinician&apos;s orders and your hospital&apos;s
              escalation protocol. Escalate concerning symptoms or abnormal
              observations promptly.
            </p>
          </div>
        </section>

        {/* Clinical workspace */}
        <div className="grid items-start gap-6 xl:grid-cols-[minmax(0,1.6fr)_minmax(320px,0.85fr)]">
          <div className="space-y-6">
            {/* Vitals */}
            <section className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm">
              <div className="flex flex-col justify-between gap-3 border-b border-slate-100 px-5 py-5 sm:flex-row sm:items-center sm:px-6">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-teal-50 text-teal-700">
                    <Activity className="h-5 w-5" />
                  </div>
                  <div>
                    <h2 className="text-lg font-semibold text-slate-900">
                      Patient Vitals
                    </h2>
                    <p className="mt-1 text-sm text-slate-500">
                      Record and review clinical observations
                    </p>
                  </div>
                </div>

                <span className="inline-flex items-center gap-2 self-start rounded-lg bg-slate-50 px-3 py-2 text-xs text-slate-500 ring-1 ring-slate-200">
                  <Clock3 className="h-3.5 w-3.5" />
                  Last recorded: 09:15 AM
                </span>
              </div>

              <div className="p-5 sm:p-6">
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  <VitalInput
                    label="Blood Pressure"
                    value={vitals.bp}
                    onChange={(value) =>
                      setVitals((current) => ({ ...current, bp: value }))
                    }
                    unit="mmHg"
                    placeholder="120/80"
                  />

                  <VitalInput
                    label="Pulse"
                    value={vitals.pulse}
                    onChange={(value) =>
                      setVitals((current) => ({ ...current, pulse: value }))
                    }
                    unit="bpm"
                    placeholder="72"
                  />

                  <VitalInput
                    label="Temperature"
                    value={vitals.temperature}
                    onChange={(value) =>
                      setVitals((current) => ({
                        ...current,
                        temperature: value,
                      }))
                    }
                    unit="°F"
                    placeholder="98.6"
                  />

                  <VitalInput
                    label="SpO₂"
                    value={vitals.spo2}
                    onChange={(value) =>
                      setVitals((current) => ({ ...current, spo2: value }))
                    }
                    unit="%"
                    placeholder="98"
                  />

                  <VitalInput
                    label="Respiratory Rate"
                    value={vitals.respiratoryRate}
                    onChange={(value) =>
                      setVitals((current) => ({
                        ...current,
                        respiratoryRate: value,
                      }))
                    }
                    unit="/min"
                    placeholder="18"
                  />
                </div>

                <div className="mt-5 flex flex-col justify-between gap-3 border-t border-slate-100 pt-5 sm:flex-row sm:items-center">
                  <p className="text-xs leading-5 text-slate-400">
                    Verify readings before recording them in the clinical
                    record.
                  </p>
                  <Button
                    onClick={saveVitals}
                    className="h-10 gap-2 rounded-xl bg-[#116B70] px-5 font-medium text-white hover:bg-[#0d565a]"
                  >
                    <Save size={16} />
                    Save Vitals
                  </Button>
                </div>
              </div>
            </section>

            {/* Nursing notes */}
            <section className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm">
              <div className="flex items-center gap-3 border-b border-slate-100 px-5 py-5 sm:px-6">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
                  <FileText className="h-5 w-5" />
                </div>
                <div>
                  <h2 className="text-lg font-semibold text-slate-900">
                    Nursing Notes
                  </h2>
                  <p className="mt-1 text-sm text-slate-500">
                    Document observations and care provided
                  </p>
                </div>
              </div>

              <div className="p-5 sm:p-6">
                <label
                  htmlFor="nursing-notes"
                  className="mb-2 block text-sm font-medium text-slate-700"
                >
                  Clinical observations
                </label>

                <Textarea
                  id="nursing-notes"
                  value={notes}
                  onChange={(event) => setNotes(event.target.value)}
                  className="min-h-36 w-full resize-y rounded-xl border-slate-200 bg-white p-3.5 text-sm leading-6 placeholder:text-slate-400 focus-visible:ring-teal-600"
                  placeholder="Record patient observations, response to treatment, care provided..."
                />

                <div className="mt-3 flex items-center justify-between gap-3">
                  <p className="text-xs text-slate-400">
                    {notes.length} characters
                  </p>
                  <Button
                    onClick={saveNotes}
                    variant="outline"
                    className="h-10 gap-2 rounded-xl border-slate-200 px-4 font-medium hover:border-teal-200 hover:bg-teal-50 hover:text-teal-800"
                  >
                    <Save size={16} />
                    Save Nursing Note
                  </Button>
                </div>
              </div>
            </section>
          </div>

          {/* Right-side clinical panels */}
          <div className="space-y-6">
            {/* Medication */}
            <section className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm">
              <div className="flex items-center gap-3 border-b border-slate-100 px-5 py-5">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-50 text-violet-700">
                  <Pill className="h-5 w-5" />
                </div>
                <div>
                  <h2 className="font-semibold text-slate-900">Medication</h2>
                  <p className="mt-1 text-xs text-slate-500">
                    Listed medication schedule
                  </p>
                </div>
              </div>

              <div className="space-y-3 p-5">
                <Medication
                  medicine="Aspirin 75 mg"
                  schedule="10:00 AM"
                  color="blue"
                />
                <Medication
                  medicine="Atorvastatin 20 mg"
                  schedule="10:00 PM"
                  color="violet"
                />
                <Medication
                  medicine="Pantoprazole 40 mg"
                  schedule="Before breakfast"
                  color="teal"
                />

                <p className="flex items-start gap-2 rounded-xl bg-amber-50 p-3 text-xs leading-5 text-amber-800">
                  <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0" />
                  Verify the active prescription, allergies, dose, and
                  administration record before giving medication.
                </p>
              </div>
            </section>

            {/* Care tasks */}
            <section className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm">
              <div className="flex items-center gap-3 border-b border-slate-100 px-5 py-5">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700">
                  <ClipboardList className="h-5 w-5" />
                </div>
                <div>
                  <h2 className="font-semibold text-slate-900">Care Tasks</h2>
                  <p className="mt-1 text-xs text-slate-500">
                    Nursing workflow checklist
                  </p>
                </div>
              </div>

              <div className="p-5">
                <label
                  htmlFor="care-task"
                  className="mb-2 block text-sm font-medium text-slate-700"
                >
                  Select pending task
                </label>

                <NativeSelect
                  id="care-task"
                  value={careTask}
                  onChange={(event) => setCareTask(event.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-white px-3 py-3 text-sm outline-none transition focus:border-teal-600 focus:ring-2 focus:ring-teal-600/10"
                >
                  <option value="">Choose a nursing task</option>
                  <option value="vitals">Record scheduled vitals</option>
                  <option value="medication">Administer medication</option>
                  <option value="round">Complete nursing round</option>
                  <option value="sample">Collect laboratory sample</option>
                </NativeSelect>

                <Button
                  onClick={completeTask}
                  className="mt-4 h-10 w-full gap-2 rounded-xl bg-[#116B70] font-medium hover:bg-[#0d565a]"
                >
                  <CheckCircle2 size={16} />
                  Complete Task
                </Button>

                <p className="mt-3 text-xs leading-5 text-slate-400">
                  Completion currently displays a demo confirmation only.
                </p>
              </div>
            </section>

            {/* Doctor orders */}
            <section className="overflow-hidden rounded-2xl border border-blue-200 bg-white shadow-sm">
              <div className="flex items-center gap-3 border-b border-blue-100 bg-blue-50 px-5 py-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-blue-700 shadow-sm">
                  <Stethoscope className="h-5 w-5" />
                </div>
                <div>
                  <h2 className="font-semibold text-blue-950">Doctor Orders</h2>
                  <p className="mt-1 text-xs text-blue-700">
                    Sample care instructions
                  </p>
                </div>
              </div>

              <div className="space-y-4 p-5">
                {[
                  "Monitor vitals every 4 hours",
                  "Continue cardiac medication as prescribed",
                  "ECG scheduled at 2:00 PM",
                  "Maintain fluid balance chart",
                ].map((order, index) => (
                  <div key={order} className="flex items-start gap-3">
                    <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-blue-50 text-xs font-semibold text-blue-700">
                      {index + 1}
                    </div>
                    <p className="text-sm leading-5 text-slate-700">{order}</p>
                  </div>
                ))}
              </div>
            </section>
          </div>
        </div>

        <p className="px-1 text-center text-xs leading-5 text-slate-400">
          Hospital OS · Nursing Workspace · Sample patient and medication data.
          This screen does not save to a live clinical record.
        </p>
      </div>
    </AppShell>
  );
}

function VitalInput({
  label,
  value,
  unit,
  onChange,
  placeholder,
}: {
  label: string;
  value: string;
  unit: string;
  onChange: (value: string) => void;
  placeholder: string;
}) {
  return (
    <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5 transition-colors focus-within:border-teal-300 focus-within:bg-white">
      <label className="block text-xs font-semibold text-slate-600">
        {label}
      </label>

      <div className="relative mt-2">
        <Input
          value={value}
          onChange={(event) => onChange(event.target.value)}
          placeholder={placeholder}
          aria-label={label}
          className="h-10 rounded-lg border-slate-200 bg-white pr-16 text-sm font-semibold text-slate-900 focus-visible:ring-teal-600"
        />

        <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-xs text-slate-400">
          {unit}
        </span>
      </div>
    </div>
  );
}

function Medication({
  medicine,
  schedule,
  color,
}: {
  medicine: string;
  schedule: string;
  color: "blue" | "violet" | "teal";
}) {
  const styles = {
    blue: "bg-blue-50 text-blue-700",
    violet: "bg-violet-50 text-violet-700",
    teal: "bg-teal-50 text-teal-700",
  };

  return (
    <div className="flex items-start gap-3 rounded-xl border border-slate-100 p-3.5 transition-colors hover:border-slate-200 hover:bg-slate-50/70">
      <div
        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${styles[color]}`}
      >
        <Pill className="h-4 w-4" />
      </div>
      <div className="min-w-0 flex-1">
        <p className="text-sm font-semibold text-slate-800">{medicine}</p>
        <p className="mt-1 text-xs text-slate-500">{schedule}</p>
      </div>
    </div>
  );
}