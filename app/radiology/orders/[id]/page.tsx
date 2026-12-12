"use client";

import AppShell from "@/components/layout/app-shell";
import {
  ArrowLeft,
  Check,
  CheckCircle2,
  Clock3,
  FileText,
  Info,
  ScanLine,
  ShieldCheck,
  Stethoscope,
  UserRound,
} from "lucide-react";
import { Suspense, useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";

import { Button } from "@/components/ui/button";
import { NativeSelect } from "@/components/ui/native-select";
import { Textarea } from "@/components/ui/textarea";
import { apiRequest } from "@/lib/api";
import { updateModuleRecord } from "@/lib/module-records";

const workflow = [
  "ORDERED",
  "SCHEDULED",
  "IN_PROGRESS",
  "REPORT_PENDING",
  "COMPLETED",
];

const workflowLabels: Record<string, string> = {
  ORDERED: "Order placed",
  SCHEDULED: "Scheduled",
  IN_PROGRESS: "Imaging in progress",
  REPORT_PENDING: "Report pending",
  COMPLETED: "Completed",
};

function RadiologyOrderDetailsContent() {
  const router = useRouter();
  const params = useParams<{ id: string }>();
  const orderId = params.id;

  const [status, setStatus] = useState("ORDERED");
  const [savedStatus, setSavedStatus] = useState("ORDERED");
  const [report, setReport] = useState("");
  const [savedReport, setSavedReport] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    void apiRequest<{ success: boolean; data: { status: string; data: Record<string, unknown> } }>(
      `/radiology/${encodeURIComponent(orderId)}`,
    )
      .then(({ data }) => {
        const nextStatus = typeof data.data.status === "string" ? data.data.status : data.status;
        const nextReport = typeof data.data.report === "string" ? data.data.report : "";
        setStatus(nextStatus);
        setSavedStatus(nextStatus);
        setReport(nextReport);
        setSavedReport(nextReport);
      })
      .catch((error: unknown) => {
        console.error("Loading radiology order failed:", error);
      });
  }, [orderId]);

  const currentIndex = workflow.indexOf(status);

  const updateStatus = async () => {
    setSaving(true);
    try {
      await updateModuleRecord("radiology", orderId, { status, data: { status } });
      setSavedStatus(status);
      alert(`Radiology status updated to ${workflowLabels[status] ?? status}.`);
    } catch (error) {
      alert(error instanceof Error ? error.message : "Unable to update radiology status.");
    } finally {
      setSaving(false);
    }
  };

  const saveReport = async () => {
    setSaving(true);
    try {
      await updateModuleRecord("radiology", orderId, { data: { report } });
      setSavedReport(report);
      alert("Radiology report saved successfully.");
    } catch (error) {
      alert(error instanceof Error ? error.message : "Unable to save radiology report.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <AppShell>
      <div className="space-y-6">
        {/* Navigation */}
        <Button
          onClick={() => router.push("/radiology")}
          variant="ghost"
          className="h-9 gap-2 px-0 text-sm font-medium text-slate-500 hover:bg-transparent hover:text-[#116B70]"
        >
          <ArrowLeft size={17} />
          Back to Radiology
        </Button>

        {/* Page hero */}
        <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#10243B] via-[#15364B] to-[#116B70] p-6 text-white shadow-lg sm:p-8">
          <div className="pointer-events-none absolute -right-12 -top-16 h-60 w-60 rounded-full border border-white/10" />
          <div className="pointer-events-none absolute right-10 top-6 h-36 w-36 rounded-full border border-white/10" />

          <div className="relative flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex items-start gap-4">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-white/15 bg-white/10 text-teal-100">
                <ScanLine size={27} />
              </div>

              <div className="min-w-0">
                <div className="mb-3 flex flex-wrap items-center gap-2">
                  <span className="rounded-full border border-white/15 bg-white/10 px-3 py-1 text-xs font-medium text-teal-50">
                    Radiology order
                  </span>

                  <span className="rounded-full bg-amber-400/15 px-3 py-1 text-xs font-semibold text-amber-200">
                    {workflowLabels[status]}
                  </span>
                </div>

                <h1 className="break-words text-2xl font-bold tracking-tight sm:text-3xl">
                  RAD-2026-00201
                </h1>

                <p className="mt-2 text-sm text-slate-200">
                  Chest X-Ray <span className="mx-2 text-white/40">/</span>
                  Rajesh Kumar
                </p>

                <p className="mt-3 max-w-xl text-sm leading-6 text-slate-300">
                  Review the imaging workflow, maintain the examination
                  report, and verify the order status.
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3 rounded-2xl border border-white/15 bg-white/10 p-4">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/10 text-teal-100">
                <Clock3 size={22} />
              </div>
              <div>
                <p className="text-xs text-slate-300">Current workflow stage</p>
                <p className="mt-1 text-sm font-semibold text-white">
                  {workflowLabels[status]}
                </p>
                <p className="mt-1 text-xs text-slate-300">
                  Step {currentIndex + 1} of {workflow.length}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Patient information */}
        <section className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm">
          <div className="flex items-center gap-3 border-b border-slate-100 px-5 py-4 sm:px-6">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-teal-50 text-[#116B70]">
              <UserRound size={20} />
            </div>
            <div>
              <h2 className="text-base font-bold text-slate-900">
                Patient Information
              </h2>
              <p className="mt-1 text-xs text-slate-500">
                Patient and referring clinician details
              </p>
            </div>
          </div>

          <div className="grid gap-5 p-5 sm:grid-cols-2 sm:p-6 lg:grid-cols-4">
            <PatientDetail
              label="Patient name"
              value="Rajesh Kumar"
              detail="Registered patient"
            />
            <PatientDetail
              label="UHID"
              value="HOSP-2026-000124"
              detail="Unique hospital identifier"
            />
            <PatientDetail
              label="Referring doctor"
              value="Dr Arjun Mehta"
              detail="Cardiology"
            />
            <PatientDetail
              label="Imaging study"
              value="Chest X-Ray"
              detail="Diagnostic radiology"
            />
          </div>
        </section>

        {/* Imaging workflow */}
        <section className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm sm:p-6">
          <SectionHeader
            icon={<CheckCircle2 size={20} />}
            title="Imaging Workflow"
            description="Track the order from placement through report completion."
          />

          <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {workflow.map((step, index) => {
              const completed = index < currentIndex;
              const active = index === currentIndex;

              return (
                <div
                  key={step}
                  className={`relative rounded-xl border p-4 transition-colors ${
                    completed
                      ? "border-teal-200 bg-teal-50/70"
                      : active
                        ? "border-[#116B70] bg-[#116B70]/5 ring-1 ring-[#116B70]/10"
                        : "border-slate-200 bg-slate-50/60"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`flex h-8 w-8 items-center justify-center rounded-lg ${
                        completed
                          ? "bg-teal-100 text-teal-800"
                          : active
                            ? "bg-[#116B70] text-white"
                            : "bg-slate-100 text-slate-400"
                      }`}
                    >
                      {completed ? (
                        <Check size={16} />
                      ) : (
                        <span className="text-xs font-bold">{index + 1}</span>
                      )}
                    </span>

                    {active && (
                      <span className="rounded-full bg-teal-100 px-2 py-1 text-[10px] font-bold uppercase tracking-wide text-teal-800">
                        Current
                      </span>
                    )}
                  </div>

                  <p className="mt-4 text-sm font-semibold leading-5 text-slate-900">
                    {workflowLabels[step]}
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

          <div className="mt-6 rounded-xl border border-slate-200 bg-slate-50/70 p-4">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
              <div className="w-full lg:max-w-sm">
                <label
                  htmlFor="radiology-status"
                  className="mb-2 block text-sm font-semibold text-slate-700"
                >
                  Update order status
                </label>

                <NativeSelect
                  id="radiology-status"
                  className="input w-full"
                  value={status}
                  onChange={(event) => setStatus(event.target.value)}
                >
                  {workflow.map((item) => (
                    <option key={item} value={item}>
                      {workflowLabels[item]}
                    </option>
                  ))}
                </NativeSelect>

                {status !== savedStatus && (
                  <p className="mt-2 text-xs text-amber-700">
                    You have an unsaved status change.
                  </p>
                )}
              </div>

              <Button
                onClick={updateStatus}
                disabled={saving}
                className="h-10 gap-2 bg-[#116B70] px-5 text-sm font-semibold text-white hover:bg-[#0D5559]"
              >
                <CheckCircle2 size={16} />
                Save Status
              </Button>
            </div>
          </div>
        </section>

        {/* Radiology report */}
        <section className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm">
          <div className="flex flex-col gap-3 border-b border-slate-100 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
            <SectionHeader
              icon={<FileText size={20} />}
              title="Radiology Report"
              description="Record the findings and diagnostic impression."
            />

            <span className="inline-flex w-fit items-center gap-1.5 rounded-full border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-600">
              <FileText size={13} />
              Report editor
            </span>
          </div>

          <div className="space-y-5 p-5 sm:p-6">
            <div className="rounded-xl border border-blue-100 bg-blue-50/70 p-4">
              <div className="flex items-start gap-3">
                <Info
                  size={18}
                  className="mt-0.5 shrink-0 text-blue-700"
                />
                <p className="text-sm leading-6 text-blue-900">
                  Ensure the findings and impression are reviewed by an
                  authorised radiologist before the report is finalised.
                </p>
              </div>
            </div>

            <div>
              <label
                htmlFor="radiology-report"
                className="mb-2 block text-sm font-semibold text-slate-700"
              >
                Findings and impression
              </label>

              <Textarea
                id="radiology-report"
                value={report}
                onChange={(event) => setReport(event.target.value)}
                className="input min-h-48 resize-y leading-6"
                placeholder="Enter imaging findings, observations, and diagnostic impression..."
              />

              <div className="mt-2 flex items-center justify-between gap-3 text-xs text-slate-400">
                <span>{report.length} characters</span>
                <span>
                  {report !== savedReport ? "Unsaved changes" : "No unsaved changes"}
                </span>
              </div>
            </div>

            <div className="flex flex-col-reverse gap-3 border-t border-slate-100 pt-5 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-start gap-2 text-xs leading-5 text-slate-500">
                <ShieldCheck
                  size={16}
                  className="mt-0.5 shrink-0 text-teal-700"
                />
                <span>
                  Verify the report and patient identity before final approval.
                </span>
              </div>

              <Button
                onClick={saveReport}
                disabled={saving}
                className="h-10 gap-2 bg-[#116B70] px-5 text-sm font-semibold text-white hover:bg-[#0D5559]"
              >
                <FileText size={16} />
                Save Report
              </Button>
            </div>
          </div>
        </section>

        <div className="flex items-start gap-2 px-1 text-xs leading-5 text-slate-400">
          <Stethoscope size={15} className="mt-0.5 shrink-0" />
          <p>
            Demonstration screen. Status and report changes are held in local
            component state and are not persisted to a backend.
          </p>
        </div>
      </div>
    </AppShell>
  );
}

function SectionHeader({
  icon,
  title,
  description,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
}) {
  return (
    <div className="flex items-start gap-3">
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-teal-50 text-[#116B70]">
        {icon}
      </div>
      <div>
        <h2 className="text-base font-bold text-slate-900">{title}</h2>
        <p className="mt-1 text-sm leading-5 text-slate-500">{description}</p>
      </div>
    </div>
  );
}

function PatientDetail({
  label,
  value,
  detail,
}: {
  label: string;
  value: string;
  detail: string;
}) {
  return (
    <div className="min-w-0">
      <p className="text-xs font-medium uppercase tracking-wide text-slate-400">
        {label}
      </p>
      <p className="mt-2 break-words text-sm font-semibold text-slate-900">
        {value}
      </p>
      <p className="mt-1 text-xs text-slate-500">{detail}</p>
    </div>
  );
}

export default function RadiologyOrderDetailsPage() {
  return (
    <Suspense fallback={null}>
      <RadiologyOrderDetailsContent />
    </Suspense>
  );
}