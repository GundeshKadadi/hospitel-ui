"use client";

import {
  Activity,
  ClipboardCheck,
  Clock3,
  Pill,
  UserRound,
  HeartPulse,
  Stethoscope,
  ArrowRight,
  ShieldCheck,
  CalendarClock,
  CheckCircle2,
  Sparkles,
} from "lucide-react";

import AppShell from "@/components/layout/app-shell";
import NursingStatCard from "@/components/nursing/nursing-stat-card";
import NursingPatientList, {
  type NursingPatient,
} from "@/components/nursing/nursing-patient-list";
import { recordNumber, recordText } from "@/lib/module-records";
import { useModuleRecords } from "@/lib/use-module-records";

type NursingData = Record<string, unknown>;

export default function NursingPage() {
  const { records } = useModuleRecords<NursingData>("nursing");
  const patients: NursingPatient[] = records
    .filter((record) => record.data.recordType !== "task" && record.data.recordType !== "vital")
    .map((record) => {
      const data = record.data;
      return {
        id: record.id,
        patientId: recordText(data, "patientId", "Not linked"),
        name: recordText(data, "name", record.title),
        age: recordNumber(data, "age"),
        gender: recordText(data, "gender", "Not specified"),
        ward: recordText(data, "ward", "Not assigned"),
        bed: recordText(data, "bed", "Not assigned"),
        doctor: recordText(data, "doctor", "Not assigned"),
        diagnosis: recordText(data, "diagnosis", "Not recorded"),
        lastVitals: recordText(data, "lastVitals", "Not recorded"),
        pendingTasks: recordNumber(data, "pendingTasks"),
        priority: recordText(data, "priority", "NORMAL").toUpperCase() === "HIGH" ? "HIGH" : "NORMAL",
      };
    });

  const totalPendingTasks = patients.reduce(
    (total, patient) => total + patient.pendingTasks,
    0,
  );

  const highPriorityPatients = patients.filter(
    (patient) => patient.priority === "HIGH",
  ).length;

  return (
    <AppShell>
      <div className="mx-auto max-w-[1500px] space-y-6">
        {/* Hero header */}
        <section className="relative isolate overflow-hidden rounded-3xl bg-gradient-to-br from-[#10243B] via-[#173A52] to-[#116B70] px-6 py-7 shadow-lg shadow-slate-900/10 sm:px-8 sm:py-8">
          <div className="absolute -right-16 -top-24 -z-10 h-72 w-72 rounded-full border border-white/10" />
          <div className="absolute -right-2 -top-12 -z-10 h-52 w-52 rounded-full border border-white/10" />
          <div className="absolute -bottom-24 right-40 -z-10 h-48 w-48 rounded-full bg-teal-300/10 blur-3xl" />

          <div className="relative flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-xs font-semibold tracking-wide text-teal-100">
                <HeartPulse size={14} />
                CLINICAL OPERATIONS
              </div>

              <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Nursing Care
              </h1>

              <p className="mt-3 max-w-xl text-sm leading-6 text-slate-200 sm:text-base">
                Coordinate bedside care, monitor patient observations, and
                keep nursing tasks organized across hospital wards.
              </p>

              <div className="mt-5 flex flex-wrap gap-3">
                <span className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-white/10 px-3 py-2 text-xs text-slate-100">
                  <ShieldCheck size={14} className="text-teal-300" />
                  Patient care overview
                </span>

                <span className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-white/10 px-3 py-2 text-xs text-slate-100">
                  <CalendarClock size={14} className="text-teal-300" />
                  Morning shift
                </span>
              </div>
            </div>

            <div className="min-w-64 self-start rounded-2xl border border-white/15 bg-white/10 p-5 text-white shadow-sm backdrop-blur-sm lg:self-center">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/10 text-teal-200">
                  <Clock3 size={22} />
                </div>

                <div>
                  <p className="text-xs font-medium text-slate-300">
                    Current shift
                  </p>
                  <p className="mt-1 text-base font-bold">
                    Morning Shift
                  </p>
                </div>
              </div>

              <div className="mt-5 border-t border-white/15 pt-4">
                <p className="text-sm font-semibold">
                  07:00 AM – 03:00 PM
                </p>
                <p className="mt-1 text-xs text-slate-300">
                  Shift schedule · Sample display
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Statistics */}
        <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <NursingStatCard
            title="Assigned Patients"
            value="24"
            description="Patients under your care"
            icon={UserRound}
          />

          <NursingStatCard
            title="Vitals Pending"
            value="6"
            description="Vitals due now"
            icon={Activity}
          />

          <NursingStatCard
            title="Medication Due"
            value="9"
            description="Medication tasks pending"
            icon={Pill}
          />

          <NursingStatCard
            title="Tasks Pending"
            value="18"
            description="Care tasks remaining"
            icon={ClipboardCheck}
          />
        </section>

        {/* Priority alert */}
        <section className="relative overflow-hidden rounded-2xl border border-amber-200 bg-gradient-to-r from-amber-50 via-white to-orange-50 p-5 sm:p-6">
          <div className="absolute -right-8 -top-10 h-36 w-36 rounded-full bg-amber-100/50 blur-2xl" />

          <div className="relative flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white text-amber-600 shadow-sm ring-1 ring-amber-100">
                <Clock3 size={22} />
              </div>

              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h2 className="text-sm font-bold text-amber-950">
                    Nursing attention required
                  </h2>

                  <span className="rounded-full bg-amber-100 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-amber-800">
                    Pending observations
                  </span>
                </div>

                <p className="mt-2 text-sm leading-6 text-amber-900">
                  6 patient vital checks are due. Review the nursing schedule
                  and complete observations according to the care plan.
                </p>

                <p className="mt-2 text-xs leading-5 text-amber-700/80">
                  This is a sample alert. Verify actual observations and
                  patient status in the clinical record.
                </p>
              </div>
            </div>

            <div className="flex shrink-0 items-center gap-3 self-start rounded-xl border border-amber-100 bg-white/90 px-4 py-3 shadow-sm">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-50 text-amber-700">
                <Activity size={19} />
              </div>

              <div>
                <p className="text-xl font-bold text-amber-950">6</p>
                <p className="text-xs text-amber-800">
                  Checks due
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Patient workload overview */}
        <section className="grid grid-cols-1 gap-4 md:grid-cols-3">
          <WorkloadCard
            title="High-priority patients"
            value={highPriorityPatients.toString().padStart(2, "0")}
            description="Flagged in this sample list"
            icon={HeartPulse}
            color="rose"
          />

          <WorkloadCard
            title="Listed care tasks"
            value={totalPendingTasks.toString().padStart(2, "0")}
            description="Across patients shown below"
            icon={ClipboardCheck}
            color="teal"
          />

          <WorkloadCard
            title="Care team"
            value="Assigned"
            description="Review the responsible clinician"
            icon={Stethoscope}
            color="blue"
          />
        </section>

        {/* Patient list */}
        <section className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm">
          <div className="flex flex-col justify-between gap-4 border-b border-slate-100 px-5 py-5 sm:flex-row sm:items-center sm:px-6">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#10243B] text-white">
                <UserRound size={20} />
              </div>

              <div>
                <h2 className="text-base font-bold text-[#10243B]">
                  Ward Patient Care
                </h2>

                <p className="mt-1 text-xs text-slate-500">
                  Review patient details, ward assignments, and pending care
                  tasks.
                </p>
              </div>
            </div>

            <div className="inline-flex items-center gap-2 self-start rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-600 sm:self-center">
              <span className="h-2 w-2 rounded-full bg-teal-500" />
              {patients.length} sample records
            </div>
          </div>

          <div className="p-3 sm:p-5">
            <NursingPatientList patients={patients} />
          </div>

          <div className="flex flex-col gap-2 border-t border-slate-100 bg-slate-50/60 px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
            <p className="text-xs text-slate-400">
              Patient details and task counts shown are sample data.
            </p>

            <div className="inline-flex items-center gap-2 text-xs font-medium text-slate-500">
              <CheckCircle2 size={14} className="text-teal-600" />
              Nursing overview
              <ArrowRight size={14} />
            </div>
          </div>
        </section>

        {/* Clinical reminder */}
        <section className="flex flex-col gap-3 rounded-2xl border border-teal-100 bg-gradient-to-r from-teal-50/80 to-white p-5 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <div className="flex items-start gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-teal-700 shadow-sm ring-1 ring-teal-100">
              <ClipboardCheck size={19} />
            </div>

            <div>
              <h3 className="text-sm font-bold text-[#10243B]">
                Before completing a nursing round
              </h3>

              <p className="mt-1 max-w-2xl text-xs leading-5 text-slate-500">
                Follow the documented care plan, verify patient identity,
                record observations in the appropriate clinical record, and
                escalate concerning findings through hospital procedures.
              </p>
            </div>
          </div>

          <span className="inline-flex items-center gap-2 self-start rounded-lg border border-teal-100 bg-white px-3 py-2 text-xs font-semibold text-teal-800 sm:self-center">
            <Sparkles size={14} />
            Care workflow
          </span>
        </section>
      </div>
    </AppShell>
  );
}

function WorkloadCard({
  title,
  value,
  description,
  icon: Icon,
  color,
}: {
  title: string;
  value: string;
  description: string;
  icon: typeof UserRound;
  color: "rose" | "teal" | "blue";
}) {
  const styles = {
    rose: {
      icon: "bg-rose-50 text-rose-700",
      accent: "bg-rose-500",
    },
    teal: {
      icon: "bg-teal-50 text-teal-700",
      accent: "bg-teal-500",
    },
    blue: {
      icon: "bg-blue-50 text-blue-700",
      accent: "bg-blue-500",
    },
  }[color];

  return (
    <div className="group relative overflow-hidden rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm transition duration-200 hover:-translate-y-0.5 hover:shadow-md">
      <div className={`absolute inset-x-0 top-0 h-1 ${styles.accent}`} />

      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-sm font-medium text-slate-500">{title}</p>
          <p className="mt-3 text-2xl font-bold tracking-tight text-[#10243B]">
            {value}
          </p>
        </div>

        <div
          className={`flex h-11 w-11 items-center justify-center rounded-xl ${styles.icon} transition group-hover:scale-105`}
        >
          <Icon size={21} />
        </div>
      </div>

      <p className="mt-4 text-xs text-slate-500">{description}</p>
    </div>
  );
}