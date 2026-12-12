"use client";

import { useRouter } from "next/navigation";
import {
  Activity,
  ArrowLeft,
  CheckCircle2,
  ClipboardList,
  FileText,
  HeartPulse,
  Info,
  Pill,
  Save,
  ShieldCheck,
  Stethoscope,
  UserRound,
} from "lucide-react";
import { useState } from "react";

import AppShell from "@/components/layout/app-shell";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";

export default function ConsultationPage() {
  const router = useRouter();

  const [chiefComplaint, setChiefComplaint] = useState(
    "Headache and mild fever for the last two days.",
  );
  const [diagnosis, setDiagnosis] = useState("");
  const [notes, setNotes] = useState("");
  const [prescription, setPrescription] = useState("");

  function saveDraft() {
    alert("Draft saved in this demo.");
  }

  function completeConsultation() {
    if (!diagnosis.trim()) {
      alert("Please enter a diagnosis before completing the consultation.");
      return;
    }

    alert("Consultation completed successfully.");
    router.push("/opd");
  }

  return (
    <AppShell>
      <div className="mx-auto max-w-7xl space-y-6">
        {/* Back Navigation */}
        <Button
          onClick={() => router.push("/opd")}
          variant="ghost"
          className="h-9 gap-2 px-0 text-sm font-medium text-slate-600 hover:bg-transparent hover:text-teal-700"
        >
          <ArrowLeft size={17} />
          Back to OPD
        </Button>

        {/* Patient Header */}
        <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#10243B] via-[#173B55] to-[#116B70] p-6 text-white shadow-lg sm:p-8">
          <div className="absolute -right-16 -top-20 h-64 w-64 rounded-full border border-white/10" />
          <div className="absolute -right-4 -top-8 h-40 w-40 rounded-full border border-white/10" />

          <div className="relative z-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
            <div className="flex items-start gap-4">
              <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border border-white/15 bg-white/10">
                <UserRound size={32} strokeWidth={1.5} />
              </div>

              <div>
                <div className="mb-2 flex flex-wrap items-center gap-2">
                  <span className="text-xs font-medium uppercase tracking-wider text-teal-100">
                    Outpatient Department
                  </span>
                  <span className="rounded-full border border-blue-200/20 bg-blue-300/15 px-2.5 py-1 text-xs font-semibold text-blue-100">
                    OPD Consultation
                  </span>
                </div>

                <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
                  Anita Sharma
                </h1>

                <p className="mt-2 text-sm text-slate-200">
                  HOSP-2026-000125 · 42 years · Female
                </p>

                <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-slate-200">
                  <span className="flex items-center gap-2">
                    <Stethoscope size={15} />
                    General Medicine
                  </span>
                  <span className="flex items-center gap-2">
                    <UserRound size={15} />
                    Dr. Priya Rao
                  </span>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-4 rounded-2xl border border-white/15 bg-white/10 p-4 sm:min-w-48">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/10">
                <ClipboardList size={22} className="text-teal-100" />
              </div>
              <div>
                <p className="text-xs text-slate-300">Consultation token</p>
                <p className="mt-1 text-2xl font-bold">A01</p>
                <p className="mt-1 text-xs text-teal-100">
                  Consultation workspace
                </p>
              </div>
            </div>
          </div>

          <div className="relative z-10 mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-white/15 pt-5">
            <div className="flex items-center gap-2 text-sm text-slate-200">
              <Activity size={17} className="text-teal-200" />
              Record the assessment and treatment plan
            </div>

            <span className="inline-flex items-center gap-2 rounded-full border border-amber-200/20 bg-amber-300/10 px-3 py-1.5 text-xs font-medium text-amber-100">
              <span className="h-2 w-2 rounded-full bg-amber-300" />
              Consultation in progress
            </span>
          </div>
        </section>

        {/* Main Layout */}
        <div className="grid items-start gap-6 xl:grid-cols-[minmax(0,1.7fr)_minmax(300px,0.8fr)]">
          <div className="min-w-0 space-y-6">
            {/* Vitals */}
            <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
              <div className="flex items-center justify-between border-b border-slate-100 px-5 py-5 sm:px-6">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-rose-50 text-rose-600">
                    <HeartPulse size={21} />
                  </div>
                  <div>
                    <h2 className="text-lg font-bold text-slate-900">
                      Patient Vitals
                    </h2>
                    <p className="mt-0.5 text-sm text-slate-500">
                      Recorded observations
                    </p>
                  </div>
                </div>

                <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-500">
                  Demo data
                </span>
              </div>

              <div className="grid gap-3 p-5 sm:grid-cols-2 sm:p-6 xl:grid-cols-4">
                <Vital
                  label="Blood Pressure"
                  value="124/82"
                  unit="mmHg"
                  tone="blue"
                />
                <Vital
                  label="Pulse Rate"
                  value="78"
                  unit="bpm"
                  tone="rose"
                />
                <Vital
                  label="Temperature"
                  value="98.6"
                  unit="°F"
                  tone="amber"
                />
                <Vital
                  label="Oxygen Saturation"
                  value="98"
                  unit="%"
                  tone="teal"
                />
              </div>
            </section>

            {/* Clinical Assessment */}
            <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
              <div className="flex items-center gap-3 border-b border-slate-100 px-5 py-5 sm:px-6">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
                  <ClipboardList size={21} />
                </div>
                <div>
                  <h2 className="text-lg font-bold text-slate-900">
                    Clinical Assessment
                  </h2>
                  <p className="mt-0.5 text-sm text-slate-500">
                    Document the patient&apos;s presentation and findings
                  </p>
                </div>
              </div>

              <div className="space-y-5 p-5 sm:p-6">
                <FormField
                  label="Chief Complaint"
                  description="Primary reason for the visit"
                  required
                >
                  <Textarea
                    value={chiefComplaint}
                    onChange={(event) => setChiefComplaint(event.target.value)}
                    className="min-h-24 resize-y rounded-xl border-slate-200 bg-slate-50/50 p-3 text-sm leading-6 focus-visible:border-teal-600 focus-visible:ring-teal-600/20"
                    placeholder="Describe the patient's chief complaint..."
                  />
                </FormField>

                <FormField
                  label="Diagnosis"
                  description="Enter the clinician's assessment"
                  required
                >
                  <Textarea
                    value={diagnosis}
                    onChange={(event) => setDiagnosis(event.target.value)}
                    className="min-h-24 resize-y rounded-xl border-slate-200 bg-slate-50/50 p-3 text-sm leading-6 focus-visible:border-teal-600 focus-visible:ring-teal-600/20"
                    placeholder="Enter diagnosis..."
                  />
                </FormField>

                <FormField
                  label="Clinical Notes"
                  description="Examination findings, observations and plan"
                >
                  <Textarea
                    value={notes}
                    onChange={(event) => setNotes(event.target.value)}
                    className="min-h-32 resize-y rounded-xl border-slate-200 bg-slate-50/50 p-3 text-sm leading-6 focus-visible:border-teal-600 focus-visible:ring-teal-600/20"
                    placeholder="Enter examination findings and clinical notes..."
                  />
                </FormField>
              </div>
            </section>

            {/* Prescription */}
            <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
              <div className="flex items-center gap-3 border-b border-slate-100 px-5 py-5 sm:px-6">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-50 text-violet-700">
                  <Pill size={21} />
                </div>
                <div>
                  <h2 className="text-lg font-bold text-slate-900">
                    Prescription
                  </h2>
                  <p className="mt-0.5 text-sm text-slate-500">
                    Document prescribed medicines and instructions
                  </p>
                </div>
              </div>

              <div className="p-5 sm:p-6">
                <FormField
                  label="Medication Instructions"
                  description="Include medicine, dosage, frequency and duration as clinically prescribed"
                >
                  <Textarea
                    value={prescription}
                    onChange={(event) => setPrescription(event.target.value)}
                    className="min-h-36 resize-y rounded-xl border-slate-200 bg-slate-50/50 p-3 text-sm leading-6 focus-visible:border-teal-600 focus-visible:ring-teal-600/20"
                    placeholder={
                      "Medicine name:\nDosage:\nFrequency:\nDuration:\nAdditional instructions:"
                    }
                  />
                </FormField>

                <div className="mt-4 flex items-start gap-2 rounded-xl border border-amber-200 bg-amber-50 p-3">
                  <Info
                    size={17}
                    className="mt-0.5 shrink-0 text-amber-700"
                  />
                  <p className="text-xs leading-5 text-amber-900">
                    Prescription details must be reviewed and authorized by
                    the responsible clinician before being issued to a patient.
                  </p>
                </div>
              </div>
            </section>
          </div>

          {/* Right Sidebar */}
          <aside className="space-y-6">
            {/* Patient Summary */}
            <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
              <div className="flex items-center gap-3 border-b border-slate-100 px-5 py-5">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-teal-50 text-teal-700">
                  <FileText size={21} />
                </div>
                <div>
                  <h2 className="font-bold text-slate-900">
                    Patient Summary
                  </h2>
                  <p className="mt-0.5 text-xs text-slate-500">
                    Relevant patient history
                  </p>
                </div>
              </div>

              <div className="space-y-4 p-5">
                <SummaryRow label="Blood Group" value="O+" />
                <SummaryRow label="Allergies" value="No known allergies" />
                <SummaryRow label="Previous Visits" value="4" />
                <SummaryRow label="Last Visit" value="12 Aug 2026" />
              </div>
            </section>

            {/* Actions */}
            <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
              <div className="border-b border-slate-100 px-5 py-5">
                <h2 className="font-bold text-slate-900">
                  Consultation Actions
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                  Save your work or finish this visit
                </p>
              </div>

              <div className="space-y-3 p-5">
                <Button
                  onClick={saveDraft}
                  variant="outline"
                  className="h-11 w-full gap-2 border-slate-200 font-semibold text-slate-700 hover:bg-slate-50"
                >
                  <Save size={17} />
                  Save Draft
                </Button>

                <Button
                  onClick={completeConsultation}
                  className="h-11 w-full gap-2 bg-[#116B70] font-semibold text-white hover:bg-[#0D5559]"
                >
                  <CheckCircle2 size={17} />
                  Complete Consultation
                </Button>

                <p className="pt-1 text-center text-xs leading-5 text-slate-400">
                  Review the assessment and prescription before completing.
                </p>
              </div>
            </section>

            {/* Privacy Reminder */}
            <section className="rounded-2xl border border-teal-100 bg-teal-50/60 p-5">
              <div className="flex items-start gap-3">
                <ShieldCheck
                  size={20}
                  className="mt-0.5 shrink-0 text-teal-700"
                />
                <div>
                  <h3 className="text-sm font-bold text-slate-900">
                    Clinical documentation
                  </h3>
                  <p className="mt-1 text-xs leading-5 text-slate-600">
                    Ensure entries are accurate and complete. Patient records
                    should be handled according to hospital privacy policies.
                  </p>
                </div>
              </div>
            </section>
          </aside>
        </div>

        {/* Bottom Actions */}
        <div className="flex flex-col justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:flex-row sm:items-center sm:px-6">
          <p className="text-xs leading-5 text-slate-500">
            Demo workspace · Changes are not persisted to a backend.
          </p>

          <div className="flex flex-col gap-2 sm:flex-row">
            <Button
              variant="ghost"
              onClick={() => router.push("/opd")}
              className="text-slate-600"
            >
              Exit Consultation
            </Button>

            <Button
              onClick={completeConsultation}
              className="gap-2 bg-[#116B70] text-white hover:bg-[#0D5559]"
            >
              <CheckCircle2 size={16} />
              Complete Consultation
            </Button>
          </div>
        </div>
      </div>
    </AppShell>
  );
}

function Vital({
  label,
  value,
  unit,
  tone,
}: {
  label: string;
  value: string;
  unit: string;
  tone: "blue" | "rose" | "amber" | "teal";
}) {
  const tones = {
    blue: {
      icon: "bg-blue-50 text-blue-700",
      bar: "bg-blue-500",
    },
    rose: {
      icon: "bg-rose-50 text-rose-700",
      bar: "bg-rose-500",
    },
    amber: {
      icon: "bg-amber-50 text-amber-700",
      bar: "bg-amber-500",
    },
    teal: {
      icon: "bg-teal-50 text-teal-700",
      bar: "bg-teal-500",
    },
  };

  return (
    <div className="rounded-xl border border-slate-100 bg-white p-4 shadow-sm transition hover:border-slate-200">
      <div className="flex items-center justify-between gap-2">
        <p className="text-xs font-medium leading-5 text-slate-500">{label}</p>
        <span className={`h-2 w-2 shrink-0 rounded-full ${tones[tone].bar}`} />
      </div>

      <p className="mt-3 text-2xl font-bold tracking-tight text-slate-900">
        {value}
        <span className="ml-1 text-xs font-medium text-slate-500">{unit}</span>
      </p>

      <div className="mt-3 h-1 overflow-hidden rounded-full bg-slate-100">
        <div className={`h-full w-2/3 rounded-full ${tones[tone].bar}`} />
      </div>
    </div>
  );
}

function FormField({
  label,
  description,
  required = false,
  children,
}: {
  label: string;
  description: string;
  required?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div>
      <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
        <label className="text-sm font-semibold text-slate-800">
          {label}
          {required && <span className="ml-1 text-rose-600">*</span>}
        </label>
      </div>

      <p className="mb-2 text-xs leading-5 text-slate-500">{description}</p>
      {children}
    </div>
  );
}

function SummaryRow({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-start justify-between gap-4 border-b border-slate-100 pb-3 last:border-0 last:pb-0">
      <span className="text-sm text-slate-500">{label}</span>
      <span className="max-w-[60%] text-right text-sm font-semibold text-slate-800">
        {value}
      </span>
    </div>
  );
}