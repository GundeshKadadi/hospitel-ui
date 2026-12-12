"use client";

import { useRouter } from "next/navigation";
import {
  Activity,
  AlertTriangle,
  ArrowRight,
  Bed,
  Clock3,
  HeartPulse,
  Plus,
  ShieldAlert,
  Stethoscope,
} from "lucide-react";

import AppShell from "@/components/layout/app-shell";
import EmergencyStatCard from "@/components/emergency/emergency-stat-card";
import EmergencyQueue, {
  type EmergencyPatient,
} from "@/components/emergency/emergency-queue";
import { Button } from "@/components/ui/button";
import { recordNumber, recordText } from "@/lib/module-records";
import { useModuleRecords } from "@/lib/use-module-records";

type EmergencyData = Record<string, unknown>;

export default function EmergencyPage() {
  const router = useRouter();
  const { records } = useModuleRecords<EmergencyData>("emergency");
  const patients: EmergencyPatient[] = records.map((record) => {
    const data = record.data;
    const rawTriage = recordText(data, "triageLevel", "URGENT").toUpperCase();
    const rawStatus = recordText(data, "status", record.status).toUpperCase();
    return {
      id: record.id,
      patientId: recordText(data, "patientId", "Not linked"),
      name: recordText(data, "name", record.title),
      age: recordNumber(data, "age"),
      gender: recordText(data, "gender", "Not specified"),
      arrivalTime: recordText(data, "arrivalTime", record.createdAt),
      triageLevel: ["CRITICAL", "URGENT", "NON_URGENT"].includes(rawTriage)
        ? rawTriage as EmergencyPatient["triageLevel"]
        : "URGENT",
      chiefComplaint: recordText(data, "chiefComplaint", "Not recorded"),
      doctor: recordText(data, "doctor", "Not assigned"),
      status: ["WAITING", "TRIAGE", "TREATMENT", "OBSERVATION", "ADMITTED", "DISCHARGED"].includes(rawStatus)
        ? rawStatus as EmergencyPatient["status"]
        : "WAITING",
      waitingTime: recordText(data, "waitingTime", "--"),
    };
  });
  const triageSummary = [
    { label: "Critical", count: patients.filter((patient) => patient.triageLevel === "CRITICAL").length, color: "bg-red-500", text: "text-red-700", background: "bg-red-50" },
    { label: "Urgent", count: patients.filter((patient) => patient.triageLevel === "URGENT").length, color: "bg-amber-500", text: "text-amber-700", background: "bg-amber-50" },
    { label: "Non-urgent", count: patients.filter((patient) => patient.triageLevel === "NON_URGENT").length, color: "bg-emerald-500", text: "text-emerald-700", background: "bg-emerald-50" },
  ];

  return (
    <AppShell>
      <div className="space-y-6">
        {/* Emergency header */}
        <section className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-[#10243B] via-[#17364F] to-[#7F2637] p-5 text-white shadow-sm sm:p-7">
          <div className="pointer-events-none absolute -right-12 -top-20 h-64 w-64 rounded-full border border-white/10" />
          <div className="pointer-events-none absolute -right-3 -top-12 h-48 w-48 rounded-full border border-white/10" />

          <div className="relative flex flex-col justify-between gap-5 lg:flex-row lg:items-center">
            <div>
              <div className="mb-3 flex items-center gap-2">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-red-400/15 text-red-100">
                  <HeartPulse size={18} />
                </span>
                <span className="text-xs font-semibold uppercase tracking-[0.16em] text-red-100">
                  Emergency services
                </span>
              </div>

              <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
                Emergency Department
              </h1>

              <p className="mt-2 max-w-xl text-sm leading-6 text-slate-200">
                Monitor emergency arrivals, review triage priorities, and
                coordinate patient treatment and observation.
              </p>
            </div>

            <Button
              onClick={() => router.push("/emergency/new")}
              className="h-11 gap-2 self-start rounded-xl bg-white px-5 font-semibold text-[#10243B] shadow-sm hover:bg-red-50 lg:self-auto"
            >
              <Plus size={17} />
              Register Emergency Patient
            </Button>
          </div>
        </section>

        {/* Emergency statistics */}
        <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-5">
          <EmergencyStatCard
            title="ER Patients"
            value="27"
            description="Today's emergency visits"
            icon={HeartPulse}
          />

          <EmergencyStatCard
            title="Waiting"
            value="8"
            description="Waiting for treatment"
            icon={Clock3}
          />

          <EmergencyStatCard
            title="Critical"
            value="3"
            description="Critical patients"
            icon={AlertTriangle}
          />

          <EmergencyStatCard
            title="ER Beds"
            value="18/24"
            description="75% occupied"
            icon={Bed}
          />

          <EmergencyStatCard
            title="Avg Waiting"
            value="23 min"
            description="Arrival to treatment"
            icon={Stethoscope}
          />
        </section>

        {/* Attention banner */}
        <section className="rounded-2xl border border-red-200 bg-gradient-to-r from-red-50 to-white p-4 sm:p-5">
          <div className="flex items-start gap-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-red-100 text-red-700">
              <ShieldAlert size={21} />
            </span>

            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="text-sm font-bold text-red-950">
                  Emergency queue attention
                </h2>
                <span className="rounded-full bg-red-100 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-red-700">
                  Review required
                </span>
              </div>

              <p className="mt-1.5 text-sm leading-6 text-red-900/80">
                The demo summary reports 8 patients waiting, with 3 exceeding
                the 30-minute treatment-start target. Review clinical triage
                and escalation requirements promptly.
              </p>
            </div>
          </div>
        </section>

        {/* Queue and triage overview */}
        <section className="grid items-start gap-5 xl:grid-cols-[minmax(0,1fr)_300px]">
          <div className="min-w-0">
            <div className="mb-4">
              <h2 className="text-base font-bold text-slate-900">
                Emergency Queue
              </h2>
              <p className="mt-1 text-xs text-slate-500">
                Patient arrivals, triage categories, and treatment status
              </p>
            </div>

            <EmergencyQueue patients={patients} />
          </div>

          <aside className="space-y-5">
            {/* Triage breakdown */}
            <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <h2 className="text-sm font-bold text-slate-900">
                    Triage overview
                  </h2>
                  <p className="mt-1 text-xs text-slate-500">
                    Demo patient distribution
                  </p>
                </div>

                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-rose-50 text-rose-600">
                  <Activity size={18} />
                </span>
              </div>

              <div className="mt-5 flex h-2.5 overflow-hidden rounded-full bg-slate-100">
                {triageSummary.map((item) => (
                  <div
                    key={item.label}
                    className={`${item.color} h-full`}
                    style={{ width: `${(item.count / 27) * 100}%` }}
                    title={`${item.label}: ${item.count}`}
                  />
                ))}
              </div>

              <div className="mt-5 space-y-3">
                {triageSummary.map((item) => (
                  <div
                    key={item.label}
                    className="flex items-center justify-between gap-3"
                  >
                    <div className="flex items-center gap-2.5">
                      <span
                        className={`h-2.5 w-2.5 rounded-full ${item.color}`}
                      />
                      <span className="text-xs text-slate-600">
                        {item.label}
                      </span>
                    </div>

                    <span
                      className={`rounded-lg px-2.5 py-1 text-xs font-bold ${item.background} ${item.text}`}
                    >
                      {item.count}
                    </span>
                  </div>
                ))}
              </div>

              <p className="mt-4 border-t border-slate-100 pt-3 text-[11px] leading-5 text-slate-500">
                These totals are illustrative and are not calculated from the
                queue records below.
              </p>
            </div>

            {/* Bed availability */}
            <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
                  <Bed size={19} />
                </span>

                <div>
                  <h2 className="text-sm font-bold text-slate-900">
                    Emergency beds
                  </h2>
                  <p className="mt-1 text-xs text-slate-500">
                    Sample capacity summary
                  </p>
                </div>
              </div>

              <div className="mt-5 flex items-end justify-between">
                <div>
                  <p className="text-3xl font-bold tracking-tight text-[#10243B]">
                    18
                    <span className="ml-1 text-base font-medium text-slate-400">
                      / 24
                    </span>
                  </p>
                  <p className="mt-1 text-xs text-slate-500">Beds occupied</p>
                </div>

                <span className="rounded-lg bg-amber-50 px-2.5 py-1.5 text-xs font-bold text-amber-700">
                  75%
                </span>
              </div>

              <div
                className="mt-4 h-2.5 overflow-hidden rounded-full bg-slate-100"
                role="progressbar"
                aria-label="Emergency bed occupancy"
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={75}
              >
                <div className="h-full w-3/4 rounded-full bg-gradient-to-r from-teal-500 to-amber-400" />
              </div>

              <div className="mt-3 flex items-center justify-between text-xs">
                <span className="text-slate-500">Available capacity</span>
                <span className="font-semibold text-teal-700">6 beds</span>
              </div>

              <Button
                variant="outline"
                onClick={() => router.push("/wards")}
                className="mt-5 h-10 w-full gap-2 rounded-xl border-slate-200 text-sm font-semibold text-slate-700 hover:border-teal-200 hover:bg-teal-50 hover:text-teal-800"
              >
                View Beds & Wards
                <ArrowRight size={15} />
              </Button>
            </div>

            {/* Safety reminder */}
            <div className="rounded-2xl border border-amber-200 bg-amber-50/70 p-4">
              <div className="flex gap-3">
                <AlertTriangle
                  size={18}
                  className="mt-0.5 shrink-0 text-amber-700"
                />
                <div>
                  <h3 className="text-xs font-bold text-amber-950">
                    Clinical priority
                  </h3>
                  <p className="mt-1 text-xs leading-5 text-amber-900/80">
                    Always follow clinical triage protocols. This dashboard
                    demo does not replace professional assessment or real-time
                    emergency monitoring.
                  </p>
                </div>
              </div>
            </div>
          </aside>
        </section>
      </div>
    </AppShell>
  );
}
