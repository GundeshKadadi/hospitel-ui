
"use client";

import { useRouter } from "next/navigation";
import {
  AlertTriangle,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Clock3,
  FileCheck2,
  Plus,
  ShieldCheck,
  WalletCards,
} from "lucide-react";

import AppShell from "@/components/layout/app-shell";
import InsuranceStatCard from "@/components/insurance/insurance-stat-card";
import ClaimTable, {
  InsuranceClaim,
} from "@/components/insurance/claim-table";
import { Button } from "@/components/ui/button";
import { recordNumber, recordText } from "@/lib/module-records";
import { useModuleRecords } from "@/lib/use-module-records";

type InsuranceData = Record<string, unknown>;

const workflow = [
  {
    number: "01",
    title: "Claim submission",
    description: "Prepare patient and policy documents.",
    icon: FileCheck2,
  },
  {
    number: "02",
    title: "Insurer review",
    description: "Track queries and approval status.",
    icon: Clock3,
  },
  {
    number: "03",
    title: "Clearance",
    description: "Coordinate approval with billing and discharge.",
    icon: CheckCircle2,
  },
];

function SectionHeading({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <div>
      <p className="text-xs font-bold uppercase tracking-[0.16em] text-teal-700">
        {eyebrow}
      </p>
      <h2 className="mt-1 text-lg font-bold tracking-tight text-slate-900">
        {title}
      </h2>
      <p className="mt-1 text-sm leading-5 text-slate-500">
        {description}
      </p>
    </div>
  );
}

export default function InsurancePage() {
  const router = useRouter();
  const { records } = useModuleRecords<InsuranceData>("insurance");
  const allowedStatuses: InsuranceClaim["status"][] = [
    "DRAFT", "SUBMITTED", "UNDER_REVIEW", "APPROVED", "PARTIALLY_APPROVED", "REJECTED", "SETTLED",
  ];
  const claims: InsuranceClaim[] = records.map((record) => {
    const data = record.data;
    const rawStatus = recordText(data, "status", record.status).toUpperCase();
    return {
      id: record.id,
      claimNumber: recordText(data, "claimNumber", record.title),
      patientId: recordText(data, "patientId", "Not linked"),
      patientName: recordText(data, "patientName", "Patient not specified"),
      insurer: recordText(data, "insurer", "Not specified"),
      policyNumber: recordText(data, "policyNumber", "Not recorded"),
      admissionDate: recordText(data, "admissionDate", record.createdAt),
      claimAmount: recordNumber(data, "claimAmount"),
      approvedAmount: recordNumber(data, "approvedAmount"),
      status: allowedStatuses.includes(rawStatus as InsuranceClaim["status"])
        ? rawStatus as InsuranceClaim["status"]
        : "SUBMITTED",
      pendingSince: recordText(data, "pendingSince", "Under review"),
      blocker: typeof data.blocker === "string" ? data.blocker : undefined,
    };
  });

  const totalClaimValue = claims.reduce(
    (sum, claim) => sum + claim.claimAmount,
    0,
  );

  const totalApprovedValue = claims.reduce(
    (sum, claim) => sum + claim.approvedAmount,
    0,
  );

  const approvalPercentage =
    totalClaimValue > 0
      ? Math.min((totalApprovedValue / totalClaimValue) * 100, 100)
      : 0;

  return (
    <AppShell>
      <div className="space-y-6">
        {/* Hero */}
        <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#10243B] via-[#153952] to-[#116B70] p-6 text-white shadow-lg sm:p-8">
          <div className="pointer-events-none absolute -right-12 -top-16 h-64 w-64 rounded-full border border-white/10" />
          <div className="pointer-events-none absolute right-12 top-8 h-36 w-36 rounded-full border border-white/10" />
          <div className="pointer-events-none absolute bottom-[-80px] right-48 h-44 w-44 rounded-full bg-teal-300/10 blur-2xl" />

          <div className="relative flex flex-col justify-between gap-6 xl:flex-row xl:items-center">
            <div className="max-w-2xl">
              <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-semibold text-teal-100">
                <ShieldCheck size={14} />
                OPERATIONS / INSURANCE & TPA
              </div>

              <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
                Insurance & TPA
              </h1>

              <p className="mt-3 max-w-xl text-sm leading-6 text-slate-200 sm:text-base">
                Manage insurance claims, monitor approval progress, resolve
                documentation gaps, and identify clearance delays affecting
                inpatient discharge.
              </p>

              <div className="mt-5 flex flex-wrap gap-2">
                <span className="rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-xs text-slate-100">
                  Claims management
                </span>
                <span className="rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-xs text-slate-100">
                  TPA coordination
                </span>
                <span className="rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-xs text-slate-100">
                  Discharge clearance
                </span>
              </div>
            </div>

            <div className="relative flex h-24 w-24 shrink-0 items-center justify-center self-start rounded-2xl border border-white/15 bg-white/10 sm:h-28 sm:w-28 xl:self-center">
              <ShieldCheck size={46} strokeWidth={1.4} />
              <span className="absolute -bottom-2 -right-2 flex h-9 w-9 items-center justify-center rounded-xl border border-white/20 bg-[#116B70]">
                <FileCheck2 size={17} />
              </span>
            </div>
          </div>

          <div className="relative mt-7 grid gap-3 border-t border-white/15 pt-5 sm:grid-cols-3">
            <div className="flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/10 text-teal-200">
                <FileCheck2 size={18} />
              </span>
              <div>
                <p className="text-sm font-semibold">Claims tracking</p>
                <p className="text-xs text-slate-300">
                  Follow claim progress
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/10 text-teal-200">
                <Clock3 size={18} />
              </span>
              <div>
                <p className="text-sm font-semibold">Delay visibility</p>
                <p className="text-xs text-slate-300">
                  Identify pending actions
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/10 text-teal-200">
                <WalletCards size={18} />
              </span>
              <div>
                <p className="text-sm font-semibold">Discharge support</p>
                <p className="text-xs text-slate-300">
                  Surface clearance blockers
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Metrics */}
        <section>
          <SectionHeading
            eyebrow="Claims overview"
            title="Insurance performance"
            description="Monitor active claims, approvals, and outstanding clearance tasks."
          />

          <div className="mt-4 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <InsuranceStatCard
              title="Active Claims"
              value="18"
              description="Currently being processed"
              icon={ShieldCheck}
            />

            <InsuranceStatCard
              title="Pending Approval"
              value="7"
              description="Awaiting insurer / TPA"
              icon={Clock3}
            />

            <InsuranceStatCard
              title="Approved Today"
              value="₹8.4L"
              description="Approved claim value"
              icon={CheckCircle2}
            />

            <InsuranceStatCard
              title="Discharge Blocked"
              value="4"
              description="Due to insurance clearance"
              icon={AlertTriangle}
            />
          </div>
        </section>

        {/* Discharge bottleneck alert */}
        <section className="overflow-hidden rounded-2xl border border-amber-200 bg-white shadow-sm">
          <div className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-amber-100 text-amber-700">
                <AlertTriangle size={23} />
              </div>

              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h2 className="font-bold text-slate-900">
                    Insurance delays are affecting bed availability
                  </h2>
                  <span className="rounded-full bg-amber-100 px-2.5 py-1 text-xs font-bold text-amber-800">
                    4 cases blocked
                  </span>
                </div>

                <p className="mt-1.5 max-w-2xl text-sm leading-6 text-slate-600">
                  Four inpatient discharges are reported as waiting for
                  insurance clearance. The longest pending claim in the
                  sample queue has been waiting for 2h 18m.
                </p>

                <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-xs font-medium text-slate-500">
                  <span className="flex items-center gap-1.5">
                    <Clock3 size={14} className="text-amber-600" />
                    Review delayed claims
                  </span>
                  <span className="flex items-center gap-1.5">
                    <FileCheck2 size={14} className="text-teal-700" />
                    Resolve document gaps
                  </span>
                </div>
              </div>
            </div>

            <Button
              variant="outline"
              onClick={() => router.push("/discharge")}
              className="h-10 shrink-0 gap-2 border-amber-300 text-amber-900 hover:bg-amber-50"
            >
              View Discharges
              <ArrowUpRight size={16} />
            </Button>
          </div>
        </section>

        {/* Workflow */}
        <section>
          <SectionHeading
            eyebrow="Operational workflow"
            title="From submission to clearance"
            description="A clear view of the key steps in managing insurance claims."
          />

          <div className="mt-4 grid gap-4 md:grid-cols-3">
            {workflow.map((item, index) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.number}
                  className="relative rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-teal-200 hover:shadow-md"
                >
                  <div className="flex items-start justify-between">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-teal-50 text-teal-700">
                      <Icon size={21} />
                    </span>
                    <span className="text-xs font-bold tracking-widest text-slate-300">
                      STEP {item.number}
                    </span>
                  </div>

                  <h3 className="mt-4 font-bold text-slate-900">
                    {item.title}
                  </h3>

                  <p className="mt-1 text-sm leading-5 text-slate-500">
                    {item.description}
                  </p>

                  {index < workflow.length - 1 && (
                    <ArrowRight
                      size={16}
                      className="absolute bottom-5 right-5 hidden text-slate-300 md:block"
                    />
                  )}
                </div>
              );
            })}
          </div>
        </section>

        {/* Claim value overview */}
        <section className="grid gap-5 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
            <SectionHeading
              eyebrow="Financial overview"
              title="Sample claim value"
              description="A summary of the claims currently displayed in the queue."
            />

            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <div className="rounded-xl border border-slate-100 bg-slate-50 p-4">
                <p className="text-sm text-slate-500">Total claim value</p>
                <p className="mt-2 text-2xl font-bold tracking-tight text-slate-900">
                  ₹{totalClaimValue.toLocaleString("en-IN")}
                </p>
              </div>

              <div className="rounded-xl border border-teal-100 bg-teal-50/70 p-4">
                <p className="text-sm text-teal-800">Approved amount</p>
                <p className="mt-2 text-2xl font-bold tracking-tight text-teal-900">
                  ₹{totalApprovedValue.toLocaleString("en-IN")}
                </p>
              </div>
            </div>

            <div className="mt-5">
              <div className="mb-2 flex items-center justify-between text-xs font-medium text-slate-500">
                <span>Approved against total claim value</span>
                <span>{Math.round(approvalPercentage)}%</span>
              </div>
              <div className="h-2.5 overflow-hidden rounded-full bg-slate-100">
                <div
                  className="h-full rounded-full bg-teal-600 transition-all"
                  style={{ width: `${approvalPercentage}%` }}
                />
              </div>
            </div>

            <p className="mt-4 text-xs leading-5 text-slate-400">
              Calculated from the five sample claims below. This is not a
              live financial reconciliation.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
            <SectionHeading
              eyebrow="Quick actions"
              title="Claims workspace"
              description="Continue with common insurance tasks."
            />

            <button
              onClick={() => router.push("/insurance/claims/new")}
              className="group mt-5 flex w-full items-center gap-4 rounded-xl border border-slate-200 p-4 text-left transition hover:border-teal-200 hover:bg-teal-50/50"
            >
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-teal-50 text-teal-700 transition group-hover:bg-teal-100">
                <Plus size={20} />
              </span>

              <span className="min-w-0 flex-1">
                <span className="block text-sm font-bold text-slate-900">
                  Register new claim
                </span>
                <span className="mt-1 block text-xs text-slate-500">
                  Enter patient, policy, and claim details
                </span>
              </span>

              <ArrowRight
                size={17}
                className="shrink-0 text-slate-400 transition group-hover:translate-x-1 group-hover:text-teal-700"
              />
            </button>

            <button
              onClick={() => router.push("/discharge")}
              className="group mt-3 flex w-full items-center gap-4 rounded-xl border border-slate-200 p-4 text-left transition hover:border-amber-200 hover:bg-amber-50/50"
            >
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-amber-50 text-amber-700 transition group-hover:bg-amber-100">
                <WalletCards size={20} />
              </span>

              <span className="min-w-0 flex-1">
                <span className="block text-sm font-bold text-slate-900">
                  Review discharge blockers
                </span>
                <span className="mt-1 block text-xs text-slate-500">
                  Check pending discharge clearance
                </span>
              </span>

              <ArrowRight
                size={17}
                className="shrink-0 text-slate-400 transition group-hover:translate-x-1 group-hover:text-amber-700"
              />
            </button>
          </div>
        </section>

        {/* Claims queue */}
        <section className="space-y-4">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeading
              eyebrow="Insurance operations"
              title="Claims queue"
              description="Monitor claim status, insurer responses, outstanding amounts, and blockers."
            />

            <Button
              onClick={() => router.push("/insurance/claims/new")}
              className="h-10 gap-2 self-start bg-[#116B70] px-4 font-semibold text-white hover:bg-[#0D575B] sm:self-auto"
            >
              <Plus size={17} />
              New Claim
            </Button>
          </div>

          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
            <ClaimTable claims={claims} />
          </div>
        </section>

        {/* Footer reminder */}
        <div className="flex items-start gap-3 rounded-2xl border border-slate-200 bg-slate-50 p-4">
          <div className="mt-0.5 rounded-lg bg-white p-2 text-slate-500 shadow-sm">
            <ShieldCheck size={18} />
          </div>
          <div>
            <p className="text-sm font-semibold text-slate-800">
              Insurance and discharge coordination
            </p>
            <p className="mt-1 text-sm leading-6 text-slate-500">
              Keep policy documents, insurer queries, approved amounts,
              and final bill clearance aligned. An insurance approval alone
              should not be treated as confirmation that every discharge
              requirement has been completed.
            </p>
          </div>
        </div>
      </div>
    </AppShell>
  );
}