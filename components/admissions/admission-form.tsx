
"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import {
  useForm,
  useWatch,
  type SubmitHandler,
} from "react-hook-form";
import { AlertCircle, LoaderCircle } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { NativeSelect } from "@/components/ui/native-select";
import { Textarea } from "@/components/ui/textarea";
import { apiUrl } from "@/lib/api";

type AdmissionFormValues = {
  patientId: string;
  department: string;
  doctorId: string;
  admissionType: string;
  wardId: string;
  bedId: string;
  reason: string;
  expectedStay: string;
};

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

type Ward = {
  id: string;
  name: string;
  department: string;
  floor: string | null;
  isActive: boolean;
};

type Bed = {
  id: string;
  bedNumber: string;
  wardId: string;
  status: string;
};

type ApiResponse<T> = {
  success: boolean;
  message?: string;
  data: T;
};

async function apiRequest<T>(
  path: string,
  options?: RequestInit
): Promise<ApiResponse<T>> {
  const response = await fetch(apiUrl(path), {
    ...options,
    credentials: "include",
    headers: {
      "Content-Type": "application/json",
      ...options?.headers,
    },
  });

  const result = await response.json();

  if (!response.ok || result.success === false) {
    throw new Error(
      result.message || "Something went wrong. Please try again."
    );
  }

  return result as ApiResponse<T>;
}

export default function AdmissionForm() {
  const router = useRouter();

  const [patients, setPatients] = useState<Patient[]>([]);
  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [wards, setWards] = useState<Ward[]>([]);
  const [beds, setBeds] = useState<Bed[]>([]);

  const [loadingOptions, setLoadingOptions] = useState(true);
  const [loadingBeds, setLoadingBeds] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [loadError, setLoadError] = useState("");
  const [submitError, setSubmitError] = useState("");

  const {
    register,
    handleSubmit,
    control,
    setValue,
    setError,
    clearErrors,
    formState: { errors },
  } = useForm<AdmissionFormValues>({
    defaultValues: {
      patientId: "",
      department: "",
      doctorId: "",
      admissionType: "EMERGENCY",
      wardId: "",
      bedId: "",
      reason: "",
      expectedStay: "",
    },
  });

  const department = useWatch({
    control,
    name: "department",
  });

  const wardId = useWatch({
    control,
    name: "wardId",
  });

  const departments = useMemo(() => {
    return Array.from(
      new Set([
        ...doctors.map((doctor) => doctor.department),
        ...wards.map((ward) => ward.department),
      ])
    ).filter(Boolean).sort((a, b) => a.localeCompare(b));
  }, [doctors, wards]);

  const filteredDoctors = useMemo(() => {
    return doctors.filter(
      (doctor) =>
        doctor.isActive &&
        (!department || doctor.department === department)
    );
  }, [doctors, department]);

  const filteredWards = useMemo(() => {
    return wards.filter(
      (ward) =>
        ward.isActive &&
        (!department || ward.department === department)
    );
  }, [wards, department]);

  // Load patients, doctors, and wards from the backend.
  useEffect(() => {
    let cancelled = false;

    async function loadOptions() {
      setLoadingOptions(true);
      setLoadError("");

      try {
        const [patientResult, doctorResult, wardResult] =
          await Promise.all([
            apiRequest<Patient[]>("/api/patients"),
            apiRequest<Doctor[]>("/api/doctors"),
            apiRequest<Ward[]>("/api/wards"),
          ]);

        if (cancelled) return;

        setPatients(patientResult.data);
        setDoctors(doctorResult.data);
        setWards(wardResult.data);
      } catch (error) {
        if (!cancelled) {
          setLoadError(
            error instanceof Error
              ? error.message
              : "Unable to load admission options."
          );
        }
      } finally {
        if (!cancelled) {
          setLoadingOptions(false);
        }
      }
    }

    void loadOptions();

    return () => {
      cancelled = true;
    };
  }, []);

  // Fetch available beds whenever the selected ward changes.
  useEffect(() => {
    let cancelled = false;

    if (!wardId) {
      return;
    }

    async function loadBeds() {
      try {
        const result = await apiRequest<Bed[]>(
          `/api/beds?wardId=${encodeURIComponent(wardId)}&status=AVAILABLE`
        );

        if (!cancelled) {
          setBeds(
            result.data.filter(
              (bed) =>
                bed.wardId === wardId &&
                bed.status === "AVAILABLE"
            )
          );
        }
      } catch (error) {
        if (!cancelled) {
          setBeds([]);
          setSubmitError(
            error instanceof Error
              ? error.message
              : "Unable to load available beds."
          );
        }
      } finally {
        if (!cancelled) {
          setLoadingBeds(false);
        }
      }
    }

    void loadBeds();

    return () => {
      cancelled = true;
    };
  }, [wardId]);

  const onSubmit: SubmitHandler<AdmissionFormValues> = async (
    values
  ) => {
    setSubmitting(true);
    setSubmitError("");
    clearErrors();

    try {
      const result = await apiRequest("/api/admissions", {
        method: "POST",
        body: JSON.stringify({
          patientId: values.patientId,
          doctorId: values.doctorId,
          bedId: values.bedId,
          admissionType: values.admissionType,
          reason: values.reason.trim(),
          expectedStay: values.expectedStay.trim(),
        }),
      });

      if (!result.success) {
        throw new Error("Unable to create admission.");
      }

      router.push("/admissions");
      router.refresh();
    } catch (error) {
      const message =
        error instanceof Error
          ? error.message
          : "Unable to create admission.";

      setSubmitError(message);
      setError("root.server", {
        type: "server",
        message,
      });
    } finally {
      setSubmitting(false);
    }
  };

  if (loadingOptions) {
    return (
      <div className="flex items-center justify-center gap-3 rounded-xl border border-slate-200 bg-white p-10 text-sm text-slate-600">
        <LoaderCircle className="h-5 w-5 animate-spin" />
        Loading patients, doctors, and wards...
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      {loadError && (
        <div
          role="alert"
          className="flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700"
        >
          <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" />
          <div>
            <p className="font-semibold">
              Unable to load admission options
            </p>
            <p className="mt-1">{loadError}</p>
            <p className="mt-1">
              Check the API URL and ensure the backend is running.
            </p>
          </div>
        </div>
      )}

      {/* Patient Information */}
      <section className="rounded-xl border border-slate-200 bg-white p-6">
        <h2 className="text-lg font-semibold text-slate-900">
          Patient Information
        </h2>

        <div className="mt-5 grid gap-5 md:grid-cols-2">
          <Field
            label="Patient UHID"
            error={errors.patientId?.message}
          >
            <NativeSelect
              {...register("patientId", {
                required: "Please select a patient.",
              })}
              className="input"
              disabled={patients.length === 0 || !!loadError}
            >
              <option value="">Select Patient UHID</option>
              {patients.map((patient) => (
                <option key={patient.id} value={patient.id}>
                  {patient.patientNumber} — {patient.firstName}{" "}
                  {patient.lastName}
                </option>
              ))}
            </NativeSelect>
            {patients.length === 0 && !loadError && (
              <p className="mt-1 text-xs text-amber-700">
                No patients registered yet.
              </p>
            )}
          </Field>

          <Field
            label="Admission Type"
            error={errors.admissionType?.message}
          >
            <NativeSelect
              {...register("admissionType", {
                required: "Select an admission type.",
              })}
              className="input"
            >
              <option value="EMERGENCY">Emergency</option>
              <option value="PLANNED">Planned</option>
              <option value="TRANSFER">Transfer</option>
              <option value="OBSERVATION">Observation</option>
            </NativeSelect>
          </Field>
        </div>
      </section>

      {/* Clinical Assignment */}
      <section className="rounded-xl border border-slate-200 bg-white p-6">
        <h2 className="text-lg font-semibold text-slate-900">
          Clinical Assignment
        </h2>

        <div className="mt-5 grid gap-5 md:grid-cols-2">
          <Field
            label="Department"
            error={errors.department?.message}
          >
            <NativeSelect
              {...register("department", {
                required: "Please select a department.",
                onChange: () => {
                  setValue("doctorId", "");
                  setValue("wardId", "");
                  setValue("bedId", "");
                  setBeds([]);
                  setLoadingBeds(false);
                  setSubmitError("");
                },
              })}
              className="input"
              disabled={!!loadError}
            >
              <option value="">Select Department</option>
              {departments.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </NativeSelect>
          </Field>

          <Field
            label="Consulting Doctor"
            error={errors.doctorId?.message}
          >
            <NativeSelect
              {...register("doctorId", {
                required: "Please select a doctor.",
              })}
              className="input"
              disabled={!department || !!loadError}
            >
              <option value="">Select Doctor</option>
              {filteredDoctors.map((doctor) => (
                <option key={doctor.id} value={doctor.id}>
                  Dr. {doctor.firstName} {doctor.lastName} —{" "}
                  {doctor.specialization}
                </option>
              ))}
            </NativeSelect>
            {department && filteredDoctors.length === 0 && (
              <p className="mt-1 text-xs text-amber-700">
                No active doctors found in this department.
              </p>
            )}
          </Field>
        </div>
      </section>

      {/* Bed Allocation */}
      <section className="rounded-xl border border-slate-200 bg-white p-6">
        <h2 className="text-lg font-semibold text-slate-900">
          Bed Allocation
        </h2>

        <div className="mt-5 grid gap-5 md:grid-cols-2">
          <Field
            label="Ward"
            error={errors.wardId?.message}
          >
            <NativeSelect
              {...register("wardId", {
                required: "Please select a ward.",
                onChange: (event) => {
                  setBeds([]);
                  setValue("bedId", "");
                  setLoadingBeds(Boolean(event.target.value));
                  setSubmitError("");
                },
              })}
              className="input"
              disabled={!department || !!loadError}
            >
              <option value="">Select Ward</option>
              {filteredWards.map((ward) => (
                <option key={ward.id} value={ward.id}>
                  {ward.name}
                  {ward.floor ? ` — Floor ${ward.floor}` : ""}
                </option>
              ))}
            </NativeSelect>
            {department && filteredWards.length === 0 && (
              <p className="mt-1 text-xs text-amber-700">
                No active wards found in this department.
              </p>
            )}
          </Field>

          <Field
            label="Available Bed"
            error={errors.bedId?.message}
          >
            <NativeSelect
              {...register("bedId", {
                required: "Please select an available bed.",
              })}
              className="input"
              disabled={!wardId || loadingBeds || !!loadError}
            >
              <option value="">
                {loadingBeds
                  ? "Loading available beds..."
                  : "Select Available Bed"}
              </option>
              {beds.map((bed) => (
                <option key={bed.id} value={bed.id}>
                  {bed.bedNumber}
                </option>
              ))}
            </NativeSelect>
            {wardId && !loadingBeds && beds.length === 0 && (
              <p className="mt-1 text-xs text-amber-700">
                No available beds in this ward.
              </p>
            )}
          </Field>
        </div>
      </section>

      {/* Admission Details */}
      <section className="rounded-xl border border-slate-200 bg-white p-6">
        <h2 className="text-lg font-semibold text-slate-900">
          Admission Details
        </h2>

        <div className="mt-5 grid gap-5 md:grid-cols-2">
          <Field
            label="Expected Length of Stay"
            error={errors.expectedStay?.message}
          >
            <Input
              {...register("expectedStay", {
                maxLength: {
                  value: 100,
                  message: "Maximum 100 characters.",
                },
              })}
              className="input"
              placeholder="e.g. 3 days"
            />
          </Field>

          <Field
            label="Reason for Admission"
            error={errors.reason?.message}
          >
            <Textarea
              {...register("reason", {
                maxLength: {
                  value: 2000,
                  message: "Maximum 2000 characters.",
                },
              })}
              className="input min-h-28"
              placeholder="Enter reason for admission..."
            />
          </Field>
        </div>
      </section>

      {(submitError || errors.root?.server?.message) && (
        <div
          role="alert"
          className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700"
        >
          {submitError || errors.root?.server?.message}
        </div>
      )}

      {/* Actions */}
      <div className="flex justify-end gap-3">
        <Button
          type="button"
          onClick={() => router.push("/admissions")}
          variant="outline"
          className="h-10 px-5 text-sm font-medium"
          disabled={submitting}
        >
          Cancel
        </Button>

        <Button
          type="submit"
          className="h-10 px-5 text-sm font-medium"
          disabled={
            submitting ||
            loadingOptions ||
            !!loadError ||
            loadingBeds ||
            !patients.length ||
            !filteredDoctors.length ||
            !filteredWards.length
          }
        >
          {submitting && (
            <LoaderCircle className="mr-2 h-4 w-4 animate-spin" />
          )}
          {submitting ? "Admitting Patient..." : "Admit Patient"}
        </Button>
      </div>
    </form>
  );
}

function Field({
  label,
  error,
  children,
}: {
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="min-w-0">
      <label className="text-sm font-medium text-slate-700">
        {label}
      </label>

      <div className="mt-2">{children}</div>

      {error && (
        <p className="mt-1 text-xs text-red-600">{error}</p>
      )}
    </div>
  );
}
