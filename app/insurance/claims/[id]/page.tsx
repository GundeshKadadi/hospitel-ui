
"use client";

import { Suspense, useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  AlertTriangle,
  CheckCircle2,
  Clock3,
  FileCheck2,
  ShieldCheck,
  UserRound,
  WalletCards,
} from "lucide-react";

import AppShell from "@/components/layout/app-shell";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { apiRequest } from "@/lib/api";

type ClaimRecord = {
  id: string;
  title: string;
  status: string;
  data: Record<string, unknown>;
};

function ClaimDetailsContent() {
  const router = useRouter();
  const params = useParams<{ id: string }>();
  const [claim, setClaim] = useState<ClaimRecord | null>(null);

  useEffect(() => {
    let isCurrent = true;
    void apiRequest<{ success: boolean; data: ClaimRecord }>(
      `/insurance/${encodeURIComponent(params.id)}`,
    )
      .then((response) => {
        if (isCurrent) setClaim(response.data);
      })
      .catch((error: unknown) => {
        console.error("Loading insurance claim failed:", error);
      });
    return () => {
      isCurrent = false;
    };
  }, [params.id]);

  const data = claim?.data ?? {};
  const claimAmount = Number(data.claimAmount ?? 0);
  const approvedAmount = Number(data.approvedAmount ?? 0);
  const pendingAmount = Math.max(0, claimAmount - approvedAmount);
  const approvalPercentage = claimAmount > 0 ? Math.min((approvedAmount / claimAmount) * 100, 100) : 0;
  const claimNumber = typeof data.claimNumber === "string" ? data.claimNumber : claim?.title ?? "Loading claim...";
  const patientName = typeof data.patientName === "string" ? data.patientName : "Patient not specified";
  const patientId = typeof data.patientId === "string" ? data.patientId : "Not linked";
  const insurer = typeof data.insurer === "string" ? data.insurer : "Not specified";
  const policyNumber = typeof data.policyNumber === "string" ? data.policyNumber : "Not recorded";
  const claimStatus = claim?.status.replaceAll("_", " ") ?? "Loading";

  return (
    <AppShell>
      <div className="space-y-6">
        {/* Navigation */}
        <button
          onClick={() => router.push("/insurance")}
          className="group inline-flex items-center gap-2 text-sm font-semibold text-slate-500 transition hover:text-teal-700"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 bg-white transition group-hover:border-teal-200 group-hover:bg-teal-50">
            <ArrowLeft size={16} />
          </span>
          Back to Insurance
        </button>

        {/* Claim hero */}
        <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#10243B] via-[#153952] to-[#116B70] p-6 text-white shadow-lg sm:p-8">
          <div className="pointer-events-none absolute -right-12 -top-16 h-64 w-64 rounded-full border border-white/10" />
          <div className="pointer-events-none absolute right-12 top-8 h-36 w-36 rounded-full border border-white/10" />

          <div className="relative flex flex-col justify-between gap-5 lg:flex-row lg:items-start">
            <div>
              <div className="mb-4 flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-semibold text-teal-100">
                  <ShieldCheck size={14} />
                  INSURANCE CLAIM
                </span>
                <Badge className="border border-amber-300/30 bg-amber-400/15 text-amber-100 hover:bg-amber-400/15">
                  {claimStatus}
                </Badge>
              </div>

              <p className="text-sm font-medium text-slate-300">
                {claimNumber}
              </p>

              <h1 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
                {patientName}
              </h1>

              <div className="mt-3 flex flex-wrap gap-x-4 gap-y-2 text-sm text-slate-200">
                <span className="inline-flex items-center gap-1.5">
                  <UserRound size={15} />
                  {patientId}
                </span>
                <span>Cardiology</span>
                <span>Inpatient · IPD</span>
              </div>

              <div className="mt-5 flex flex-wrap gap-2">
                <span className="rounded-lg border border-white/15 bg-white/10 px-3 py-2 text-xs text-slate-100">
                  Insurer: {insurer}
                </span>
                <span className="rounded-lg border border-white/15 bg-white/10 px-3 py-2 text-xs text-slate-100">
                  Policy: {policyNumber}
                </span>
              </div>
            </div>

            <div className="relative min-w-[220px] rounded-2xl border border-white/15 bg-white/10 p-5">
              <p className="text-xs font-medium text-slate-300">
                Amount awaiting approval
              </p>
              <p className="mt-2 text-3xl font-bold tracking-tight text-white">
                ₹{pendingAmount.toLocaleString("en-IN")}
              </p>
              <div className="mt-3 flex items-center gap-2 text-xs text-amber-100">
                <Clock3 size={14} />
                Pending final approval
              </div>
            </div>
          </div>
        </section>

        {/* Financial metrics */}
        <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <MetricCard
            label="Claim amount"
            value={`₹${claimAmount.toLocaleString("en-IN")}`}
            description="Total amount submitted"
            icon={WalletCards}
            tone="navy"
          />

          <MetricCard
            label="Approved amount"
            value={`₹${approvedAmount.toLocaleString("en-IN")}`}
            description="Amount approved by insurer"
            icon={CheckCircle2}
            tone="teal"
          />

          <MetricCard
            label="Pending amount"
            value={`₹${pendingAmount.toLocaleString("en-IN")}`}
            description="Awaiting final decision"
            icon={Clock3}
            tone="amber"
          />

          <MetricCard
            label="Pending duration"
            value="42 min"
            description="Displayed queue waiting time"
            icon={AlertTriangle}
            tone="red"
          />
        </section>

        {/* Approval progress */}
        <Card className="overflow-hidden rounded-2xl border-slate-200 shadow-sm">
          <CardHeader className="border-b border-slate-100 bg-white px-5 py-5 sm:px-6">
            <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
              <div>
                <CardTitle className="text-lg font-bold text-slate-900">
                  Approval progress
                </CardTitle>
                <p className="mt-1 text-sm text-slate-500">
                  Approved amount compared with the submitted claim.
                </p>
              </div>

              <span className="inline-flex items-center gap-2 self-start rounded-full bg-teal-50 px-3 py-1.5 text-xs font-bold text-teal-800">
                <CheckCircle2 size={14} />
                {Math.round(approvalPercentage)}% approved
              </span>
            </div>
          </CardHeader>

          <CardContent className="p-5 sm:p-6">
            <div className="flex items-end justify-between gap-4">
              <div>
                <p className="text-sm text-slate-500">Approved so far</p>
                <p className="mt-1 text-2xl font-bold text-slate-900">
                  ₹{approvedAmount.toLocaleString("en-IN")}
                </p>
              </div>

              <p className="text-sm font-medium text-slate-500">
                of ₹{claimAmount.toLocaleString("en-IN")}
              </p>
            </div>

            <div className="mt-4 h-3 overflow-hidden rounded-full bg-slate-100">
              <div
                className="h-full rounded-full bg-gradient-to-r from-teal-700 to-teal-500 transition-all"
                style={{ width: `${approvalPercentage}%` }}
              />
            </div>

            <div className="mt-3 flex flex-wrap justify-between gap-2 text-xs text-slate-500">
              <span>₹{approvedAmount.toLocaleString("en-IN")} approved</span>
              <span>₹{pendingAmount.toLocaleString("en-IN")} remaining</span>
            </div>
          </CardContent>
        </Card>

        {/* Main content */}
        <div className="grid items-start gap-6 xl:grid-cols-[1.35fr_0.85fr]">
          {/* Workflow */}
          <Card className="overflow-hidden rounded-2xl border-slate-200 shadow-sm">
            <CardHeader className="border-b border-slate-100 bg-white px-5 py-5 sm:px-6">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-teal-50 text-teal-700">
                  <FileCheck2 size={20} />
                </div>
                <div>
                  <CardTitle className="text-lg font-bold text-slate-900">
                    Claim workflow
                  </CardTitle>
                  <p className="mt-1 text-sm text-slate-500">
                    Submission through final insurer clearance
                  </p>
                </div>
              </div>
            </CardHeader>

            <CardContent className="p-5 sm:p-6">
              <div className="space-y-0">
                <WorkflowItem
                  icon={<FileCheck2 size={18} />}
                  title="Claim submitted"
                  time="08 Oct 2026 · 09:20 AM"
                  description="Claim registered for insurer processing."
                  completed
                  step="01"
                  last={false}
                />

                <WorkflowItem
                  icon={<ShieldCheck size={18} />}
                  title="Insurance review"
                  time="08 Oct 2026 · 09:35 AM"
                  description="Insurer review initiated."
                  completed
                  step="02"
                  last={false}
                />

                <WorkflowItem
                  icon={<CheckCircle2 size={18} />}
                  title="Partial approval"
                  time="08 Oct 2026 · 10:05 AM"
                  description="₹1,00,000 approved against the submitted claim."
                  completed
                  step="03"
                  last={false}
                />

                <WorkflowItem
                  icon={<Clock3 size={18} />}
                  title="Final approval"
                  time="Waiting · 42 min"
                  description="₹45,000 remains pending in this sample record."
                  step="04"
                  last
                />
              </div>
            </CardContent>
          </Card>

          {/* Claim summary */}
          <div className="space-y-5">
            <Card className="rounded-2xl border-slate-200 shadow-sm">
              <CardHeader className="pb-3">
                <CardTitle className="text-base font-bold text-slate-900">
                  Claim summary
                </CardTitle>
              </CardHeader>

              <CardContent className="space-y-4">
                <SummaryRow
                  label="Claim number"
                  value={claimNumber}
                />
                <SummaryRow
                  label="Patient ID"
                  value={patientId}
                />
                <SummaryRow label="Insurer" value={insurer} />
                <SummaryRow
                  label="Policy number"
                  value={policyNumber}
                />
                <SummaryRow
                  label="Admission date"
                  value="06 Oct 2026"
                />
                <SummaryRow label="Encounter" value="IPD" />
              </CardContent>
            </Card>

            <div className="overflow-hidden rounded-2xl border border-red-200 bg-white shadow-sm">
              <div className="flex items-center gap-3 border-b border-red-100 bg-red-50 px-5 py-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-red-100 text-red-700">
                  <AlertTriangle size={20} />
                </div>
                <div>
                  <h2 className="font-bold text-red-950">
                    Discharge impact
                  </h2>
                  <p className="mt-0.5 text-xs font-medium text-red-700">
                    Clearance requires attention
                  </p>
                </div>
              </div>

              <div className="p-5">
                <p className="text-sm leading-6 text-slate-600">
                  Final insurance approval is reported as a discharge
                  blocker for this sample case. Coordinate with the
                  insurer and billing team to resolve the outstanding
                  amount.
                </p>

                <div className="mt-4 rounded-xl border border-red-100 bg-red-50/60 p-3">
                  <p className="text-xs font-medium text-red-800">
                    Pending insurance amount
                  </p>
                  <p className="mt-1 text-xl font-bold text-red-900">
                    ₹{pendingAmount.toLocaleString("en-IN")}
                  </p>
                </div>

                <Button
                  onClick={() => router.push("/discharge")}
                  className="mt-4 h-10 w-full gap-2 bg-[#10243B] font-semibold text-white hover:bg-[#193A56]"
                >
                  Review discharge queue
                  <ArrowRight size={16} />
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Footer reminder */}
        <div className="flex items-start gap-3 rounded-2xl border border-slate-200 bg-slate-50 p-4">
          <div className="mt-0.5 rounded-lg bg-white p-2 text-teal-700 shadow-sm">
            <ShieldCheck size={18} />
          </div>
          <div>
            <p className="text-sm font-semibold text-slate-800">
              Clearance and patient safety
            </p>
            <p className="mt-1 text-sm leading-6 text-slate-500">
              Insurance approval is one part of discharge coordination.
              Verify the final bill, clinical discharge decision, and
              hospital clearance requirements before completing discharge.
            </p>
          </div>
        </div>
      </div>
    </AppShell>
  );
}

function MetricCard({
  label,
  value,
  description,
  icon: Icon,
  tone,
}: {
  label: string;
  value: string;
  description: string;
  icon: React.ComponentType<{ size?: number; className?: string }>;
  tone: "navy" | "teal" | "amber" | "red";
}) {
  const tones = {
    navy: "bg-slate-100 text-slate-700",
    teal: "bg-teal-50 text-teal-700",
    amber: "bg-amber-50 text-amber-700",
    red: "bg-red-50 text-red-700",
  };

  return (
    <Card className="rounded-2xl border-slate-200 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
      <CardContent className="p-5">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-sm font-medium text-slate-500">{label}</p>
            <p className="mt-2 text-2xl font-bold tracking-tight text-slate-900">
              {value}
            </p>
          </div>

          <span
            className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${tones[tone]}`}
          >
            <Icon size={20} />
          </span>
        </div>

        <p className="mt-3 text-xs leading-5 text-slate-500">
          {description}
        </p>
      </CardContent>
    </Card>
  );
}

function WorkflowItem({
  icon,
  title,
  time,
  description,
  completed = false,
  step,
  last,
}: {
  icon: React.ReactNode;
  title: string;
  time: string;
  description: string;
  completed?: boolean;
  step: string;
  last: boolean;
}) {
  return (
    <div className="flex gap-4">
      <div className="flex w-11 shrink-0 flex-col items-center">
        <div
          className={`z-10 flex h-10 w-10 items-center justify-center rounded-xl ${
            completed
              ? "bg-teal-50 text-teal-700 ring-1 ring-teal-100"
              : "bg-amber-50 text-amber-700 ring-1 ring-amber-100"
          }`}
        >
          {icon}
        </div>

        {!last && (
          <div
            className={`my-1 min-h-12 w-px flex-1 ${
              completed ? "bg-teal-200" : "bg-slate-200"
            }`}
          />
        )}
      </div>

      <div className={`min-w-0 flex-1 ${last ? "pb-0" : "pb-6"}`}>
        <div className="flex flex-wrap items-start justify-between gap-2">
          <div>
            <p className="font-semibold text-slate-900">{title}</p>
            <p className="mt-1 text-sm leading-5 text-slate-500">
              {description}
            </p>
          </div>

          <span
            className={`rounded-full px-2.5 py-1 text-xs font-semibold ${
              completed
                ? "bg-teal-50 text-teal-800"
                : "bg-amber-50 text-amber-800"
            }`}
          >
            {completed ? "Completed" : "Pending"}
          </span>
        </div>

        <p className="mt-2 text-xs font-medium text-slate-400">
          Step {step} · {time}
        </p>
      </div>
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
    <div className="flex flex-col gap-1 border-b border-slate-100 pb-3 last:border-0 last:pb-0 sm:flex-row sm:items-start sm:justify-between sm:gap-4">
      <span className="text-sm text-slate-500">{label}</span>
      <span className="break-words text-sm font-semibold text-slate-800 sm:text-right">
        {value}
      </span>
    </div>
  );
}

export default function ClaimDetailsPage() {
  return (
    <Suspense fallback={null}>
      <ClaimDetailsContent />
    </Suspense>
  );
}