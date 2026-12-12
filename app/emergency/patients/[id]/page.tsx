"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import {
  Activity,
  ArrowLeft,
  ArrowRight,
  Bed,
  CheckCircle2,
  Clock3,
  HeartPulse,
  Info,
  MapPin,
  ShieldAlert,
  Stethoscope,
  UserRound,
} from "lucide-react";

import AppShell from "@/components/layout/app-shell";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { NativeSelect } from "@/components/ui/native-select";
import { updateModuleRecord } from "@/lib/module-records";

export default function EmergencyPatientPage() {
  const router = useRouter();

  const [destination, setDestination] = useState("");
  const [bedUnit, setBedUnit] = useState("");

  async function completeDisposition() {
    if (!destination) {
      alert("Please select a disposition destination.");
      return;
    }

    if (
      ["IPD Admission", "ICU", "Observation"].includes(destination) &&
      !bedUnit.trim()
    ) {
      alert("Please enter the destination bed or unit.");
      return;
    }

    const patientRecordId = window.location.pathname.split("/").filter(Boolean).at(-1) ?? "";
    const status = destination === "IPD Admission" || destination === "ICU"
      ? "ADMITTED"
      : destination === "Observation"
        ? "OBSERVATION"
        : "DISCHARGED";
    try {
      await updateModuleRecord("emergency", patientRecordId, {
        status,
        data: {
          status,
          disposition: {
            destination,
            bedUnit: bedUnit.trim(),
            recordedAt: new Date().toISOString(),
          },
        },
      });
      alert("Disposition recorded successfully.");
      router.push("/emergency");
    } catch (error) {
      alert(error instanceof Error ? error.message : "Unable to record disposition.");
    }
  }

  return (
    <AppShell>
      <div className="mx-auto max-w-7xl space-y-6">
        {/* Back navigation */}
        <Button
          variant="ghost"
          onClick={() => router.push("/emergency")}
          className="h-9 gap-2 px-0 text-sm font-medium text-slate-600 hover:bg-transparent hover:text-teal-700"
        >
          <ArrowLeft size={17} />
          Back to Emergency
        </Button>

        {/* Emergency patient header */}
        <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#10243B] via-[#17364E] to-[#116B70] p-6 text-white shadow-lg sm:p-8">
          <div className="absolute -right-16 -top-20 h-64 w-64 rounded-full border border-white/10" />
          <div className="absolute -right-4 -top-8 h-40 w-40 rounded-full border border-white/10" />

          <div className="relative z-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-start">
            <div className="flex items-start gap-4">
              <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border border-white/15 bg-white/10">
                <UserRound size={32} strokeWidth={1.5} />
              </div>

              <div>
                <div className="mb-2 flex flex-wrap items-center gap-2">
                  <span className="text-xs font-semibold uppercase tracking-wider text-teal-100">
                    Emergency Patient
                  </span>
                  <span className="rounded-full border border-red-200/30 bg-red-400/20 px-3 py-1 text-xs font-bold tracking-wide text-red-100">
                    <span className="mr-1.5 inline-block h-1.5 w-1.5 rounded-full bg-red-300" />
                    CRITICAL
                  </span>
                </div>

                <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
                  Ravi Kumar
                </h1>

                <p className="mt-2 text-sm text-slate-200">
                  HOSP-2026-000140 · 62 years · Male
                </p>

                <div className="mt-4 flex flex-wrap gap-x-4 gap-y-2 text-sm text-slate-200">
                  <span className="flex items-center gap-2">
                    <Activity size={15} />
                    Emergency ID: ER-001
                  </span>
                  <span className="flex items-center gap-2">
                    <Stethoscope size={15} />
                    Dr. Arjun Mehta
                  </span>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-red-200/20 bg-red-400/10 p-4 sm:min-w-52">
              <div className="flex items-center gap-2 text-red-100">
                <ShieldAlert size={18} />
                <span className="text-xs font-semibold uppercase tracking-wide">
                  Triage priority
                </span>
              </div>
              <p className="mt-2 text-2xl font-bold">Critical</p>
              <p className="mt-1 text-xs leading-5 text-red-100/80">
                Immediate clinical attention required
              </p>
            </div>
          </div>

          <div className="relative z-10 mt-7 grid gap-4 border-t border-white/15 pt-5 sm:grid-cols-3">
            <HeaderDetail
              icon={Clock3}
              label="Arrival Time"
              value="09:12 AM"
            />
            <HeaderDetail
              icon={Activity}
              label="Current Status"
              value="Treatment in progress"
            />
            <HeaderDetail
              icon={MapPin}
              label="Assigned Bed"
              value="ER-04"
            />
          </div>
        </section>

        {/* Emergency overview */}
        <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <OverviewCard
            icon={Clock3}
            label="Arrival"
            value="09:12 AM"
            detail="Emergency registration"
            tone="blue"
          />
          <OverviewCard
            icon={HeartPulse}
            label="Patient Status"
            value="Treatment"
            detail="Active emergency care"
            tone="rose"
          />
          <OverviewCard
            icon={Stethoscope}
            label="Attending Doctor"
            value="Dr. Arjun Mehta"
            detail="Assigned clinician"
            tone="teal"
          />
          <OverviewCard
            icon={Bed}
            label="Emergency Bed"
            value="ER-04"
            detail="Current location"
            tone="violet"
          />
        </section>

        {/* Critical notice */}
        <div className="flex items-start gap-3 rounded-2xl border border-red-200 bg-red-50 p-4 sm:p-5">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-red-100 text-red-700">
            <ShieldAlert size={21} />
          </div>
          <div>
            <h2 className="text-sm font-bold text-red-900">
              Critical patient — clinical review required
            </h2>
            <p className="mt-1 text-sm leading-6 text-red-800">
              Follow the hospital&apos;s emergency escalation protocol. Clinical
              staff should verify current observations and treatment status
              directly before making care or transfer decisions.
            </p>
          </div>
        </div>

        <div className="grid items-start gap-6 xl:grid-cols-[minmax(0,1.25fr)_minmax(340px,0.85fr)]">
          {/* Left column */}
          <div className="space-y-6">
            {/* Vitals */}
            <Card className="overflow-hidden rounded-2xl border-slate-200 shadow-sm">
              <CardHeader className="border-b border-slate-100 px-5 py-5 sm:px-6">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-rose-50 text-rose-700">
                      <HeartPulse size={21} />
                    </div>
                    <div>
                      <CardTitle className="text-lg font-bold">
                        Emergency Vitals
                      </CardTitle>
                      <p className="mt-1 text-sm font-normal text-slate-500">
                        Recorded patient observations
                      </p>
                    </div>
                  </div>
                  <Badge variant="outline">Demo data</Badge>
                </div>
              </CardHeader>

              <CardContent className="grid gap-3 p-5 sm:grid-cols-2 sm:p-6 lg:grid-cols-3">
                <Vital label="Blood Pressure" value="148/92" unit="mmHg" />
                <Vital label="Pulse" value="108" unit="bpm" />
                <Vital label="Temperature" value="98.7" unit="°F" />
                <Vital label="SpO₂" value="94" unit="%" />
                <Vital label="Respiratory Rate" value="24" unit="/min" />
              </CardContent>
            </Card>

            {/* Workflow */}
            <Card className="overflow-hidden rounded-2xl border-slate-200 shadow-sm">
              <CardHeader className="border-b border-slate-100 px-5 py-5 sm:px-6">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-teal-50 text-teal-700">
                    <Activity size={21} />
                  </div>
                  <div>
                    <CardTitle className="text-lg font-bold">
                      Emergency Workflow
                    </CardTitle>
                    <p className="mt-1 text-sm font-normal text-slate-500">
                      Patient journey through emergency care
                    </p>
                  </div>
                </div>
              </CardHeader>

              <CardContent className="p-5 sm:p-6">
                <div className="space-y-0">
                  <Workflow
                    title="Patient Arrived"
                    time="09:12 AM"
                    completed
                    description="Emergency arrival registered"
                  />
                  <Workflow
                    title="Triage Completed"
                    time="09:16 AM"
                    completed
                    description="Priority assigned by triage staff"
                  />
                  <Workflow
                    title="Doctor Assessment"
                    time="09:18 AM"
                    completed
                    description="Initial medical assessment recorded"
                  />
                  <Workflow
                    title="Treatment Started"
                    time="09:20 AM"
                    completed
                    description="Emergency treatment initiated"
                  />
                  <Workflow
                    title="Disposition"
                    time="Pending"
                    description="Destination and transfer plan not recorded"
                  />
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Right column */}
          <div className="space-y-6">
            {/* Disposition */}
            <Card className="overflow-hidden rounded-2xl border-slate-200 shadow-sm">
              <CardHeader className="border-b border-slate-100 px-5 py-5">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
                    <Bed size={21} />
                  </div>
                  <div>
                    <CardTitle className="text-lg font-bold">
                      Disposition
                    </CardTitle>
                    <p className="mt-1 text-sm font-normal text-slate-500">
                      Plan the next care destination
                    </p>
                  </div>
                </div>
              </CardHeader>

              <CardContent className="space-y-5 p-5">
                <div>
                  <label
                    htmlFor="destination"
                    className="mb-2 block text-sm font-semibold text-slate-700"
                  >
                    Destination <span className="text-red-500">*</span>
                  </label>

                  <NativeSelect
                    id="destination"
                    value={destination}
                    onChange={(event) => setDestination(event.target.value)}
                    className="h-11 w-full rounded-xl border-slate-200 bg-white"
                  >
                    <option value="">Select destination</option>
                    <option value="IPD Admission">IPD Admission</option>
                    <option value="ICU">ICU</option>
                    <option value="Observation">Observation</option>
                    <option value="Discharge">Discharge</option>
                    <option value="Transfer">Transfer</option>
                  </NativeSelect>
                </div>

                <div>
                  <label
                    htmlFor="bedUnit"
                    className="mb-2 block text-sm font-semibold text-slate-700"
                  >
                    Bed / Unit
                    {["IPD Admission", "ICU", "Observation"].includes(
                      destination,
                    ) && <span className="ml-1 text-red-500">*</span>}
                  </label>

                  <Input
                    id="bedUnit"
                    value={bedUnit}
                    onChange={(event) => setBedUnit(event.target.value)}
                    placeholder="Enter bed or unit"
                    className="h-11 rounded-xl border-slate-200"
                  />
                  <p className="mt-2 text-xs leading-5 text-slate-400">
                    Verify availability with the responsible unit before
                    confirming a transfer.
                  </p>
                </div>

                <Button
                  onClick={completeDisposition}
                  className="h-11 w-full gap-2 bg-[#116B70] font-semibold text-white hover:bg-[#0D5559]"
                >
                  <CheckCircle2 size={17} />
                  Complete Disposition
                </Button>

                <p className="text-center text-xs leading-5 text-slate-400">
                  Demo only — this action does not update the hospital system.
                </p>
              </CardContent>
            </Card>

            {/* Capacity intelligence */}
            <Card className="overflow-hidden rounded-2xl border-amber-200 bg-white shadow-sm">
              <div className="h-1.5 bg-gradient-to-r from-amber-400 to-orange-500" />
              <CardHeader className="pb-3">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-50 text-amber-700">
                    <Activity size={21} />
                  </div>
                  <div>
                    <CardTitle className="text-base font-bold">
                      Capacity Intelligence
                    </CardTitle>
                    <p className="mt-1 text-xs text-slate-500">
                      Transfer readiness
                    </p>
                  </div>
                </div>
              </CardHeader>

              <CardContent className="space-y-4">
                <div className="rounded-xl border border-amber-100 bg-amber-50 p-4">
                  <p className="text-sm font-semibold text-amber-950">
                    Check downstream capacity
                  </p>
                  <p className="mt-2 text-sm leading-6 text-amber-900">
                    If admission is required, confirm the receiving ward or
                    ICU bed and communicate the transfer plan before
                    coordinating the move.
                  </p>
                </div>

                <Button
                  variant="outline"
                  onClick={() => router.push("/capacity")}
                  className="h-10 w-full justify-between border-amber-200 text-amber-900 hover:bg-amber-50"
                >
                  Review Hospital Capacity
                  <ArrowRight size={16} />
                </Button>
              </CardContent>
            </Card>

            {/* Patient safety */}
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
              <div className="flex items-start gap-3">
                <Info
                  size={19}
                  className="mt-0.5 shrink-0 text-slate-500"
                />
                <div>
                  <h3 className="text-sm font-bold text-slate-800">
                    Patient safety reminder
                  </h3>
                  <p className="mt-1 text-xs leading-5 text-slate-600">
                    Vital signs, triage level, bed availability and disposition
                    status shown here are sample values. Verify live clinical
                    records before taking action.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </AppShell>
  );
}

function HeaderDetail({
  icon: Icon,
  label,
  value,
}: {
  icon: typeof Clock3;
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-center gap-3">
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/10 text-teal-100">
        <Icon size={20} />
      </div>
      <div>
        <p className="text-xs text-slate-300">{label}</p>
        <p className="mt-1 text-sm font-semibold text-white">{value}</p>
      </div>
    </div>
  );
}

function OverviewCard({
  icon: Icon,
  label,
  value,
  detail,
  tone,
}: {
  icon: typeof Clock3;
  label: string;
  value: string;
  detail: string;
  tone: "blue" | "rose" | "teal" | "violet";
}) {
  const tones = {
    blue: "bg-blue-50 text-blue-700",
    rose: "bg-rose-50 text-rose-700",
    teal: "bg-teal-50 text-teal-700",
    violet: "bg-violet-50 text-violet-700",
  };

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
      <div className="flex items-center justify-between">
        <div className={`flex h-10 w-10 items-center justify-center rounded-xl ${tones[tone]}`}>
          <Icon size={20} />
        </div>
        <ArrowRight size={16} className="text-slate-300" />
      </div>
      <p className="mt-4 text-xs font-semibold uppercase tracking-wide text-slate-500">
        {label}
      </p>
      <p className="mt-2 break-words text-lg font-bold text-slate-900">
        {value}
      </p>
      <p className="mt-1 text-xs text-slate-500">{detail}</p>
    </div>
  );
}

function Vital({
  label,
  value,
  unit,
}: {
  label: string;
  value: string;
  unit: string;
}) {
  return (
    <div className="rounded-xl border border-slate-100 bg-slate-50/70 p-4 transition hover:border-teal-100 hover:bg-teal-50/30">
      <div className="flex items-center gap-2">
        <span className="h-2 w-2 rounded-full bg-teal-600" />
        <p className="text-xs font-medium text-slate-500">{label}</p>
      </div>

      <p className="mt-3 text-2xl font-bold tracking-tight text-slate-900">
        {value}
        {unit && (
          <span className="ml-1 text-xs font-medium text-slate-500">
            {unit}
          </span>
        )}
      </p>
    </div>
  );
}

function Workflow({
  title,
  time,
  completed = false,
  description,
}: {
  title: string;
  time: string;
  completed?: boolean;
  description: string;
}) {
  return (
    <div className="relative flex gap-3 pb-6 last:pb-0">
      {!completed && (
        <div className="absolute left-[15px] top-8 h-[calc(100%-2rem)] w-px bg-slate-200 last:hidden" />
      )}

      <div
        className={`relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full ${
          completed
            ? "bg-teal-50 text-teal-700"
            : "border border-slate-200 bg-white text-slate-400"
        }`}
      >
        {completed ? (
          <CheckCircle2 size={17} />
        ) : (
          <Clock3 size={16} />
        )}
      </div>

      <div className="min-w-0 flex-1 pt-0.5">
        <div className="flex flex-wrap items-start justify-between gap-2">
          <p className="text-sm font-semibold text-slate-900">{title}</p>
          <span
            className={`rounded-full px-2 py-1 text-xs font-medium ${
              completed
                ? "bg-teal-50 text-teal-700"
                : "bg-slate-100 text-slate-500"
            }`}
          >
            {time}
          </span>
        </div>
        <p className="mt-1 text-xs leading-5 text-slate-500">{description}</p>
      </div>
    </div>
  );
}