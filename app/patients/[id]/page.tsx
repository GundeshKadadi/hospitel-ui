
"use client";

import { Suspense, useCallback, useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import type { ReactNode } from "react";
import {
  Activity,
  ArrowLeft,
  ArrowRight,
  CalendarDays,
  Clock3,
  FileText,
  HeartPulse,
  MapPin,
  Phone,
  ShieldCheck,
  Stethoscope,
  UserRound,
} from "lucide-react";

import AppShell from "@/components/layout/app-shell";
import { Button } from "@/components/ui/button";
import { apiUrl } from "@/lib/api";

type Patient = {
  id: string;
  patientNumber: string;
  firstName: string;
  lastName: string;
  dateOfBirth: string | null;
  gender: string | null;
  bloodGroup: string | null;
  phone: string | null;
  email: string | null;
  address: string | null;
  emergencyName?: string | null;
  emergencyPhone?: string | null;
  emergencyRelation?: string | null;
  city?: string | null;
  state?: string | null;
  pincode?: string | null;
  allergies?: string | null;
  notes?: string | null;
  createdAt: string;
};

type PatientResponse = {
  success: boolean;
  message?: string;
  data?: Patient;
};

function formatDate(value: string | null | undefined) {
  if (!value) return "Not recorded";

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) return "Not recorded";

  return new Intl.DateTimeFormat("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(date);
}

function calculateAge(value: string | null) {
  if (!value) return null;

  const birthDate = new Date(value);

  if (Number.isNaN(birthDate.getTime())) return null;

  const today = new Date();
  let age = today.getFullYear() - birthDate.getFullYear();

  const birthdayHasNotOccurred =
    today.getMonth() < birthDate.getMonth() ||
    (today.getMonth() === birthDate.getMonth() &&
      today.getDate() < birthDate.getDate());

  if (birthdayHasNotOccurred) age--;

  return age >= 0 ? age : null;
}

function display(value: string | null | undefined) {
  return value?.trim() || "Not recorded";
}

function PatientDetailsContent() {
  const router = useRouter();
  const params = useParams<{ id: string }>();
  const patientId = params.id;

  const [patientState, setPatientState] = useState<{
    id: string;
    patient: Patient | null;
    error: string;
  } | null>(null);
  const [refreshing, setRefreshing] = useState(false);
  const isCurrentPatient = patientState?.id === patientId;
  const patient = isCurrentPatient ? patientState.patient : null;
  const error = isCurrentPatient ? patientState.error : "";
  const loading = !isCurrentPatient || refreshing;

  const fetchPatient = useCallback(async (signal?: AbortSignal) => {
    if (!patientId) return;

    try {
      const response = await fetch(
        apiUrl(`/patients/${encodeURIComponent(patientId)}`),
        { cache: "no-store", credentials: "include", signal },
      );

      const result: PatientResponse = await response.json();

      if (!response.ok || !result.success || !result.data) {
        throw new Error(
          result.message || "Unable to load patient details.",
        );
      }

      setPatientState({ id: patientId, patient: result.data, error: "" });
    } catch (err) {
      if (signal?.aborted) return;

      console.error("Failed to fetch patient:", err);

      setPatientState({
        id: patientId,
        patient: null,
        error:
          err instanceof Error
            ? err.message
            : "Unable to load patient details.",
      });
    } finally {
      if (!signal?.aborted) setRefreshing(false);
    }
  }, [patientId]);

  useEffect(() => {
    const controller = new AbortController();
    // eslint-disable-next-line react-hooks/set-state-in-effect -- updates follow the awaited API request
    void fetchPatient(controller.signal);

    return () => controller.abort();
  }, [fetchPatient]);

  const age = patient ? calculateAge(patient.dateOfBirth) : null;

  const fullName = patient
    ? `${patient.firstName} ${patient.lastName}`.trim()
    : "";

  const fullAddress = patient
    ? [
        patient.address,
        patient.city,
        patient.state,
        patient.pincode,
      ]
        .filter((part) => part?.trim())
        .join(", ")
    : "";

  if (loading) {
    return (
      <AppShell>
        <div className="mx-auto max-w-7xl space-y-6">
          <Button
            onClick={() => router.push("/patients")}
            variant="ghost"
            className="gap-2 px-0 text-slate-600"
          >
            <ArrowLeft size={17} />
            Back to Patients
          </Button>

          <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center shadow-sm">
            <div className="mx-auto h-9 w-9 animate-spin rounded-full border-4 border-teal-100 border-t-teal-700" />
            <p className="mt-4 text-sm font-medium text-slate-700">
              Loading patient details...
            </p>
          </div>
        </div>
      </AppShell>
    );
  }

  if (error || !patient) {
    return (
      <AppShell>
        <div className="mx-auto max-w-7xl space-y-5">
          <Button
            onClick={() => router.push("/patients")}
            variant="ghost"
            className="gap-2 px-0 text-slate-600"
          >
            <ArrowLeft size={17} />
            Back to Patients
          </Button>

          <section className="rounded-2xl border border-red-100 bg-white p-8 text-center shadow-sm">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-red-50 text-red-600">
              <UserRound size={23} />
            </div>

            <h1 className="mt-4 text-lg font-bold text-slate-900">
              Patient details unavailable
            </h1>

            <p className="mx-auto mt-2 max-w-lg text-sm text-slate-500">
              {error || "The requested patient could not be found."}
            </p>

            <div className="mt-5 flex justify-center gap-3">
              <Button
                onClick={() => {
                  setRefreshing(true);
                  void fetchPatient();
                }}
              >
                Try Again
              </Button>
              <Button
                variant="outline"
                onClick={() => router.push("/patients")}
              >
                Back to Patients
              </Button>
            </div>
          </section>
        </div>
      </AppShell>
    );
  }

  return (
    <AppShell>
      <div className="mx-auto max-w-7xl space-y-6">
        <Button
          onClick={() => router.push("/patients")}
          variant="ghost"
          className="h-9 gap-2 px-0 text-sm font-medium text-slate-600 hover:bg-transparent hover:text-teal-700"
        >
          <ArrowLeft size={17} />
          Back to Patients
        </Button>

        {/* Patient profile */}
        <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#10243B] via-[#173B55] to-[#116B70] p-6 text-white shadow-lg sm:p-8">
          <div className="absolute -right-16 -top-20 h-64 w-64 rounded-full border border-white/10" />
          <div className="absolute -right-4 -top-8 h-40 w-40 rounded-full border border-white/10" />

          <div className="relative z-10 flex flex-col justify-between gap-6 xl:flex-row xl:items-center">
            <div className="flex items-start gap-4">
              <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border border-white/15 bg-white/10">
                <UserRound size={34} strokeWidth={1.5} />
              </div>

              <div className="min-w-0">
                <div className="mb-2 flex flex-wrap items-center gap-2">
                  <span className="text-xs font-medium tracking-wide text-teal-100">
                    PATIENT PROFILE
                  </span>

                  <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-300/25 bg-emerald-400/15 px-2.5 py-1 text-xs font-semibold text-emerald-100">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-300" />
                    Registered
                  </span>
                </div>

                <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
                  {fullName}
                </h1>

                <p className="mt-2 text-sm text-slate-200">
                  UHID: {patient.patientNumber}
                </p>

                <div className="mt-4 flex flex-wrap gap-x-4 gap-y-2 text-sm text-slate-200">
                  <span>
                    {age !== null ? `${age} years` : "Age not recorded"} ·{" "}
                    {display(patient.gender)}
                  </span>
                  <span className="text-white/30">|</span>
                  <span>Blood Group: {display(patient.bloodGroup)}</span>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              <Button
                variant="outline"
                onClick={() => router.push("/patients")}
                className="border-white/25 bg-white/10 text-white hover:bg-white/20 hover:text-white"
              >
                Back to Patients
              </Button>

              <Button
                onClick={() => router.push("/appointments/new")}
                className="gap-2 bg-white text-[#10243B] hover:bg-teal-50"
              >
                <CalendarDays size={16} />
                New Encounter
              </Button>
            </div>
          </div>

          <div className="relative z-10 mt-7 grid gap-3 border-t border-white/15 pt-5 sm:grid-cols-3">
            <HeroDetail
              icon={Phone}
              label="Contact Number"
              value={display(patient.phone)}
            />
            <HeroDetail
              icon={MapPin}
              label="Location"
              value={
                [patient.city, patient.state]
                  .filter((part) => part?.trim())
                  .join(", ") || "Not recorded"
              }
            />
            <HeroDetail
              icon={CalendarDays}
              label="Registration Date"
              value={formatDate(patient.createdAt)}
            />
          </div>
        </section>
              
        {/* Current Admission */}
        <section className="space-y-3">
        <SectionHeading
            title="Current Admission"
            description="Overview of the patient's inpatient stay"
        />

        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <InfoCard
            icon={<HeartPulse size={20} />}
            label="Attending Doctor"
            value="Not assigned"
            detail="Doctor details will appear here"
            tone="teal"
            />

            <InfoCard
            icon={<MapPin size={20} />}
            label="Ward / Bed"
            value="Not assigned"
            detail="Ward and room details"
            tone="blue"
            />

            <InfoCard
            icon={<CalendarDays size={20} />}
            label="Admission Date"
            value="Not admitted"
            detail="Inpatient admission record"
            tone="violet"
            />

            <InfoCard
            icon={<Activity size={20} />}
            label="Clinical Diagnosis"
            value="Not recorded"
            detail="Current clinical diagnosis"
            tone="amber"
            />
        </div>
        </section>

        {/* Patient overview */}
        <section className="space-y-3">
          <SectionHeading
            title="Patient Overview"
            description="Registration details retrieved from the hospital database"
          />

          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <InfoCard
              icon={<UserRound size={20} />}
              label="Patient Name"
              value={fullName}
              detail={`UHID: ${patient.patientNumber}`}
              tone="teal"
            />

            <InfoCard
              icon={<Phone size={20} />}
              label="Contact Number"
              value={display(patient.phone)}
              detail={display(patient.email)}
              tone="blue"
            />

            <InfoCard
              icon={<CalendarDays size={20} />}
              label="Date of Birth"
              value={formatDate(patient.dateOfBirth)}
              detail={age !== null ? `${age} years old` : "Age not recorded"}
              tone="violet"
            />

            <InfoCard
              icon={<HeartPulse size={20} />}
              label="Blood Group"
              value={display(patient.bloodGroup)}
              detail={`Gender: ${display(patient.gender)}`}
              tone="amber"
            />
          </div>
        </section>

        {/* Patient information */}
        <div className="grid items-start gap-6 xl:grid-cols-[1.55fr_1fr]">
          <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
            <div className="flex items-center justify-between border-b border-slate-100 px-5 py-5 sm:px-6">
              <div>
                <h2 className="text-lg font-bold text-slate-900">
                  Patient Information
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                  Demographics and contact details
                </p>
              </div>

              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-teal-50 text-teal-700">
                <FileText size={21} />
              </div>
            </div>

            <div className="space-y-5 p-5 sm:p-6">
              <DetailRow
                label="Phone Number"
                value={display(patient.phone)}
                icon={<Phone size={16} />}
              />

              <DetailRow
                label="Email Address"
                value={display(patient.email)}
                icon={<FileText size={16} />}
              />

              <DetailRow
                label="Address"
                value={fullAddress || "Not recorded"}
                icon={<MapPin size={16} />}
              />

              <DetailRow
                label="Emergency Contact"
                value={display(patient.emergencyName)}
                icon={<ShieldCheck size={16} />}
              />

              <DetailRow
                label="Emergency Phone"
                value={display(patient.emergencyPhone)}
                icon={<Phone size={16} />}
              />

              <DetailRow
                label="Emergency Relation"
                value={display(patient.emergencyRelation)}
                icon={<UserRound size={16} />}
              />

              <div className="grid grid-cols-2 gap-4 border-t border-slate-100 pt-5">
                <div className="rounded-xl bg-slate-50 p-3">
                  <p className="text-xs text-slate-500">Blood Group</p>
                  <p className="mt-1 text-lg font-bold text-slate-900">
                    {display(patient.bloodGroup)}
                  </p>
                </div>

                <div className="rounded-xl bg-slate-50 p-3">
                  <p className="text-xs text-slate-500">Age / Gender</p>
                  <p className="mt-1 text-sm font-bold text-slate-900">
                    {age !== null ? `${age} yrs` : "Unknown"} ·{" "}
                    {display(patient.gender)}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-2 rounded-xl border border-teal-100 bg-teal-50/60 p-3">
                <ShieldCheck
                  size={17}
                  className="mt-0.5 shrink-0 text-teal-700"
                />
                <p className="text-xs leading-5 text-slate-600">
                  Patient identity and contact information should only be
                  accessed by authorized hospital personnel.
                </p>
              </div>
            </div>
          </section>

          <div className="space-y-6">
            <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
              <div className="border-b border-slate-100 px-5 py-5">
                <h2 className="text-lg font-bold text-slate-900">
                  Medical Information
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                  Information provided during registration
                </p>
              </div>

              <div className="space-y-5 p-5">
                <DetailRow
                  label="Known Allergies"
                  value={display(patient.allergies)}
                  icon={<HeartPulse size={16} />}
                />

                <DetailRow
                  label="Registration Notes"
                  value={display(patient.notes)}
                  icon={<FileText size={16} />}
                />
              </div>
            </section>

            <section className="rounded-2xl border border-teal-100 bg-teal-50/60 p-5">
              <div className="flex items-start gap-3">
                <ShieldCheck
                  size={20}
                  className="mt-0.5 shrink-0 text-teal-700"
                />
                <div>
                  <h2 className="font-bold text-slate-900">
                    Patient record
                  </h2>
                  <p className="mt-1 text-sm leading-6 text-slate-600">
                    Registered on {formatDate(patient.createdAt)}. Admission,
                    clinical timeline, vitals, and visit history will appear
                    here when those modules are connected to the backend.
                  </p>
                </div>
              </div>
            </section>
          </div>
        </div>
              
        {/* Clinical Timeline and Doctor Details */}
        <div className="grid items-start gap-6 xl:grid-cols-[1.55fr_1fr]">
        <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
            <div className="flex items-center justify-between border-b border-slate-100 px-5 py-5 sm:px-6">
            <div>
                <h2 className="text-lg font-bold text-slate-900">
                Clinical Timeline
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                Recent patient activity and care milestones
                </p>
            </div>

            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-teal-50 text-teal-700">
                <Clock3 size={21} />
            </div>
            </div>

            <div className="p-6">
            <div className="flex flex-col items-center py-8 text-center">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-slate-100 text-slate-500">
                <Activity size={23} />
                </div>
                <h3 className="mt-4 font-semibold text-slate-800">
                No clinical activity yet
                </h3>
                <p className="mt-2 max-w-sm text-sm leading-6 text-slate-500">
                Doctor rounds, vitals, admissions, and other patient
                activities will appear here when those records are connected.
                </p>
            </div>
            </div>
        </section>

        {/* Doctor Details */}
        <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
            <div className="border-b border-slate-100 px-5 py-5 sm:px-6">
            <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-teal-50 text-teal-700">
                <Stethoscope size={21} />
                </div>

                <div>
                <h2 className="text-lg font-bold text-slate-900">
                    Doctor Details
                </h2>
                <p className="mt-0.5 text-sm text-slate-500">
                    Assigned doctor and department
                </p>
                </div>
            </div>
            </div>

            <div className="space-y-5 p-5 sm:p-6">
            <DetailRow
                label="Attending Doctor"
                value="Not assigned"
                icon={<UserRound size={16} />}
            />

            <DetailRow
                label="Department"
                value="Not assigned"
                icon={<HeartPulse size={16} />}
            />

            <DetailRow
                label="Current Ward"
                value="Not assigned"
                icon={<MapPin size={16} />}
            />

            <div className="rounded-xl border border-teal-100 bg-teal-50/60 p-3">
                <p className="text-xs leading-5 text-slate-600">
                Doctor assignments will appear here when the admission
                and doctor assignment workflows are connected.
                </p>
            </div>
            </div>
        </section>
        </div>

        {/* Visit History */}
        <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="flex flex-col gap-3 border-b border-slate-100 p-5 sm:flex-row sm:items-center sm:justify-between sm:px-6">
            <div>
            <h2 className="text-lg font-bold text-slate-900">
                Visit History
            </h2>
            <p className="mt-1 text-sm text-slate-500">
                Previous and current encounters
            </p>
            </div>

            <span className="w-fit rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600">
            0 records
            </span>
        </div>

        <div className="p-6">
            <div className="flex flex-col items-center py-8 text-center">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-slate-100 text-slate-500">
                <CalendarDays size={23} />
            </div>
            <h3 className="mt-4 font-semibold text-slate-800">
                No visits recorded
            </h3>
            <p className="mt-2 max-w-sm text-sm leading-6 text-slate-500">
                OPD consultations and IPD admissions will appear here
                after the encounter and admission modules are connected.
            </p>
            </div>
        </div>
        </section>

        {/* Related modules */}
        <section className="space-y-3">
          <SectionHeading
            title="Patient Care & Records"
            description="Quick access to related clinical and administrative areas"
          />

          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <ModuleCard
              icon={Activity}
              title="Vitals"
              description="Patient observations and vital signs"
              onClick={() => router.push("/nursing")}
            />

            <ModuleCard
              icon={FileText}
              title="Lab Reports"
              description="Laboratory investigations and results"
              onClick={() => router.push("/laboratory")}
            />

            <ModuleCard
              icon={HeartPulse}
              title="Billing"
              description="Patient charges, payments and invoices"
              onClick={() => router.push("/billing")}
            />

            <ModuleCard
              icon={ShieldCheck}
              title="Documents"
              description="Medical records and patient documents"
              onClick={() => router.push("/patients")}
            />
          </div>
        </section>
      </div>
    </AppShell>
  );
}

function HeroDetail({
  icon: Icon,
  label,
  value,
}: {
  icon: typeof UserRound;
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-center gap-3">
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/10 text-teal-100">
        <Icon size={20} />
      </div>
      <div className="min-w-0">
        <p className="text-xs text-slate-300">{label}</p>
        <p className="mt-1 truncate text-sm font-semibold text-white">
          {value}
        </p>
      </div>
    </div>
  );
}

function SectionHeading({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <div>
      <h2 className="text-lg font-bold text-slate-900">{title}</h2>
      <p className="mt-1 text-sm text-slate-500">{description}</p>
    </div>
  );
}

function InfoCard({
  icon,
  label,
  value,
  detail,
  tone,
}: {
  icon: ReactNode;
  label: string;
  value: string;
  detail: string;
  tone: "teal" | "blue" | "violet" | "amber";
}) {
  const tones = {
    teal: "bg-teal-50 text-teal-700",
    blue: "bg-blue-50 text-blue-700",
    violet: "bg-violet-50 text-violet-700",
    amber: "bg-amber-50 text-amber-700",
  };

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition duration-200 hover:-translate-y-0.5 hover:shadow-md">
      <div className="flex items-center justify-between gap-3">
        <div
          className={`flex h-10 w-10 items-center justify-center rounded-xl ${tones[tone]}`}
        >
          {icon}
        </div>
        <ArrowRight size={16} className="text-slate-300" />
      </div>

      <p className="mt-4 text-xs font-semibold uppercase tracking-wide text-slate-500">
        {label}
      </p>
      <p className="mt-2 break-words text-sm font-bold leading-6 text-slate-900">
        {value}
      </p>
      <p className="mt-1 break-words text-xs leading-5 text-slate-500">
        {detail}
      </p>
    </div>
  );
}

function DetailRow({
  icon,
  label,
  value,
}: {
  icon?: ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-start gap-3">
      {icon && (
        <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-slate-50 text-slate-500">
          {icon}
        </div>
      )}

      <div className="min-w-0 flex-1">
        <p className="text-xs font-medium text-slate-400">{label}</p>
        <p className="mt-1 break-words text-sm font-medium text-slate-800">
          {value}
        </p>
      </div>
    </div>
  );
}

function ModuleCard({
  icon: Icon,
  title,
  description,
  onClick,
}: {
  icon: typeof UserRound;
  title: string;
  description: string;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="group flex w-full flex-col rounded-2xl border border-slate-200 bg-white p-5 text-left shadow-sm transition duration-200 hover:-translate-y-0.5 hover:border-teal-200 hover:shadow-md"
    >
      <div className="flex w-full items-start justify-between gap-3">
        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-teal-50 text-teal-700 transition group-hover:bg-teal-100">
          <Icon size={21} />
        </div>
        <ArrowRight
          size={17}
          className="mt-1 text-slate-300 transition group-hover:translate-x-1 group-hover:text-teal-700"
        />
      </div>

      <h3 className="mt-4 font-bold text-slate-900">{title}</h3>
      <p className="mt-1 text-sm leading-5 text-slate-500">{description}</p>

      <span className="mt-4 text-xs font-semibold text-teal-700">
        Open module
      </span>
    </button>
  );
}

export default function PatientDetailsPage() {
  return (
    <Suspense fallback={null}>
      <PatientDetailsContent />
    </Suspense>
  );
}
