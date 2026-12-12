"use client";

import {
  Activity,
  AlertTriangle,
  ArrowLeft,
  Check,
  CheckCircle2,
  Clock3,
  FileText,
  HeartPulse,
  Save,
  ShieldCheck,
  Stethoscope,
} from "lucide-react";
import { useRouter } from "next/navigation";
import { useParams } from "next/navigation";
import { Suspense, useEffect, useState } from "react";
import type { LucideIcon } from "lucide-react";

import AppShell from "@/components/layout/app-shell";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { NativeSelect } from "@/components/ui/native-select";
import { Textarea } from "@/components/ui/textarea";
import { apiRequest } from "@/lib/api";
import { updateModuleRecord } from "@/lib/module-records";

const workflow = [
  { key: "SCHEDULED", label: "Surgery Scheduled" },
  { key: "PREPARATION", label: "Patient Preparation" },
  { key: "IN_PROGRESS", label: "Surgery In Progress" },
  { key: "RECOVERY", label: "Recovery" },
  { key: "COMPLETED", label: "Surgery Completed" },
];

const initialTimes = {
  patientReady: "08:42 AM",
  otReady: "08:50 AM",
  surgeryStarted: "09:05 AM",
  surgeryCompleted: "",
  recoveryStarted: "",
};

type TimeKey = keyof typeof initialTimes;

const timeFields: { key: TimeKey; label: string }[] = [
  { key: "patientReady", label: "Patient Ready" },
  { key: "otReady", label: "OT Ready" },
  { key: "surgeryStarted", label: "Surgery Started" },
  { key: "surgeryCompleted", label: "Surgery Completed" },
  { key: "recoveryStarted", label: "Recovery Started" },
];

function SurgeryDetailContent() {
  const router = useRouter();
  const params = useParams<{ id: string }>();
  const surgeryId = params.id;

  const [status, setStatus] = useState("IN_PROGRESS");
  const [savedStatus, setSavedStatus] = useState("IN_PROGRESS");
  const [times, setTimes] = useState(initialTimes);
  const [savedTimes, setSavedTimes] = useState(initialTimes);
  const [saving, setSaving] = useState(false);
  const [notes, setNotes] = useState(
    "Patient tolerated the procedure well.",
  );
  const [savedNotes, setSavedNotes] = useState(
    "Patient tolerated the procedure well.",
  );

  useEffect(() => {
    void apiRequest<{ success: boolean; data: { status: string; data: Record<string, unknown> } }>(
      `/ot/${encodeURIComponent(surgeryId)}`,
    )
      .then(({ data }) => {
        const currentStatus = typeof data.data.status === "string" ? data.data.status : data.status;
        const currentTimes = data.data.times && typeof data.data.times === "object"
          ? { ...initialTimes, ...data.data.times as typeof initialTimes }
          : initialTimes;
        const currentNotes = typeof data.data.notes === "string" ? data.data.notes : "";
        setStatus(currentStatus);
        setSavedStatus(currentStatus);
        setTimes(currentTimes);
        setSavedTimes(currentTimes);
        setNotes(currentNotes);
        setSavedNotes(currentNotes);
      })
      .catch((error: unknown) => {
        console.error("Loading surgery record failed:", error);
      });
  }, [surgeryId]);

  const currentIndex = workflow.findIndex(
    (item) => item.key === status,
  );

  const updateStatus = async () => {
    setSaving(true);
    try {
      await updateModuleRecord("ot", surgeryId, { status, data: { status } });
      setSavedStatus(status);
      alert(`Surgery status updated to ${workflow.find((item) => item.key === status)?.label ?? status}.`);
    } catch (error) {
      alert(error instanceof Error ? error.message : "Unable to update surgery status.");
    } finally {
      setSaving(false);
    }
  };

  const saveTime = async (field: TimeKey) => {
    if (!times[field].trim()) {
      alert("Please enter a time before saving.");
      return;
    }

    const updatedTimes = { ...savedTimes, [field]: times[field] };
    try {
      await updateModuleRecord("ot", surgeryId, { data: { times: updatedTimes } });
      setSavedTimes(updatedTimes);
      alert(`${timeFields.find((item) => item.key === field)?.label} time saved.`);
    } catch (error) {
      alert(error instanceof Error ? error.message : "Unable to save surgery time.");
    }
  };

  const saveNotes = async () => {
    try {
      await updateModuleRecord("ot", surgeryId, { data: { notes } });
      setSavedNotes(notes);
      alert("Surgical notes saved.");
    } catch (error) {
      alert(error instanceof Error ? error.message : "Unable to save surgical notes.");
    }
  };

  const statusChanged = status !== savedStatus;
  const notesChanged = notes !== savedNotes;

  return (
    <AppShell>
      <div className="space-y-6">
        {/* Back navigation */}
        <Button
          onClick={() => router.push("/ot")}
          variant="ghost"
          className="h-9 gap-2 px-0 text-sm font-medium text-slate-500 hover:bg-transparent hover:text-[#116B70]"
        >
          <ArrowLeft size={17} />
          Back to Operation Theatre
        </Button>

        {/* Surgery hero */}
        <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#10243B] via-[#15364B] to-[#116B70] p-6 text-white shadow-lg sm:p-8">
          <div className="pointer-events-none absolute -right-12 -top-16 h-60 w-60 rounded-full border border-white/10" />
          <div className="pointer-events-none absolute right-10 top-6 h-36 w-36 rounded-full border border-white/10" />

          <div className="relative flex flex-col gap-6 xl:flex-row xl:items-center xl:justify-between">
            <div className="flex items-start gap-4">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-white/15 bg-white/10 text-teal-100">
                <HeartPulse size={27} />
              </div>

              <div className="min-w-0">
                <div className="mb-3 flex flex-wrap items-center gap-2">
                  <span className="rounded-full border border-white/15 bg-white/10 px-3 py-1 text-xs font-medium text-teal-50">
                    Operation Theatre
                  </span>
                  <span className="rounded-full bg-blue-400/15 px-3 py-1 text-xs font-semibold text-blue-100">
                    OT-2026-001
                  </span>
                </div>

                <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
                  Coronary Angioplasty
                </h1>

                <p className="mt-2 text-sm text-slate-200">
                  Rajesh Kumar
                  <span className="mx-2 text-white/40">/</span>
                  HOSP-2026-000124
                </p>

                <p className="mt-3 max-w-xl text-sm leading-6 text-slate-300">
                  Monitor surgical progress, record key theatre timings, and
                  maintain procedural notes for the care team.
                </p>
              </div>
            </div>

            <div className="w-full rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur-sm xl:max-w-xs">
              <label
                htmlFor="surgery-status"
                className="mb-2 block text-xs font-medium text-slate-200"
              >
                Current surgery status
              </label>

              <NativeSelect
                id="surgery-status"
                value={status}
                onChange={(event) => setStatus(event.target.value)}
                className="input w-full border-white/20 bg-white text-slate-900"
              >
                {workflow.map((item) => (
                  <option key={item.key} value={item.key}>
                    {item.label}
                  </option>
                ))}
              </NativeSelect>

              <div className="mt-3 flex items-center justify-between gap-3">
                <span className="text-xs text-slate-300">
                  {statusChanged ? "Unsaved status change" : "Status selected"}
                </span>

                <Button
                  onClick={updateStatus}
                  disabled={!statusChanged || saving}
                  className="h-8 gap-1.5 bg-white px-3 text-xs font-semibold text-[#10243B] hover:bg-teal-50"
                >
                  <Save size={14} />
                  Save status
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Key details */}
        <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <InfoCard
            icon={Stethoscope}
            title="Operating surgeon"
            value="Dr Arjun Mehta"
            detail="Responsible clinician"
          />
          <InfoCard
            icon={Activity}
            title="Operating theatre"
            value="OT-01"
            detail="Assigned room"
          />
          <InfoCard
            icon={Clock3}
            title="Scheduled start"
            value="09:00 AM"
            detail="Planned procedure time"
          />
          <InfoCard
            icon={HeartPulse}
            title="Expected duration"
            value="2 hours"
            detail="Estimated theatre time"
          />
        </section>

        {/* Workflow */}
        <section className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm sm:p-6">
          <SectionHeading
            icon={CheckCircle2}
            title="Surgery Workflow"
            description="Track the procedure from scheduling through recovery and completion."
          />

          <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {workflow.map((item, index) => {
              const completed = index < currentIndex;
              const active = index === currentIndex;

              return (
                <div
                  key={item.key}
                  className={`rounded-xl border p-4 transition-colors ${
                    completed
                      ? "border-teal-200 bg-teal-50/70"
                      : active
                        ? "border-[#116B70] bg-[#116B70]/5 ring-1 ring-[#116B70]/10"
                        : "border-slate-200 bg-slate-50/60"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <div
                      className={`flex h-9 w-9 items-center justify-center rounded-xl ${
                        completed
                          ? "bg-teal-100 text-teal-800"
                          : active
                            ? "bg-[#116B70] text-white"
                            : "bg-slate-100 text-slate-400"
                      }`}
                    >
                      {completed ? (
                        <Check size={17} />
                      ) : (
                        <span className="text-xs font-bold">{index + 1}</span>
                      )}
                    </div>

                    {active && (
                      <span className="rounded-full bg-teal-100 px-2 py-1 text-[10px] font-bold uppercase tracking-wide text-teal-800">
                        Current
                      </span>
                    )}
                  </div>

                  <p className="mt-4 text-sm font-semibold leading-5 text-slate-900">
                    {item.label}
                  </p>

                  <p className="mt-1 text-xs text-slate-500">
                    {completed
                      ? "Previous stage"
                      : active
                        ? "Selected stage"
                        : "Upcoming stage"}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        {/* OT timings */}
        <section className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm sm:p-6">
          <SectionHeading
            icon={Clock3}
            title="OT Timing & Milestones"
            description="Record actual timestamps to help measure theatre readiness and turnaround."
          />

          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {timeFields.map((field, index) => (
              <TimeField
                key={field.key}
                label={field.label}
                value={times[field.key]}
                savedValue={savedTimes[field.key]}
                index={index + 1}
                onChange={(value) =>
                  setTimes((previous) => ({
                    ...previous,
                    [field.key]: value,
                  }))
                }
                onSave={() => saveTime(field.key)}
              />
            ))}
          </div>

          <div className="mt-5 flex items-start gap-2 rounded-xl border border-slate-200 bg-slate-50 p-4">
            <Clock3 size={16} className="mt-0.5 shrink-0 text-slate-500" />
            <p className="text-xs leading-5 text-slate-500">
              Use the hospital&apos;s standard time format consistently.
              Accurate timestamps support operational reporting; they should
              reflect actual events rather than estimates.
            </p>
          </div>
        </section>

        {/* Surgical notes */}
        <section className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm">
          <div className="border-b border-slate-100 p-5 sm:p-6">
            <SectionHeading
              icon={FileText}
              title="Surgical Notes"
              description="Document procedural observations and relevant handover details."
            />
          </div>

          <div className="p-5 sm:p-6">
            <label
              htmlFor="surgical-notes"
              className="mb-2 block text-sm font-semibold text-slate-700"
            >
              Clinical notes
            </label>

            <Textarea
              id="surgical-notes"
              value={notes}
              onChange={(event) => setNotes(event.target.value)}
              rows={5}
              className="input min-h-36 resize-y leading-6"
              placeholder="Enter surgical notes and handover information..."
            />

            <div className="mt-2 flex items-center justify-between gap-3 text-xs text-slate-400">
              <span>{notes.length} characters</span>
              <span>
                {notesChanged ? "Unsaved changes" : "No unsaved changes"}
              </span>
            </div>

            <div className="mt-5 flex flex-col gap-3 border-t border-slate-100 pt-5 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-start gap-2 text-xs leading-5 text-slate-500">
                <ShieldCheck
                  size={16}
                  className="mt-0.5 shrink-0 text-teal-700"
                />
                <span>
                  Record factual clinical observations and follow hospital
                  documentation policy.
                </span>
              </div>

              <Button
                onClick={saveNotes}
                disabled={!notesChanged}
                className="h-10 gap-2 bg-[#116B70] px-5 text-sm font-semibold text-white hover:bg-[#0D5559]"
              >
                <Save size={16} />
                Save Notes
              </Button>
            </div>
          </div>
        </section>

        {/* Capacity intelligence */}
        <section className="overflow-hidden rounded-2xl border border-amber-200 bg-white shadow-sm">
          <div className="flex items-start gap-3 border-l-4 border-amber-400 bg-amber-50/70 p-5 sm:p-6">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-100 text-amber-700">
              <AlertTriangle size={21} />
            </div>

            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="text-base font-bold text-amber-950">
                  Capacity Intelligence
                </h2>
                <span className="rounded-full border border-amber-200 bg-white px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-amber-800">
                  Delay alert
                </span>
              </div>

              <p className="mt-2 text-sm leading-6 text-amber-900/80">
                Patient readiness is reported as 18 minutes behind the
                scheduled OT preparation time. Review the readiness timeline
                and actual timestamps to understand the delay and its
                potential impact on theatre turnaround.
              </p>

              <div className="mt-4 grid gap-3 sm:grid-cols-3">
                <DelayMetric label="Reported delay" value="18 min" />
                <DelayMetric label="Scheduled start" value="09:00 AM" />
                <DelayMetric label="Assigned theatre" value="OT-01" />
              </div>

              <p className="mt-4 text-xs leading-5 text-amber-800/80">
                Demonstration alert: this delay is static sample data and is
                not calculated from the entered timestamps.
              </p>
            </div>
          </div>
        </section>

        <div className="flex items-start gap-2 px-1 text-xs leading-5 text-slate-400">
          <ShieldCheck size={15} className="mt-0.5 shrink-0 text-teal-700" />
          <p>
            Demonstration screen. Changes are held in local component state
            and are not persisted to a backend. Follow clinical governance
            procedures for actual surgical records.
          </p>
        </div>
      </div>
    </AppShell>
  );
}

function SectionHeading({
  icon: Icon,
  title,
  description,
}: {
  icon: LucideIcon;
  title: string;
  description: string;
}) {
  return (
    <div className="flex items-start gap-3">
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-teal-50 text-[#116B70]">
        <Icon size={20} />
      </div>

      <div>
        <h2 className="text-base font-bold text-slate-900">{title}</h2>
        <p className="mt-1 text-sm leading-5 text-slate-500">{description}</p>
      </div>
    </div>
  );
}

function InfoCard({
  icon: Icon,
  title,
  value,
  detail,
}: {
  icon: LucideIcon;
  title: string;
  value: string;
  detail: string;
}) {
  return (
    <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm transition-shadow hover:shadow-md">
      <div className="flex items-center justify-between">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-teal-50 text-[#116B70]">
          <Icon size={19} />
        </div>
        <Activity size={16} className="text-slate-300" />
      </div>

      <p className="mt-4 text-xs font-medium uppercase tracking-wide text-slate-400">
        {title}
      </p>

      <p className="mt-1 text-base font-bold text-slate-900">{value}</p>
      <p className="mt-1 text-xs text-slate-500">{detail}</p>
    </div>
  );
}

function TimeField({
  label,
  value,
  savedValue,
  index,
  onChange,
  onSave,
}: {
  label: string;
  value: string;
  savedValue: string;
  index: number;
  onChange: (value: string) => void;
  onSave: () => void;
}) {
  const changed = value !== savedValue;

  return (
    <div className="rounded-xl border border-slate-200 p-4 transition-colors hover:border-slate-300">
      <div className="mb-3 flex items-center justify-between gap-3">
        <label className="text-sm font-semibold text-slate-700">
          {label}
        </label>

        <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-slate-100 text-[11px] font-bold text-slate-500">
          {index.toString().padStart(2, "0")}
        </span>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row">
        <Input
          value={value}
          onChange={(event) => onChange(event.target.value)}
          className="input min-w-0 flex-1"
          placeholder="09:00 AM"
          aria-label={label}
        />

        <Button
          type="button"
          onClick={onSave}
          disabled={!changed}
          variant="outline"
          className="h-10 gap-2 border-slate-200 px-4 text-sm font-medium hover:border-teal-200 hover:bg-teal-50 hover:text-[#116B70]"
        >
          {changed ? <Save size={15} /> : <CheckCircle2 size={15} />}
          {changed ? "Save time" : "Saved"}
        </Button>
      </div>
    </div>
  );
}

function DelayMetric({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  return (
    <div className="rounded-xl border border-amber-200/80 bg-white p-3">
      <p className="text-xs text-slate-500">{label}</p>
      <p className="mt-1 text-sm font-bold text-slate-900">{value}</p>
    </div>
  );
}

export default function SurgeryDetailPage() {
  return (
    <Suspense fallback={null}>
      <SurgeryDetailContent />
    </Suspense>
  );
}