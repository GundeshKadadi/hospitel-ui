"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import {
  AlertCircle,
  CheckCircle2,
  LoaderCircle,
  RefreshCw,
} from "lucide-react";

import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { NativeSelect } from "@/components/ui/native-select";
import { Textarea } from "@/components/ui/textarea";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { apiUrl } from "@/lib/api";

type Patient = {
  id: string;
  patientNumber: string;
  firstName: string;
  lastName: string;
};

type Doctor = {
  id: string;
  doctorNumber: string;
  firstName: string;
  lastName: string;
  department: string;
  specialization: string;
  isActive: boolean;
};

type ApiListResponse<T> = {
  success: boolean;
  message?: string;
  data?: T[];
};

function getLocalDate() {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

export default function AppointmentForm() {
  const router = useRouter();

  const [patients, setPatients] = useState<Patient[]>([]);
  const [doctors, setDoctors] = useState<Doctor[]>([]);

  const [patientId, setPatientId] = useState("");
  const [department, setDepartment] = useState("");
  const [doctorId, setDoctorId] = useState("");
  const [minimumDate, setMinimumDate] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [type, setType] = useState("OPD");
  const [reason, setReason] = useState("");

  const [loadingOptions, setLoadingOptions] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [loadingError, setLoadingError] = useState("");
  const [submitError, setSubmitError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  const loadOptions = useCallback(async () => {
    setLoadingOptions(true);
    setLoadingError("");

    try {
      const [patientsResponse, doctorsResponse] = await Promise.all([
        fetch(apiUrl("/patients"), { cache: "no-store", credentials: "include" }),
        fetch(apiUrl("/doctors"), { cache: "no-store", credentials: "include" }),
      ]);

      const patientsResult: ApiListResponse<Patient> =
        await patientsResponse.json();

      const doctorsResult: ApiListResponse<Doctor> =
        await doctorsResponse.json();

      if (!patientsResponse.ok || patientsResult.success === false) {
        throw new Error(
          patientsResult.message || "Unable to load patients.",
        );
      }

      if (!doctorsResponse.ok || doctorsResult.success === false) {
        throw new Error(
          doctorsResult.message || "Unable to load doctors.",
        );
      }

      setPatients(patientsResult.data ?? []);
      setDoctors(
        (doctorsResult.data ?? []).filter(
          (doctor) => doctor.isActive !== false,
        ),
      );
    } catch (error) {
      setLoadingError(
        error instanceof Error
          ? error.message
          : "Unable to load patients and doctors.",
      );
    } finally {
      setLoadingOptions(false);
    }
  }, []);

  useEffect(() => {
    const frameId = window.requestAnimationFrame(() => {
      const today = getLocalDate();
      setMinimumDate(today);
      setDate(today);
      void loadOptions();
    });

    return () => window.cancelAnimationFrame(frameId);
  }, [loadOptions]);

  const departments = useMemo(
    () =>
      Array.from(
        new Set(
          doctors
            .map((doctor) => doctor.department?.trim())
            .filter((value): value is string => Boolean(value)),
        ),
      ).sort((a, b) => a.localeCompare(b)),
    [doctors],
  );

  const filteredDoctors = useMemo(
    () =>
      doctors.filter((doctor) => doctor.department === department),
    [doctors, department],
  );

  const selectedPatient = patients.find(
    (patient) => patient.id === patientId,
  );

  const selectedDoctor = doctors.find(
    (doctor) => doctor.id === doctorId,
  );

  function handleDepartmentChange(value: string) {
    setDepartment(value);
    setDoctorId("");
    setSubmitError("");
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    setSubmitError("");
    setSuccessMessage("");

    if (
      !patientId ||
      !department ||
      !doctorId ||
      !date ||
      !time
    ) {
      setSubmitError("Please complete all required fields.");
      return;
    }

    if (!selectedPatient || !selectedDoctor) {
      setSubmitError(
        "Please select a valid patient and doctor from the lists.",
      );
      return;
    }

    const scheduledAt = new Date(`${date}T${time}:00`);

    if (Number.isNaN(scheduledAt.getTime())) {
      setSubmitError("Please enter a valid appointment date and time.");
      return;
    }

    if (scheduledAt.getTime() <= Date.now()) {
      setSubmitError("Please select a future appointment date and time.");
      return;
    }

    setSubmitting(true);

    try {
      const response = await fetch(apiUrl("/appointments"), {
        method: "POST",
        credentials: "include",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          patientId: selectedPatient.id,
          doctorId: selectedDoctor.id,
          scheduledAt: scheduledAt.toISOString(),
          type,
          reason: reason.trim() || undefined,
        }),
      });

      const result = await response.json();

      if (!response.ok || result.success === false) {
        throw new Error(
          result.message || "Unable to create the appointment.",
        );
      }

      setSuccessMessage("Appointment created successfully.");

      router.push("/appointments");
      router.refresh();
    } catch (error) {
      setSubmitError(
        error instanceof Error
          ? error.message
          : "Something went wrong while creating the appointment.",
      );
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {loadingError && (
        <div
          role="alert"
          className="flex flex-col gap-3 rounded-xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-800 sm:flex-row sm:items-center sm:justify-between"
        >
          <div className="flex items-start gap-2">
            <AlertCircle size={18} className="mt-0.5 shrink-0" />
            <p>{loadingError}</p>
          </div>

          <Button
            type="button"
            variant="outline"
            onClick={() => void loadOptions()}
            disabled={loadingOptions}
            className="w-fit gap-2"
          >
            <RefreshCw size={15} />
            Retry
          </Button>
        </div>
      )}

      {submitError && (
        <div
          role="alert"
          className="flex items-start gap-2 rounded-xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-800"
        >
          <AlertCircle size={18} className="mt-0.5 shrink-0" />
          <p>{submitError}</p>
        </div>
      )}

      {successMessage && (
        <div
          role="status"
          className="flex items-center gap-2 rounded-xl border border-teal-200 bg-teal-50 p-4 text-sm text-teal-800"
        >
          <CheckCircle2 size={18} />
          {successMessage}
        </div>
      )}

      {/* Patient */}
      <Card>
        <CardHeader>
          <CardTitle>Patient</CardTitle>
        </CardHeader>

        <CardContent className="grid gap-4 md:grid-cols-2">
          <div className="space-y-2">
            <label
              htmlFor="appointment-patient"
              className="text-sm font-medium"
            >
              Patient UHID *
            </label>

            <NativeSelect
              id="appointment-patient"
              value={patientId}
              onChange={(e) => {
                setPatientId(e.target.value);
                setSubmitError("");
              }}
              required
              disabled={loadingOptions || patients.length === 0}
              className="h-10 w-full rounded-md border border-slate-300 bg-white px-3 text-sm text-slate-900"
            >
              <option value="">
                {loadingOptions
                  ? "Loading patients..."
                  : patients.length === 0
                    ? "No patients available"
                    : "Select patient UHID"}
              </option>

              {patients.map((patient) => (
                <option key={patient.id} value={patient.id}>
                  {patient.patientNumber} — {patient.firstName}{" "}
                  {patient.lastName}
                </option>
              ))}
            </NativeSelect>
          </div>

          <div className="space-y-2">
            <label
              htmlFor="appointment-patient-name"
              className="text-sm font-medium"
            >
              Patient Name
            </label>

            <Input
              id="appointment-patient-name"
              value={
                selectedPatient
                  ? `${selectedPatient.firstName} ${selectedPatient.lastName}`
                  : ""
              }
              placeholder="Patient name appears here"
              readOnly
              className="bg-slate-50"
            />
          </div>
        </CardContent>
      </Card>

      {/* Doctor and schedule */}
      <Card>
        <CardHeader>
          <CardTitle>Doctor & Schedule</CardTitle>
        </CardHeader>

        <CardContent className="grid gap-4 md:grid-cols-2">
          <div className="space-y-2">
            <label
              htmlFor="appointment-department"
              className="text-sm font-medium"
            >
              Department *
            </label>

            <NativeSelect
              id="appointment-department"
              value={department}
              onChange={(e) => handleDepartmentChange(e.target.value)}
              required
              disabled={loadingOptions || departments.length === 0}
              className="h-10 w-full rounded-md border border-slate-300 bg-white px-3 text-sm text-slate-900"
            >
              <option value="">
                {loadingOptions
                  ? "Loading departments..."
                  : departments.length === 0
                    ? "No departments available"
                    : "Select department"}
              </option>

              {departments.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </NativeSelect>
          </div>

          <div className="space-y-2">
            <label
              htmlFor="appointment-doctor"
              className="text-sm font-medium"
            >
              Doctor *
            </label>

            <NativeSelect
              id="appointment-doctor"
              value={doctorId}
              onChange={(e) => {
                setDoctorId(e.target.value);
                setSubmitError("");
              }}
              required
              disabled={
                loadingOptions ||
                !department ||
                filteredDoctors.length === 0
              }
              className="h-10 w-full rounded-md border border-slate-300 bg-white px-3 text-sm text-slate-900"
            >
              <option value="">
                {!department
                  ? "Select department first"
                  : filteredDoctors.length === 0
                    ? "No doctors in this department"
                    : "Select doctor"}
              </option>

              {filteredDoctors.map((item) => (
                <option key={item.id} value={item.id}>
                  Dr {item.firstName} {item.lastName} —{" "}
                  {item.specialization}
                </option>
              ))}
            </NativeSelect>
          </div>

          <div className="space-y-2">
            <label
              htmlFor="appointment-date"
              className="text-sm font-medium"
            >
              Date *
            </label>

            <Input
              id="appointment-date"
              type="date"
              min={minimumDate}
              value={date}
              onChange={(e) => {
                setDate(e.target.value);
                setSubmitError("");
              }}
              required
            />
          </div>

          <div className="space-y-2">
            <label
              htmlFor="appointment-time"
              className="text-sm font-medium"
            >
              Time *
            </label>

            <Input
              id="appointment-time"
              type="time"
              value={time}
              onChange={(e) => {
                setTime(e.target.value);
                setSubmitError("");
              }}
              required
            />
          </div>

          <div className="space-y-2">
            <label
              htmlFor="appointment-type"
              className="text-sm font-medium"
            >
              Appointment Type
            </label>

            <NativeSelect
              id="appointment-type"
              value={type}
              onChange={(e) => setType(e.target.value)}
              className="h-10 w-full rounded-md border border-slate-300 bg-white px-3 text-sm text-slate-900"
            >
              <option value="OPD">OPD</option>
              <option value="FOLLOW_UP">Follow Up</option>
              <option value="EMERGENCY">Emergency</option>
            </NativeSelect>
          </div>

          <div className="space-y-2 md:col-span-2">
            <label
              htmlFor="appointment-reason"
              className="text-sm font-medium"
            >
              Reason / Notes
            </label>

            <Textarea
              id="appointment-reason"
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              placeholder="Reason for appointment..."
              className="min-h-28 w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400"
            />
          </div>
        </CardContent>
      </Card>

      <div className="flex flex-col-reverse justify-end gap-3 sm:flex-row">
        <Button
          type="button"
          variant="outline"
          disabled={submitting}
          onClick={() => router.push("/appointments")}
        >
          Cancel
        </Button>

        <Button
          type="submit"
          disabled={
            submitting ||
            loadingOptions ||
            patients.length === 0 ||
            doctors.length === 0
          }
          className="gap-2 bg-[#116B70] hover:bg-[#0d5559]"
        >
          {submitting ? (
            <>
              <LoaderCircle size={16} className="animate-spin" />
              Creating Appointment...
            </>
          ) : (
            "Create Appointment"
          )}
        </Button>
      </div>
    </form>
  );
}