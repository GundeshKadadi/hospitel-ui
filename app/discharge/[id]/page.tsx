"use client";

import { Suspense, useEffect, useMemo, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  BedDouble,
  CheckCircle2,
  CircleAlert,
  ClipboardCheck,
  Clock3,
  FileCheck2,
  HeartPulse,
  ShieldCheck,
  Stethoscope,
  TriangleAlert,
  Wallet,
} from "lucide-react";

import AppShell from "@/components/layout/app-shell";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { apiUrl } from "@/lib/api";

type ChecklistItem = {
  key: string;
  label: string;
  owner: string;
  completed: boolean;
  description: string;
};

type AdmissionDetails = {
  id: string;
  admissionNumber: string;
  status: string;
  reason: string | null;
  notes: string | null;
  updatedAt: string;
  patient: { patientNumber: string; firstName: string; lastName: string };
  doctor: { firstName: string; lastName: string };
  bed: { bedNumber: string; ward: { name: string } };
};

const initialChecklist: ChecklistItem[] = [
  {
    key: "medical",
    label: "Medical Clearance",
    owner: "Doctor",
    completed: true,
    description: "Confirm the patient is clinically ready for discharge.",
  },
  {
    key: "summary",
    label: "Discharge Summary",
    owner: "Doctor",
    completed: true,
    description: "Finalize diagnosis, treatment, and follow-up instructions.",
  },
  {
    key: "nursing",
    label: "Nursing Clearance",
    owner: "Nursing",
    completed: true,
    description: "Complete nursing handover and patient education.",
  },
  {
    key: "pharmacy",
    label: "Pharmacy Clearance",
    owner: "Pharmacy",
    completed: true,
    description: "Verify discharge medicines and prescription readiness.",
  },
  {
    key: "billing",
    label: "Billing Clearance",
    owner: "Billing Desk",
    completed: false,
    description: "Finalize the bill and confirm outstanding payments.",
  },
  {
    key: "insurance",
    label: "Insurance Clearance",
    owner: "TPA Desk",
    completed: false,
    description: "Confirm insurer approval and required documentation.",
  },
];

const checklistIcons: Record<string, typeof CheckCircle2> = {
  medical: Stethoscope,
  summary: FileCheck2,
  nursing: HeartPulse,
  pharmacy: ClipboardCheck,
  billing: Wallet,
  insurance: ShieldCheck,
};

function DischargeDetailsContent() {
  const router = useRouter();
  const params = useParams<{ id: string }>();
  const admissionId = params.id;

  const [checklist, setChecklist] =
    useState<ChecklistItem[]>(initialChecklist);
  const [completed, setCompleted] = useState(false);
  const [admission, setAdmission] = useState<AdmissionDetails | null>(null);
  const [currentTimestamp, setCurrentTimestamp] = useState(0);

  useEffect(() => {
    let isCurrent = true;
    const frameId = window.requestAnimationFrame(() => {
      setCurrentTimestamp(Date.now());
    });
    void fetch(apiUrl(`/admissions/${encodeURIComponent(admissionId)}`), {
      cache: "no-store",
      credentials: "include",
    })
      .then(async (response) => {
        const result = await response.json();
        if (!response.ok || !result.success) {
          throw new Error(result.message || "Unable to load admission details.");
        }
        return result.data as AdmissionDetails;
      })
      .then((result) => {
        if (!isCurrent) return;
        setAdmission(result);
        setCompleted(result.status === "DISCHARGED");
        let clearances: Record<string, boolean> = {};
        try {
          clearances = result.notes ? JSON.parse(result.notes).clearances ?? {} : {};
        } catch {
          clearances = {};
        }
        setChecklist(
          initialChecklist.map((item) => ({
            ...item,
            completed: clearances[item.key] === true,
          })),
        );
      })
      .catch((error: unknown) => {
        console.error("Loading discharge details failed:", error);
      });

    return () => {
      isCurrent = false;
      window.cancelAnimationFrame(frameId);
    };
  }, [admissionId]);

  const completedCount = checklist.filter(
    (item) => item.completed,
  ).length;

  const pendingItems = checklist.filter(
    (item) => !item.completed,
  );

  const allClearancesComplete = pendingItems.length === 0;

  const progress = useMemo(
    () => Math.round((completedCount / checklist.length) * 100),
    [completedCount, checklist.length],
  );

  function getDischargeNotes(value: string | null) {
    if (!value) return "";
    try {
      return JSON.parse(value).dischargeNotes ?? value;
    } catch {
      return value;
    }
  }

  function toggleClearance(key: string) {
    if (completed || !admission) return;
    const nextChecklist = checklist.map((item) =>
      item.key === key ? { ...item, completed: !item.completed } : item,
    );
    setChecklist(nextChecklist);
    void fetch(apiUrl(`/admissions/${encodeURIComponent(admission.id)}/status`), {
      method: "PATCH",
      credentials: "include",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        status: "DISCHARGE_PENDING",
        reason: admission.reason ?? "",
        notes: getDischargeNotes(admission.notes),
        clearances: Object.fromEntries(
          nextChecklist.map((item) => [item.key, item.completed]),
        ),
      }),
    }).then(async (response) => {
      const result = await response.json();
      if (!response.ok || !result.success) {
        alert(result.message || "Unable to save discharge clearance.");
      } else {
        setAdmission(result.data as AdmissionDetails);
      }
    }).catch((error: unknown) => {
      alert(error instanceof Error ? error.message : "Unable to save discharge clearance.");
    });
  }

  async function completeDischarge() {
    if (!allClearancesComplete) {
      alert(
        "Complete all required clearances before completing discharge.",
      );
      return;
    }

    if (!admission) return;
    try {
      const response = await fetch(
        apiUrl(`/admissions/${encodeURIComponent(admission.id)}/status`),
        {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            status: "DISCHARGED",
            reason: admission.reason ?? "",
            notes: getDischargeNotes(admission.notes),
            clearances: Object.fromEntries(
              checklist.map((item) => [item.key, item.completed]),
            ),
          }),
        },
      );
      const result = await response.json();
      if (!response.ok || !result.success) {
        throw new Error(result.message || "Unable to complete discharge.");
      }
      setAdmission(result.data as AdmissionDetails);
      setCompleted(true);
      alert("Discharge completed successfully. The bed is now marked for cleaning.");
    } catch (error) {
      alert(error instanceof Error ? error.message : "Unable to complete discharge.");
    }
  }

  const waitingMinutes = admission
    ? Math.max(0, Math.floor((currentTimestamp - new Date(admission.updatedAt).getTime()) / 60_000))
    : 0;
  const waitingTime = waitingMinutes < 60
    ? `${waitingMinutes} min`
    : `${Math.floor(waitingMinutes / 60)}h ${waitingMinutes % 60}m`;

  return (
    <AppShell>
      <div className="mx-auto max-w-[1450px] space-y-6">
        {/* Back navigation */}
        <Button
          variant="ghost"
          className="-ml-3 gap-2 text-slate-600 hover:text-slate-950"
          onClick={() => router.push("/discharge")}
        >
          <ArrowLeft size={16} />
          Back to Discharges
        </Button>

        {/* Patient hero */}
        <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#10243B] via-[#153D54] to-[#116B70] p-6 text-white shadow-lg sm:p-8">
          <div className="pointer-events-none absolute -right-12 -top-16 h-64 w-64 rounded-full border border-white/10" />
          <div className="pointer-events-none absolute right-12 top-10 h-36 w-36 rounded-full border border-white/10" />
          <div className="pointer-events-none absolute bottom-0 right-40 h-28 w-28 rounded-full bg-teal-300/10 blur-2xl" />

          <div className="relative flex flex-col gap-6 xl:flex-row xl:items-start xl:justify-between">
            <div>
              <div className="mb-4 flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-semibold text-teal-100">
                  <ClipboardCheck size={14} />
                  DISCHARGE WORKFLOW
                </span>

                <Badge
                  className={
                    completed
                      ? "border border-emerald-300/30 bg-emerald-400/15 text-emerald-100 hover:bg-emerald-400/15"
                      : "border border-rose-300/30 bg-rose-400/15 text-rose-100 hover:bg-rose-400/15"
                  }
                >
                  {completed
                    ? "Completed"
                    : allClearancesComplete
                      ? "Ready for completion"
                      : "Clearance pending"}
                </Badge>
              </div>

              <p className="text-sm font-medium text-slate-300">
                {admission ? `DIS-${admission.admissionNumber}` : "Loading admission..."}
              </p>

              <h1 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
                {admission
                  ? `${admission.patient.firstName} ${admission.patient.lastName}`.trim()
                  : ""}
              </h1>

              <p className="mt-2 text-sm text-slate-300">
                Patient ID: {admission?.patient.patientNumber ?? "--"}
              </p>

              <div className="mt-5 flex flex-wrap gap-x-5 gap-y-3 text-sm text-slate-200">
                <span className="flex items-center gap-2">
                  <HeartPulse size={16} className="text-teal-300" />
                  {admission?.bed.ward.name ?? "--"}
                </span>
                <span className="flex items-center gap-2">
                  <BedDouble size={16} className="text-teal-300" />
                  Bed {admission?.bed.bedNumber ?? "--"}
                </span>
                <span className="flex items-center gap-2">
                  <Stethoscope size={16} className="text-teal-300" />
                  Dr {admission
                    ? `${admission.doctor.firstName} ${admission.doctor.lastName}`
                    : "--"}
                </span>
              </div>
            </div>

            <div className="w-full rounded-2xl border border-white/15 bg-white/10 p-5 backdrop-blur-sm xl:max-w-sm">
              <div className="flex items-center justify-between gap-3">
                <p className="text-sm text-slate-300">
                  Clearance progress
                </p>
                <span className="text-lg font-bold text-teal-200">
                  {progress}%
                </span>
              </div>

              <div
                className="mt-3 h-2.5 overflow-hidden rounded-full bg-white/15"
                role="progressbar"
                aria-label="Clearance progress"
                aria-valuenow={progress}
                aria-valuemin={0}
                aria-valuemax={100}
              >
                <div
                  className="h-full rounded-full bg-teal-300 transition-all"
                  style={{ width: `${progress}%` }}
                />
              </div>

              <p className="mt-3 text-sm text-slate-200">
                {completedCount} of {checklist.length} clearances completed
              </p>

              <div className="mt-4 border-t border-white/15 pt-4">
                <div className="flex items-center gap-2 text-sm">
                  {allClearancesComplete ? (
                    <CheckCircle2 size={17} className="text-teal-300" />
                  ) : (
                    <CircleAlert size={17} className="text-amber-300" />
                  )}
                  <span className="text-slate-200">
                    {allClearancesComplete
                      ? "All required clearances are complete"
                      : `${pendingItems.length} clearance${pendingItems.length === 1 ? "" : "s"} remaining`}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Status cards */}
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <MetricCard
            icon={Clock3}
            label="Waiting Time"
            value={completed ? "Completed" : waitingTime}
            description="Since discharge request"
            iconClass="bg-amber-50 text-amber-700"
          />

          <MetricCard
            icon={TriangleAlert}
            label="Current Blocker"
            value={
              completed
                ? "None"
                : pendingItems.length > 0
                  ? pendingItems[0].owner
                  : "None"
            }
            description={
              completed
                ? "Discharge marked complete"
                : pendingItems.length > 0
                  ? pendingItems[0].label
                  : "All clearances complete"
            }
            iconClass="bg-rose-50 text-rose-700"
          />

          <MetricCard
            icon={BedDouble}
            label="Assigned Bed"
            value={admission?.bed.bedNumber ?? "--"}
            description={completed ? "Marked for cleaning" : "Currently occupied"}
            iconClass="bg-blue-50 text-blue-700"
          />

          <MetricCard
            icon={Clock3}
            label="Expected Bed Release"
            value={completed ? "Initiated" : "After clearances"}
            description={
              completed
                ? "Cleaning workflow required"
                : "Estimated time · subject to clearance"
            }
            iconClass="bg-teal-50 text-teal-700"
          />
        </div>

        {/* Clearance workflow */}
        <Card className="overflow-hidden rounded-2xl border-slate-200/80 shadow-sm">
          <CardHeader className="border-b border-slate-100 px-5 py-5 sm:px-6">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <CardTitle className="text-lg font-bold text-slate-900">
                  Discharge Clearance Workflow
                </CardTitle>
                <p className="mt-1 text-sm text-slate-500">
                  Review each department&apos;s clearance before finalizing
                  discharge.
                </p>
              </div>

              <Badge
                variant="outline"
                className="w-fit rounded-full border-slate-200 bg-slate-50 px-3 py-1 text-slate-600"
              >
                {completedCount}/{checklist.length} complete
              </Badge>
            </div>
          </CardHeader>

          <CardContent className="space-y-3 p-5 sm:p-6">
            {checklist.map((item) => {
              const Icon = checklistIcons[item.key] ?? ClipboardCheck;

              return (
                <div
                  key={item.key}
                  className={`flex flex-col gap-4 rounded-2xl border p-4 transition-colors sm:flex-row sm:items-center sm:justify-between ${
                    item.completed
                      ? "border-emerald-200 bg-emerald-50/40"
                      : "border-amber-200 bg-amber-50/40"
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <div
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${
                        item.completed
                          ? "bg-emerald-100 text-emerald-700"
                          : "bg-amber-100 text-amber-700"
                      }`}
                    >
                      {item.completed ? (
                        <CheckCircle2 size={20} />
                      ) : (
                        <Icon size={20} />
                      )}
                    </div>

                    <div>
                      <p className="font-semibold text-slate-900">
                        {item.label}
                      </p>
                      <p className="mt-1 text-sm leading-5 text-slate-500">
                        {item.description}
                      </p>
                      <p className="mt-2 text-xs font-medium text-slate-500">
                        Responsible: {item.owner}
                      </p>
                    </div>
                  </div>

                  <div className="flex shrink-0 items-center gap-3 sm:justify-end">
                    <Badge
                      className={
                        item.completed
                          ? "border-0 bg-emerald-100 text-emerald-800 hover:bg-emerald-100"
                          : "border-0 bg-amber-100 text-amber-800 hover:bg-amber-100"
                      }
                    >
                      {item.completed ? "Completed" : "Pending"}
                    </Badge>

                    {!completed && (
                      <Button
                        size="sm"
                        variant={item.completed ? "outline" : "default"}
                        className={
                          item.completed
                            ? "rounded-lg"
                            : "rounded-lg bg-[#116B70] hover:bg-[#0D565A]"
                        }
                        onClick={() => toggleClearance(item.key)}
                      >
                        {item.completed ? "Undo" : "Mark complete"}
                      </Button>
                    )}
                  </div>
                </div>
              );
            })}
          </CardContent>
        </Card>

        {/* Capacity Intelligence */}
        <section className="overflow-hidden rounded-2xl border border-rose-200 bg-white shadow-sm">
          <div className="flex items-start gap-3 border-b border-rose-100 bg-rose-50/70 p-5 sm:p-6">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-rose-100 text-rose-700">
              <BedDouble size={22} />
            </div>

            <div>
              <h2 className="font-bold text-rose-950">
                Capacity Intelligence
              </h2>
              <p className="mt-1 text-sm leading-6 text-rose-800">
                {completed
                  ? "Discharge is complete. The bed requires cleaning and a readiness check before another admission."
                  : "This bed remains occupied until discharge is finalized and the bed turnover process is completed."}
              </p>
            </div>
          </div>

          <div className="grid gap-4 p-5 sm:grid-cols-3 sm:p-6">
            <div>
              <p className="text-sm text-slate-500">Current blocker</p>
              <p className="mt-1 font-semibold text-slate-900">
                {completed
                  ? "Discharge completed"
                  : pendingItems.length > 0
                    ? pendingItems[0].label
                    : "No pending clearances"}
              </p>
            </div>

            <div>
              <p className="text-sm text-slate-500">Bed waiting period</p>
              <p className="mt-1 font-semibold text-slate-900">
                {completed ? "Turnover pending" : waitingTime}
              </p>
            </div>

            <div>
              <p className="text-sm text-slate-500">Potential capacity impact</p>
              <p className="mt-1 font-semibold text-slate-900">
                {completed ? "0 occupied beds" : "1 occupied bed"}
              </p>
            </div>
          </div>
        </section>

        {/* Actions */}
        <div className="flex flex-col-reverse gap-3 border-t border-slate-200 pt-5 sm:flex-row sm:items-center sm:justify-between">
          <Button
            variant="outline"
            className="rounded-xl"
            onClick={() => router.push("/discharge")}
          >
            <ArrowLeft size={16} className="mr-2" />
            Back to Discharges
          </Button>

          <div className="flex flex-col gap-3 sm:flex-row">
            <Button
              variant="outline"
              className="rounded-xl"
              onClick={() => router.push("/billing")}
            >
              <Wallet size={16} className="mr-2" />
              Open Billing
              <ArrowRight size={14} className="ml-2" />
            </Button>

            <Button
              variant="outline"
              className="rounded-xl"
              onClick={() => router.push("/insurance")}
            >
              <ShieldCheck size={16} className="mr-2" />
              Open Insurance
              <ArrowRight size={14} className="ml-2" />
            </Button>

            <Button
              disabled={completed || !allClearancesComplete}
              className="rounded-xl bg-[#116B70] text-white hover:bg-[#0D565A]"
              onClick={completeDischarge}
            >
              <CheckCircle2 size={16} className="mr-2" />
              {completed ? "Discharge Completed" : "Complete Discharge"}
            </Button>
          </div>
        </div>

        {!completed && !allClearancesComplete && (
          <p className="text-right text-xs text-slate-500">
            Complete all {pendingItems.length} remaining clearance
            {pendingItems.length === 1 ? "" : "s"} to enable discharge
            completion.
          </p>
        )}

        <p className="text-center text-xs text-slate-400">
          Clearance updates are saved to the admission record and bed status is
          synchronized when discharge is completed.
        </p>
      </div>
    </AppShell>
  );
}

function MetricCard({
  icon: Icon,
  label,
  value,
  description,
  iconClass,
}: {
  icon: typeof Clock3;
  label: string;
  value: string;
  description: string;
  iconClass: string;
}) {
  return (
    <Card className="rounded-2xl border-slate-200/80 shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md">
      <CardContent className="p-5">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-sm font-medium text-slate-500">{label}</p>
            <p className="mt-2 text-xl font-bold tracking-tight text-slate-900">
              {value}
            </p>
          </div>

          <div
            className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${iconClass}`}
          >
            <Icon size={21} />
          </div>
        </div>

        <p className="mt-3 text-xs leading-5 text-slate-500">{description}</p>
      </CardContent>
    </Card>
  );
}

export default function DischargeDetailsPage() {
  return (
    <Suspense fallback={null}>
      <DischargeDetailsContent />
    </Suspense>
  );
}