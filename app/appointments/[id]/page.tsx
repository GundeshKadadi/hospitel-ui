"use client";

import { Suspense, useCallback, useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import {
  ArrowLeft,
  CalendarClock,
  CalendarDays,
  CheckCircle2,
  Clock3,
  ClipboardCheck,
  FileText,
  HeartPulse,
  LoaderCircle,
  RefreshCw,
  Stethoscope,
  UserRound,
  AlertCircle,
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
import { apiUrl } from "@/lib/api";

type AppointmentStatus =
  | "SCHEDULED"
  | "CONFIRMED"
  | "CHECKED_IN"
  | "IN_CONSULTATION"
  | "COMPLETED"
  | "CANCELLED"
  | "NO_SHOW";

type Appointment = {
  id: string;
  appointmentNumber: string;
  patientId: string;
  doctorId: string;
  scheduledAt: string;
  type: string;
  status: AppointmentStatus;
  reason?: string | null;
  notes?: string | null;
  patient?: {
    id: string;
    patientNumber: string;
    firstName: string;
    lastName: string;
    phone?: string | null;
    gender?: string | null;
  };
  doctor?: {
    id: string;
    firstName: string;
    lastName: string;
    department: string;
    specialization: string;
  };
};

const statusLabels: Record<AppointmentStatus, string> = {
  SCHEDULED: "Scheduled",
  CONFIRMED: "Confirmed",
  CHECKED_IN: "Checked In",
  IN_CONSULTATION: "In Consultation",
  COMPLETED: "Completed",
  CANCELLED: "Cancelled",
  NO_SHOW: "No Show",
};

const workflowStages: {
  status: AppointmentStatus;
  title: string;
  description: string;
}[] = [
  {
    status: "SCHEDULED",
    title: "Appointment Created",
    description: "Appointment registered in the system",
  },
  {
    status: "CONFIRMED",
    title: "Patient Confirmed",
    description: "Appointment confirmation recorded",
  },
  {
    status: "CHECKED_IN",
    title: "Patient Checked In",
    description: "Patient arrival recorded",
  },
  {
    status: "IN_CONSULTATION",
    title: "Doctor Consultation",
    description: "Consultation in progress",
  },
  {
    status: "COMPLETED",
    title: "Appointment Completed",
    description: "Consultation completed",
  },
];

function formatDate(value: string) {
  return new Date(value).toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

function formatTime(value: string) {
  return new Date(value).toLocaleTimeString("en-US", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  });
}

function displayType(type: string) {
  if (type === "FOLLOW_UP") return "Follow Up";
  if (type === "EMERGENCY") return "Emergency";
  if (type === "OPD") return "OPD Visit";
  return type.replaceAll("_", " ");
}

function getStatusBadgeClass(status: AppointmentStatus) {
  if (status === "CANCELLED" || status === "NO_SHOW") {
    return "border border-rose-200 bg-rose-50 text-rose-700";
  }

  if (status === "COMPLETED") {
    return "border border-emerald-200 bg-emerald-50 text-emerald-700";
  }

  if (
    status === "CHECKED_IN" ||
    status === "IN_CONSULTATION"
  ) {
    return "border border-amber-200 bg-amber-50 text-amber-800";
  }

  if (status === "CONFIRMED") {
    return "border border-blue-200 bg-blue-50 text-blue-700";
  }

  return "border border-slate-200 bg-slate-100 text-slate-700";
}

function AppointmentDetailsContent() {
  const router = useRouter();
  const params = useParams<{ id: string }>();
  const appointmentId = params.id;

  const [appointmentState, setAppointmentState] = useState<{
    id: string;
    appointment: Appointment | null;
    error: string;
  } | null>(null);
  const [refreshing, setRefreshing] = useState(false);
  const [updating, setUpdating] = useState(false);
  const [actionError, setActionError] = useState<{
    id: string;
    message: string;
  } | null>(null);
  const [message, setMessage] = useState("");
  const isCurrentAppointment = appointmentState?.id === appointmentId;
  const appointment = isCurrentAppointment
    ? appointmentState.appointment
    : null;
  const loading = !isCurrentAppointment || refreshing;
  const error = isCurrentAppointment
    ? appointmentState.error || (
        actionError?.id === appointmentId ? actionError.message : ""
      )
    : "";

  const loadAppointment = useCallback(async (signal?: AbortSignal) => {
    if (!appointmentId) return;

    try {
      const response = await fetch(
        apiUrl(`/appointments/${encodeURIComponent(appointmentId)}`),
        { cache: "no-store", credentials: "include", signal },
      );

      const result = await response.json();

      if (!response.ok || result.success === false) {
        throw new Error(
          result.message || "Unable to load appointment details.",
        );
      }

      if (!result.data) {
        throw new Error("Appointment details were not returned by the API.");
      }

      setAppointmentState({
        id: appointmentId,
        appointment: result.data,
        error: "",
      });
    } catch (err) {
      if (signal?.aborted) return;

      setAppointmentState({
        id: appointmentId,
        appointment: null,
        error:
          err instanceof Error
            ? err.message
            : "Unable to load appointment details.",
      });
    } finally {
      if (!signal?.aborted) setRefreshing(false);
    }
  }, [appointmentId]);

  useEffect(() => {
    const controller = new AbortController();
    // eslint-disable-next-line react-hooks/set-state-in-effect -- updates follow the awaited API request
    void loadAppointment(controller.signal);

    return () => controller.abort();
  }, [loadAppointment]);

  async function updateStatus(nextStatus: AppointmentStatus) {
    if (!appointment) return;

    const confirmationMessage =
      nextStatus === "CANCELLED"
        ? "Are you sure you want to cancel this appointment?"
        : `Update appointment status to ${statusLabels[nextStatus]}?`;

    if (!window.confirm(confirmationMessage)) return;

    setUpdating(true);
    setActionError(null);
    setMessage("");

    try {
      const response = await fetch(
        apiUrl(`/appointments/${encodeURIComponent(appointment.id)}/status`),
        {
          method: "PATCH",
          credentials: "include",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ status: nextStatus }),
        },
      );

      const result = await response.json();

      if (!response.ok || result.success === false) {
        throw new Error(
          result.message || "Unable to update appointment status.",
        );
      }

      if (result.data) {
        setAppointmentState((current) =>
          current?.id === appointmentId && current.appointment
            ? {
                ...current,
                appointment: { ...current.appointment, ...result.data },
              }
            : current,
        );
      } else {
        setAppointmentState((current) =>
          current?.id === appointmentId && current.appointment
            ? {
                ...current,
                appointment: { ...current.appointment, status: nextStatus },
              }
            : current,
        );
      }

      setMessage(`Appointment status updated to ${statusLabels[nextStatus]}.`);
    } catch (err) {
      setActionError({
        id: appointmentId,
        message:
          err instanceof Error
            ? err.message
            : "Unable to update appointment status.",
      });
    } finally {
      setUpdating(false);
    }
  }

  const patientName = appointment?.patient
    ? `${appointment.patient.firstName} ${appointment.patient.lastName}`
    : "Patient details unavailable";

  const doctorName = appointment?.doctor
    ? `Dr ${appointment.doctor.firstName} ${appointment.doctor.lastName}`
    : "Doctor details unavailable";

  const initials = appointment?.patient
    ? `${appointment.patient.firstName.charAt(0)}${appointment.patient.lastName.charAt(0)}`.toUpperCase()
    : "PT";

  const currentStageIndex = appointment
    ? workflowStages.findIndex(
        (stage) => stage.status === appointment.status,
      )
    : -1;

  const isTerminal =
    appointment?.status === "COMPLETED" ||
    appointment?.status === "CANCELLED" ||
    appointment?.status === "NO_SHOW";

  const canStartConsultation =
    appointment?.status === "CHECKED_IN" ||
    appointment?.status === "CONFIRMED" ||
    appointment?.status === "SCHEDULED";

  const consultationStatus =
    appointment?.status === "CHECKED_IN"
      ? "Waiting for doctor"
      : appointment?.status === "IN_CONSULTATION"
        ? "Consultation in progress"
        : appointment?.status === "COMPLETED"
          ? "Consultation completed"
          : appointment?.status === "CANCELLED"
            ? "Appointment cancelled"
            : appointment?.status === "NO_SHOW"
              ? "Patient did not attend"
              : appointment?.status === "CONFIRMED"
                ? "Appointment confirmed"
                : "Appointment scheduled";

  return (
    <AppShell>
      <div className="mx-auto max-w-7xl space-y-6">
        <Button
          variant="ghost"
          onClick={() => router.push("/appointments")}
          className="gap-2 text-slate-600 hover:bg-teal-50 hover:text-teal-800"
        >
          <ArrowLeft size={16} />
          Back to Appointments
        </Button>

        {error && (
          <div
            role="alert"
            className="flex flex-col gap-3 rounded-xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-800 sm:flex-row sm:items-center sm:justify-between"
          >
            <div className="flex items-start gap-2">
              <AlertCircle size={18} className="mt-0.5 shrink-0" />
              <p>{error}</p>
            </div>

            <Button
              variant="outline"
              onClick={() => {
                setRefreshing(true);
                setActionError(null);
                void loadAppointment();
              }}
              disabled={loading}
              className="w-fit gap-2"
            >
              <RefreshCw size={15} />
              Retry
            </Button>
          </div>
        )}

        {message && (
          <div
            role="status"
            className="flex items-center gap-2 rounded-xl border border-teal-200 bg-teal-50 p-4 text-sm text-teal-800"
          >
            <CheckCircle2 size={18} />
            {message}
          </div>
        )}

        {loading ? (
          <div className="flex min-h-72 items-center justify-center gap-3 text-sm text-slate-500">
            <LoaderCircle size={22} className="animate-spin" />
            Loading appointment details...
          </div>
        ) : !appointment ? (
          <Card className="rounded-2xl border-slate-200">
            <CardContent className="flex min-h-56 flex-col items-center justify-center gap-3 p-6 text-center">
              <AlertCircle size={30} className="text-slate-400" />
              <h1 className="text-lg font-bold text-slate-900">
                Appointment not found
              </h1>
              <p className="text-sm text-slate-500">
                Check the appointment ID or return to the appointment list.
              </p>
              <Button
                onClick={() => router.push("/appointments")}
                className="bg-[#116B70] hover:bg-[#0D5559]"
              >
                Back to Appointments
              </Button>
            </CardContent>
          </Card>
        ) : (
          <>
            {/* Patient hero */}
            <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#10243B] via-[#173B55] to-[#116B70] p-6 text-white shadow-lg sm:p-8">
              <div className="pointer-events-none absolute -right-12 -top-16 h-56 w-56 rounded-full border border-white/10" />
              <div className="pointer-events-none absolute -right-2 -top-6 h-36 w-36 rounded-full border border-white/10" />

              <div className="relative z-10 flex flex-col justify-between gap-5 lg:flex-row lg:items-center">
                <div className="flex items-start gap-4">
                  <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border border-white/15 bg-white/10 text-xl font-bold text-teal-100">
                    {initials}
                  </div>

                  <div>
                    <div className="mb-2 flex flex-wrap items-center gap-2">
                      <span className="text-xs font-medium text-teal-100">
                        {appointment.appointmentNumber}
                      </span>
                      <Badge className={getStatusBadgeClass(appointment.status)}>
                        {statusLabels[appointment.status]}
                      </Badge>
                    </div>

                    <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
                      {patientName}
                    </h1>

                    <p className="mt-2 text-sm text-slate-200">
                      Patient ID:{" "}
                      {appointment.patient?.patientNumber ??
                        appointment.patientId}
                    </p>

                    <div className="mt-3 flex flex-wrap gap-x-4 gap-y-2 text-sm text-slate-200">
                      <span className="inline-flex items-center gap-2">
                        <HeartPulse size={15} />
                        {appointment.doctor?.department ?? "Department unavailable"}
                      </span>
                      <span className="inline-flex items-center gap-2">
                        <Stethoscope size={15} />
                        {doctorName}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="relative rounded-2xl border border-white/15 bg-white/10 p-4 lg:min-w-56">
                  <p className="text-xs font-medium text-slate-300">
                    Consultation status
                  </p>
                  <div className="mt-2 flex items-center gap-2">
                    <span
                      className={`h-2.5 w-2.5 rounded-full ${
                        isTerminal ? "bg-slate-300" : "animate-pulse bg-amber-300"
                      }`}
                    />
                    <span className="text-lg font-bold">
                      {consultationStatus}
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-slate-300">
                    Live appointment status
                  </p>
                </div>
              </div>
            </section>

            {/* Appointment summary */}
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
              <SummaryCard
                icon={CalendarDays}
                label="Appointment Date"
                value={formatDate(appointment.scheduledAt)}
                detail="Scheduled visit"
                iconClass="bg-blue-50 text-blue-700"
              />

              <SummaryCard
                icon={Clock3}
                label="Scheduled Time"
                value={formatTime(appointment.scheduledAt)}
                detail="Consultation slot"
                iconClass="bg-violet-50 text-violet-700"
              />

              <SummaryCard
                icon={UserRound}
                label="Assigned Doctor"
                value={doctorName}
                detail={appointment.doctor?.department ?? "Department unavailable"}
                iconClass="bg-teal-50 text-teal-700"
              />

              <SummaryCard
                icon={ClipboardCheck}
                label="Appointment Type"
                value={displayType(appointment.type)}
                detail="Appointment category"
                iconClass="bg-amber-50 text-amber-700"
              />
            </div>

            <div className="grid items-start gap-6 xl:grid-cols-[1.5fr_1fr]">
              {/* Workflow */}
              <Card className="overflow-hidden rounded-2xl border-slate-200 shadow-sm">
                <CardHeader className="border-b border-slate-100 px-5 py-5 sm:px-6">
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <CardTitle className="text-lg font-bold text-slate-900">
                        Appointment Workflow
                      </CardTitle>
                      <p className="mt-1 text-sm text-slate-500">
                        Track the patient&apos;s recorded visit status
                      </p>
                    </div>

                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-teal-50 text-teal-700">
                      <ClipboardCheck size={21} />
                    </div>
                  </div>
                </CardHeader>

                <CardContent className="p-5 sm:p-6">
                  {appointment.status === "CANCELLED" ||
                  appointment.status === "NO_SHOW" ? (
                    <div className="rounded-xl border border-rose-100 bg-rose-50 p-4">
                      <p className="font-semibold text-rose-800">
                        {statusLabels[appointment.status]}
                      </p>
                      <p className="mt-1 text-sm text-rose-700">
                        This appointment is no longer progressing through the
                        normal consultation workflow.
                      </p>
                    </div>
                  ) : (
                    <div className="space-y-0">
                      {workflowStages.map((step, index) => {
                        const completed = currentStageIndex >= index;
                        const current = currentStageIndex === index;

                        return (
                          <div
                            key={step.status}
                            className="relative flex gap-4 pb-7 last:pb-0"
                          >
                            {index !== workflowStages.length - 1 && (
                              <div
                                className={`absolute left-[15px] top-8 h-[calc(100%-12px)] w-0.5 ${
                                  completed ? "bg-teal-200" : "bg-slate-200"
                                }`}
                              />
                            )}

                            <div
                              className={`relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full ${
                                completed
                                  ? "bg-teal-600 text-white"
                                  : "border border-slate-200 bg-slate-50 text-slate-400"
                              }`}
                            >
                              {completed ? (
                                <CheckCircle2 size={17} />
                              ) : (
                                <span className="text-xs font-bold">
                                  {index + 1}
                                </span>
                              )}
                            </div>

                            <div className="min-w-0 flex-1 pt-0.5">
                              <div className="flex flex-wrap items-center justify-between gap-2">
                                <p className="font-semibold text-slate-900">
                                  {step.title}
                                </p>
                                {current && (
                                  <span className="text-xs font-medium text-teal-700">
                                    Current status
                                  </span>
                                )}
                              </div>

                              <p className="mt-1 text-sm leading-5 text-slate-500">
                                {step.description}
                              </p>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}

                  <p className="mt-5 border-t border-slate-100 pt-4 text-xs leading-5 text-slate-400">
                    Historical event timestamps are not stored by the current
                    API. Workflow stages reflect the current status, not
                    verified event times.
                  </p>
                </CardContent>
              </Card>

              {/* Visit information */}
              <div className="space-y-6">
                <Card className="rounded-2xl border-slate-200 shadow-sm">
                  <CardHeader className="border-b border-slate-100 px-5 py-4">
                    <CardTitle className="flex items-center gap-2 text-base font-bold text-slate-900">
                      <FileText size={18} className="text-teal-700" />
                      Visit Information
                    </CardTitle>
                  </CardHeader>

                  <CardContent className="space-y-4 p-5">
                    <InfoRow
                      label="Appointment ID"
                      value={appointment.appointmentNumber}
                    />
                    <InfoRow
                      label="Patient ID"
                      value={
                        appointment.patient?.patientNumber ??
                        appointment.patientId
                      }
                    />
                    <InfoRow
                      label="Department"
                      value={appointment.doctor?.department ?? "—"}
                    />
                    <InfoRow label="Doctor" value={doctorName} />
                    <InfoRow
                      label="Visit type"
                      value={displayType(appointment.type)}
                    />
                    <InfoRow
                      label="Scheduled date"
                      value={formatDate(appointment.scheduledAt)}
                    />
                    <InfoRow
                      label="Scheduled time"
                      value={formatTime(appointment.scheduledAt)}
                    />
                    <InfoRow
                      label="Current status"
                      value={statusLabels[appointment.status]}
                    />

                    {appointment.reason && (
                      <div className="border-t border-slate-100 pt-3">
                        <p className="text-sm text-slate-500">
                          Reason / Notes
                        </p>
                        <p className="mt-1 whitespace-pre-wrap text-sm font-medium text-slate-800">
                          {appointment.reason}
                        </p>
                      </div>
                    )}
                  </CardContent>
                </Card>

                <Card className="rounded-2xl border-amber-200 bg-amber-50/50 shadow-sm">
                  <CardContent className="flex gap-3 p-5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-100 text-amber-700">
                      <Clock3 size={20} />
                    </div>
                    <div>
                      <h3 className="font-semibold text-slate-900">
                        {appointment.status === "CHECKED_IN"
                          ? "Consultation pending"
                          : appointment.status === "IN_CONSULTATION"
                            ? "Consultation in progress"
                            : appointment.status === "COMPLETED"
                              ? "Visit completed"
                              : appointment.status === "CANCELLED"
                                ? "Appointment cancelled"
                                : appointment.status === "NO_SHOW"
                                  ? "Patient did not attend"
                                  : "Appointment scheduled"}
                      </h3>
                      <p className="mt-1 text-sm leading-5 text-slate-600">
                        Current status: {statusLabels[appointment.status]}.
                        Changes made here are saved through the scheduling API.
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>

            {/* Actions */}
            <Card className="rounded-2xl border-slate-200 shadow-sm">
              <CardContent className="flex flex-col gap-3 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
                <div>
                  <h2 className="font-bold text-slate-900">
                    Appointment Actions
                  </h2>
                  <p className="mt-1 text-sm text-slate-500">
                    Manage the next step for this patient visit.
                  </p>
                </div>

                <div className="flex flex-col gap-2 sm:flex-row sm:flex-wrap">
                  {canStartConsultation && (
                    <Button
                      disabled={updating}
                      onClick={() =>
                        void updateStatus("IN_CONSULTATION")
                      }
                      className="gap-2 bg-[#116B70] text-white hover:bg-[#0D5559]"
                    >
                      {updating ? (
                        <LoaderCircle size={16} className="animate-spin" />
                      ) : (
                        <Stethoscope size={16} />
                      )}
                      Start Consultation
                    </Button>
                  )}

                  {appointment.status === "IN_CONSULTATION" && (
                    <Button
                      disabled={updating}
                      onClick={() => void updateStatus("COMPLETED")}
                      className="gap-2 bg-[#116B70] text-white hover:bg-[#0D5559]"
                    >
                      <CheckCircle2 size={16} />
                      Complete Appointment
                    </Button>
                  )}

                  {appointment.status === "SCHEDULED" && (
                    <Button
                      variant="outline"
                      disabled={updating}
                      onClick={() => void updateStatus("CONFIRMED")}
                      className="gap-2 border-slate-200"
                    >
                      <CheckCircle2 size={16} />
                      Confirm Appointment
                    </Button>
                  )}

                  {!isTerminal && (
                    <Button
                      variant="outline"
                      disabled={updating}
                      onClick={() =>
                        router.push(
                          `/appointments/new?reschedule=${encodeURIComponent(appointment.id)}`,
                        )
                      }
                      className="gap-2 border-slate-200"
                    >
                      <CalendarClock size={16} />
                      Reschedule
                    </Button>
                  )}

                  {!isTerminal && (
                    <Button
                      variant="destructive"
                      disabled={updating}
                      onClick={() => void updateStatus("CANCELLED")}
                    >
                      Cancel Appointment
                    </Button>
                  )}

                  <Button
                    variant="outline"
                    disabled={updating}
                    onClick={() => {
                      setRefreshing(true);
                      setActionError(null);
                      void loadAppointment();
                    }}
                    className="gap-2 border-slate-200"
                  >
                    <RefreshCw size={15} />
                    Refresh
                  </Button>
                </div>
              </CardContent>
            </Card>
          </>
        )}
      </div>
    </AppShell>
  );
}

function SummaryCard({
  icon: Icon,
  label,
  value,
  detail,
  iconClass,
}: {
  icon: typeof UserRound;
  label: string;
  value: string;
  detail: string;
  iconClass: string;
}) {
  return (
    <Card className="rounded-2xl border-slate-200 shadow-sm transition duration-200 hover:-translate-y-0.5 hover:shadow-md">
      <CardContent className="p-5">
        <div className="flex items-start justify-between gap-3">
          <div
            className={`flex h-11 w-11 items-center justify-center rounded-xl ${iconClass}`}
          >
            <Icon size={21} />
          </div>
          <span className="mt-1 h-2 w-2 rounded-full bg-slate-200" />
        </div>

        <p className="mt-4 text-sm text-slate-500">{label}</p>
        <p className="mt-1 break-words font-bold text-slate-900">{value}</p>
        <p className="mt-1 text-xs text-slate-400">{detail}</p>
      </CardContent>
    </Card>
  );
}

function InfoRow({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-start justify-between gap-4 border-b border-slate-100 pb-3 last:border-0 last:pb-0">
      <span className="text-sm text-slate-500">{label}</span>
      <span className="break-all text-right text-sm font-semibold text-slate-800">
        {value}
      </span>
    </div>
  );
}

export default function AppointmentDetailsPage() {
  return (
    <Suspense fallback={null}>
      <AppointmentDetailsContent />
    </Suspense>
  );
}