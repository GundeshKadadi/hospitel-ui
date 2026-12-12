"use client";

import { Suspense, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import {
  ArrowLeft,
  CheckCircle2,
  ClipboardCheck,
  Clock3,
  FileText,
  FlaskConical,
  Info,
  Save,
  ShieldCheck,
  TestTube,
  UserRound,
} from "lucide-react";
import { useState } from "react";
import type { ReactNode } from "react";

import AppShell from "@/components/layout/app-shell";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { NativeSelect } from "@/components/ui/native-select";
import { apiRequest } from "@/lib/api";
import { updateModuleRecord } from "@/lib/module-records";

const statusLabels: Record<string, string> = {
  ORDERED: "Ordered",
  SAMPLE_COLLECTED: "Sample Collected",
  PROCESSING: "Processing",
  RESULT_READY: "Result Ready",
  COMPLETED: "Completed",
};

function LabOrderDetailsContent() {
  const router = useRouter();
  const params = useParams<{ id: string }>();
  const orderId = params.id;

  const [status, setStatus] = useState("SAMPLE_COLLECTED");
  const [saving, setSaving] = useState(false);
  const [results, setResults] = useState({
    hemoglobin: "",
    wbc: "",
    platelets: "",
    troponin: "",
  });

  useEffect(() => {
    void apiRequest<{ success: boolean; data: { status: string; data: Record<string, unknown> } }>(
      `/laboratory/${encodeURIComponent(orderId)}`,
    )
      .then(({ data }) => {
        setStatus(typeof data.data.status === "string" ? data.data.status : data.status);
        if (data.data.results && typeof data.data.results === "object") {
          setResults((previous) => ({ ...previous, ...data.data.results as typeof previous }));
        }
      })
      .catch((error: unknown) => {
        console.error("Loading lab order failed:", error);
      });
  }, [orderId]);

  async function updateStatus() {
    setSaving(true);
    try {
      await updateModuleRecord("laboratory", orderId, {
        status,
        data: { status },
      });
      alert(`Order status updated to ${statusLabels[status] ?? status}.`);
    } catch (error) {
      alert(error instanceof Error ? error.message : "Unable to update laboratory order.");
    } finally {
      setSaving(false);
    }
  }

  async function saveResults() {
    setSaving(true);
    try {
      await updateModuleRecord("laboratory", orderId, {
        status: "RESULT_READY",
        data: { status: "RESULT_READY", results },
      });
      setStatus("RESULT_READY");
      alert("Laboratory results saved.");
    } catch (error) {
      alert(error instanceof Error ? error.message : "Unable to save results.");
    } finally {
      setSaving(false);
    }
  }

  const workflowSteps = [
    {
      title: "Order Created",
      description: "Investigation requested",
      icon: FileText,
      completed: true,
    },
    {
      title: "Sample Collected",
      description: "Specimen received",
      icon: TestTube,
      completed: [
        "SAMPLE_COLLECTED",
        "PROCESSING",
        "RESULT_READY",
        "COMPLETED",
      ].includes(status),
    },
    {
      title: "Processing",
      description: "Analysis in progress",
      icon: FlaskConical,
      completed: ["PROCESSING", "RESULT_READY", "COMPLETED"].includes(status),
    },
    {
      title: "Result Ready",
      description: "Results available",
      icon: CheckCircle2,
      completed: ["RESULT_READY", "COMPLETED"].includes(status),
    },
  ];

  return (
    <AppShell>
      <div className="space-y-6">
        <Button
          onClick={() => router.push("/laboratory")}
          variant="ghost"
          className="h-9 gap-2 px-0 text-sm font-medium text-slate-500 hover:bg-transparent hover:text-[#116B70]"
        >
          <ArrowLeft size={17} />
          Back to Laboratory
        </Button>

        {/* Order header */}
        <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#10243B] via-[#15364B] to-[#116B70] p-6 text-white shadow-lg sm:p-8">
          <div className="pointer-events-none absolute -right-12 -top-20 h-64 w-64 rounded-full border border-white/10" />
          <div className="pointer-events-none absolute -right-2 -top-10 h-44 w-44 rounded-full border border-white/10" />

          <div className="relative flex flex-col gap-6 xl:flex-row xl:items-start xl:justify-between">
            <div className="min-w-0">
              <div className="mb-4 flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-xs font-medium text-teal-50">
                  <FlaskConical size={14} />
                  Laboratory order
                </span>

                <span className="inline-flex items-center gap-1.5 rounded-full border border-red-300/30 bg-red-400/15 px-3 py-1.5 text-xs font-semibold text-red-100">
                  <Clock3 size={13} />
                  Urgent priority
                </span>
              </div>

              <p className="text-xs font-medium uppercase tracking-[0.18em] text-teal-100/80">
                Investigation reference
              </p>

              <h1 className="mt-2 break-words text-3xl font-bold tracking-tight sm:text-4xl">
                LAB-2026-00421
              </h1>

              <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-3 text-sm text-slate-200">
                <span className="inline-flex items-center gap-2">
                  <UserRound size={16} className="text-teal-200" />
                  Rajesh Kumar
                </span>
                <span className="text-white/30">|</span>
                <span>HOSP-2026-000124</span>
              </div>

              <p className="mt-3 text-sm text-slate-300">
                Ordered by Dr. Arjun Mehta
                <span className="mx-2 text-white/30">·</span>
                Cardiology
              </p>
            </div>

            <div className="w-full rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur-sm xl:max-w-sm">
              <div className="flex items-center gap-2 text-sm font-semibold text-white">
                <ClipboardCheck size={17} className="text-teal-200" />
                Update order status
              </div>

              <label
                htmlFor="lab-order-status"
                className="mt-4 block text-xs font-medium text-slate-200"
              >
                Current workflow stage
              </label>

              <NativeSelect
                id="lab-order-status"
                value={status}
                onChange={(event) => setStatus(event.target.value)}
                className="mt-2 h-11 w-full rounded-xl border border-white/20 bg-white px-3 text-sm font-medium text-slate-800 outline-none focus:ring-2 focus:ring-teal-300"
              >
                <option value="ORDERED">Ordered</option>
                <option value="SAMPLE_COLLECTED">Sample Collected</option>
                <option value="PROCESSING">Processing</option>
                <option value="RESULT_READY">Result Ready</option>
                <option value="COMPLETED">Completed</option>
              </NativeSelect>

              <Button
                onClick={updateStatus}
                disabled={saving}
                className="mt-3 h-10 w-full gap-2 rounded-xl bg-[#18A6A0] font-semibold text-white hover:bg-[#138D88]"
              >
                <CheckCircle2 size={16} />
                Update Status
              </Button>
            </div>
          </div>
        </section>

        {/* Patient and order information */}
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <InfoCard
            icon={<UserRound size={18} />}
            label="Patient"
            value="Rajesh Kumar"
            detail="HOSP-2026-000124"
          />
          <InfoCard
            icon={<FlaskConical size={18} />}
            label="Investigations"
            value="3 test groups"
            detail="CBC, Troponin-I, Lipid Profile"
          />
          <InfoCard
            icon={<Clock3 size={18} />}
            label="Priority"
            value="Urgent"
            detail="Prompt clinical review required"
            urgent
          />
          <InfoCard
            icon={<ClipboardCheck size={18} />}
            label="Current stage"
            value={statusLabels[status]}
            detail="Selected workflow status"
          />
        </div>

        {/* Laboratory workflow */}
        <section className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm sm:p-6">
          <SectionHeading
            icon={<ClipboardCheck size={19} />}
            title="Laboratory Workflow"
            description="Track the order from specimen collection to final results."
          />

          <div className="mt-6 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
            {workflowSteps.map((step, index) => (
              <WorkflowStep
                key={step.title}
                icon={<step.icon size={19} />}
                title={step.title}
                description={step.description}
                completed={step.completed}
                index={index + 1}
              />
            ))}
          </div>
        </section>

        {/* Results and test summary */}
        <div className="grid items-start gap-6 xl:grid-cols-3">
          <section className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm sm:p-6 xl:col-span-2">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
              <SectionHeading
                icon={<TestTube size={19} />}
                title="Investigation Results"
                description="Enter verified laboratory measurements and units."
              />

              <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-amber-50 px-3 py-1.5 text-xs font-semibold text-amber-700">
                <Clock3 size={13} />
                Entry pending
              </span>
            </div>

            <div className="mt-6 rounded-xl border border-teal-100 bg-teal-50/70 p-4">
              <div className="flex items-start gap-3">
                <Info
                  size={18}
                  className="mt-0.5 shrink-0 text-teal-700"
                />
                <div>
                  <p className="text-sm font-semibold text-teal-900">
                    Before submitting results
                  </p>
                  <p className="mt-1 text-sm leading-6 text-teal-800/80">
                    Confirm the patient identity, specimen, measurement units,
                    and laboratory reference ranges according to your
                    hospital&apos;s approved procedure.
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-6 space-y-5">
              <ResultField
                label="Hemoglobin"
                description="Complete Blood Count"
                value={results.hemoglobin}
                unit="g/dL"
                onChange={(value) =>
                  setResults((current) => ({
                    ...current,
                    hemoglobin: value,
                  }))
                }
              />

              <ResultField
                label="WBC Count"
                description="Complete Blood Count"
                value={results.wbc}
                unit="/µL"
                onChange={(value) =>
                  setResults((current) => ({
                    ...current,
                    wbc: value,
                  }))
                }
              />

              <ResultField
                label="Platelet Count"
                description="Complete Blood Count"
                value={results.platelets}
                unit="/µL"
                onChange={(value) =>
                  setResults((current) => ({
                    ...current,
                    platelets: value,
                  }))
                }
              />

              <ResultField
                label="Troponin-I"
                description="Cardiac marker"
                value={results.troponin}
                unit="ng/mL"
                onChange={(value) =>
                  setResults((current) => ({
                    ...current,
                    troponin: value,
                  }))
                }
              />
            </div>

            <div className="mt-7 flex flex-col-reverse gap-3 border-t border-slate-100 pt-5 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-xs leading-5 text-slate-500">
                Demo interface · Values are not persisted to a laboratory
                information system.
              </p>

              <Button
                onClick={saveResults}
                disabled={saving}
                className="h-11 gap-2 rounded-xl bg-[#116B70] px-5 font-semibold text-white shadow-sm hover:bg-[#0D565B]"
              >
                <Save size={16} />
                Save Results
              </Button>
            </div>
          </section>

          {/* Ordered tests */}
          <aside className="space-y-6">
            <section className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm sm:p-6">
              <SectionHeading
                icon={<FileText size={19} />}
                title="Ordered Tests"
                description="Requested investigations"
              />

              <div className="mt-5 space-y-3">
                <TestItem
                  name="Complete Blood Count"
                  abbreviation="CBC"
                  description="Hematology"
                />
                <TestItem
                  name="Troponin-I"
                  abbreviation="TNI"
                  description="Cardiac marker"
                />
                <TestItem
                  name="Lipid Profile"
                  abbreviation="LIP"
                  description="Biochemistry"
                />
              </div>

              <div className="mt-5 rounded-xl border border-slate-100 bg-slate-50 p-4">
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Ordering department
                </p>
                <p className="mt-2 text-sm font-semibold text-slate-800">
                  Cardiology
                </p>
                <p className="mt-1 text-sm text-slate-500">
                  Dr. Arjun Mehta
                </p>
              </div>
            </section>

            <section className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm sm:p-6">
              <SectionHeading
                icon={<ShieldCheck size={19} />}
                title="Clinical Notes"
                description="Information accompanying this request"
              />

              <div className="mt-4 rounded-xl border border-amber-100 bg-amber-50/70 p-4">
                <p className="text-sm leading-6 text-slate-700">
                  Patient admitted with acute chest pain. Urgent cardiac
                  investigation requested.
                </p>
              </div>

              <div className="mt-4 flex items-start gap-2 text-xs leading-5 text-slate-500">
                <ShieldCheck
                  size={15}
                  className="mt-0.5 shrink-0 text-teal-700"
                />
                Verify results and escalate critical findings according to
                hospital policy.
              </div>
            </section>
          </aside>
        </div>
      </div>
    </AppShell>
  );
}

function SectionHeading({
  icon,
  title,
  description,
}: {
  icon: ReactNode;
  title: string;
  description: string;
}) {
  return (
    <div className="flex items-start gap-3">
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-teal-50 text-[#116B70]">
        {icon}
      </div>
      <div className="min-w-0">
        <h2 className="text-base font-bold text-slate-900">{title}</h2>
        <p className="mt-1 text-sm leading-5 text-slate-500">
          {description}
        </p>
      </div>
    </div>
  );
}

function InfoCard({
  icon,
  label,
  value,
  detail,
  urgent = false,
}: {
  icon: ReactNode;
  label: string;
  value: string;
  detail: string;
  urgent?: boolean;
}) {
  return (
    <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm transition-shadow hover:shadow-md">
      <div className="flex items-center justify-between gap-3">
        <span className="text-sm font-medium text-slate-500">{label}</span>
        <span
          className={`flex h-9 w-9 items-center justify-center rounded-xl ${
            urgent
              ? "bg-red-50 text-red-600"
              : "bg-teal-50 text-[#116B70]"
          }`}
        >
          {icon}
        </span>
      </div>
      <p
        className={`mt-4 break-words text-lg font-bold ${
          urgent ? "text-red-700" : "text-slate-900"
        }`}
      >
        {value}
      </p>
      <p className="mt-1 text-xs leading-5 text-slate-500">{detail}</p>
    </div>
  );
}

function WorkflowStep({
  icon,
  title,
  description,
  completed,
  index,
}: {
  icon: ReactNode;
  title: string;
  description: string;
  completed: boolean;
  index: number;
}) {
  return (
    <div
      className={`relative rounded-2xl border p-4 transition-colors ${
        completed
          ? "border-teal-200 bg-teal-50/70"
          : "border-slate-200 bg-slate-50/80"
      }`}
    >
      <div className="flex items-start justify-between gap-3">
        <div
          className={`flex h-10 w-10 items-center justify-center rounded-xl ${
            completed
              ? "bg-[#116B70] text-white"
              : "bg-white text-slate-400 shadow-sm"
          }`}
        >
          {icon}
        </div>
        <span
          className={`text-xs font-semibold ${
            completed ? "text-teal-700" : "text-slate-400"
          }`}
        >
          STEP {index}
        </span>
      </div>

      <p className="mt-4 text-sm font-bold text-slate-800">{title}</p>
      <p className="mt-1 text-xs leading-5 text-slate-500">{description}</p>

      <div className="mt-4 flex items-center gap-1.5">
        {completed ? (
          <>
            <CheckCircle2 size={14} className="text-teal-700" />
            <span className="text-xs font-semibold text-teal-700">
              Completed
            </span>
          </>
        ) : (
          <>
            <Clock3 size={14} className="text-slate-400" />
            <span className="text-xs font-medium text-slate-500">Pending</span>
          </>
        )}
      </div>
    </div>
  );
}

function ResultField({
  label,
  description,
  value,
  unit,
  onChange,
}: {
  label: string;
  description: string;
  value: string;
  unit: string;
  onChange: (value: string) => void;
}) {
  return (
    <div className="grid gap-2 border-b border-slate-100 pb-5 last:border-0 last:pb-0 sm:grid-cols-[1fr_minmax(220px,280px)] sm:items-center sm:gap-6">
      <div>
        <label className="text-sm font-semibold text-slate-800">
          {label}
        </label>
        <p className="mt-1 text-xs text-slate-500">{description}</p>
      </div>

      <div className="relative">
        <Input
          inputMode="decimal"
          value={value}
          onChange={(event) => onChange(event.target.value)}
          aria-label={`${label} result`}
          placeholder="Enter result"
          className="h-11 rounded-xl border-slate-200 bg-white pr-20 text-sm shadow-sm transition focus-visible:border-teal-600 focus-visible:ring-teal-600/20"
        />
        <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 rounded-md bg-slate-100 px-2 py-1 text-xs font-medium text-slate-500">
          {unit}
        </span>
      </div>
    </div>
  );
}

function TestItem({
  name,
  abbreviation,
  description,
}: {
  name: string;
  abbreviation: string;
  description: string;
}) {
  return (
    <div className="flex items-start gap-3 rounded-xl border border-slate-100 p-3 transition-colors hover:border-teal-100 hover:bg-teal-50/30">
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-xs font-bold text-slate-600">
        {abbreviation}
      </div>
      <div className="min-w-0 flex-1">
        <p className="text-sm font-semibold leading-5 text-slate-800">
          {name}
        </p>
        <p className="mt-1 text-xs text-slate-500">{description}</p>
      </div>
      <Clock3 size={15} className="mt-1 shrink-0 text-amber-500" />
    </div>
  );
}

export default function LabOrderDetailsPage() {
  return (
    <Suspense fallback={null}>
      <LabOrderDetailsContent />
    </Suspense>
  );
}