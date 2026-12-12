
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  CheckCircle2,
  LoaderCircle,
  Stethoscope,
  UserRound,
} from "lucide-react";

import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { NativeSelect } from "@/components/ui/native-select";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { apiUrl } from "@/lib/api";

type ApiErrorResponse = {
  success?: boolean;
  message?: string;
};

export default function DoctorForm() {
  const router = useRouter();

  const [name, setName] = useState("");
  const [specialization, setSpecialization] = useState("");
  const [department, setDepartment] = useState("");
  const [qualification, setQualification] = useState("");
  const [registrationNumber, setRegistrationNumber] = useState("");
  const [experience, setExperience] = useState("");
  const [consultationFee, setConsultationFee] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [availability, setAvailability] = useState("AVAILABLE");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    setError("");
    setSuccess("");


const trimmedName = name.trim().replace(/^Dr\.?\s*/i, "");

const nameParts = trimmedName
  .split(/\s+/)
  .filter(Boolean);

if (
  nameParts.length < 2 ||
  !specialization.trim() ||
  !department.trim() ||
  !qualification.trim()
) {
  setError(
    "Enter the doctor's first and last name, specialization, department, and qualification.",
  );
  return;
}


    const fee = consultationFee.trim()
      ? Number(consultationFee)
      : null;

    if (fee !== null && (!Number.isFinite(fee) || fee < 0)) {
      setError("Consultation fee must be a valid non-negative amount.");
      return;
    }

    const years = experience.trim()
      ? Number(experience)
      : null;

    if (
      years !== null &&
      (!Number.isInteger(years) || years < 0)
    ) {
      setError("Experience must be a non-negative whole number of years.");
      return;
    }

    if (phone.trim() && !/^[0-9+\-\s()]{7,20}$/.test(phone.trim())) {
      setError("Enter a valid phone number.");
      return;
    }

    if (
      email.trim() &&
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())
    ) {
      setError("Enter a valid email address.");
      return;
    }

    setLoading(true);

    try {
      const response = await fetch(apiUrl("/doctors"), {
        method: "POST",
        credentials: "include",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          firstName: nameParts[0],
          lastName: nameParts.slice(1).join(" "),
          specialization: specialization.trim(),
          department,
          qualification: qualification.trim(),
          phone: phone.trim() || null,
          email: email.trim() || null,
          consultationFee: fee,
          availability,
          yearsOfExperience: years,
          // registrationNumber is not yet stored by the backend Doctor model.
        }),
      });

      const result: ApiErrorResponse = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(
          result.message || "Unable to register the doctor.",
        );
      }

      setSuccess("Doctor registered successfully.");

      // Refresh the destination so it fetches the latest directory records.
      router.push("/doctors");
      router.refresh();
    } catch (err) {
      console.error("Doctor registration failed:", err);

      setError(
        err instanceof Error
          ? err.message
          : "Unable to register the doctor. Please try again.",
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {error && (
        <div
          role="alert"
          className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700"
        >
          <p className="font-semibold">Unable to save doctor</p>
          <p className="mt-1">{error}</p>
        </div>
      )}

      {success && (
        <div
          role="status"
          className="rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-800"
        >
          <p className="flex items-center gap-2 font-semibold">
            <CheckCircle2 size={17} />
            {success}
          </p>
        </div>
      )}

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Stethoscope size={19} className="text-teal-700" />
            Professional Information
          </CardTitle>
        </CardHeader>

        <CardContent className="grid gap-4 md:grid-cols-2">
          <Field label="Doctor Name *">
            <Input
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Dr. John Smith"
              autoComplete="name"
              required
              disabled={loading}
            />
          </Field>

          <Field label="Specialization *">
            <Input
              value={specialization}
              onChange={(e) => setSpecialization(e.target.value)}
              placeholder="Cardiologist"
              required
              disabled={loading}
            />
          </Field>

          <Field label="Department *">
            <NativeSelect
              value={department}
              onChange={(e) => setDepartment(e.target.value)}
              className="h-10 w-full rounded-md border border-slate-300 bg-white px-3 text-sm text-slate-900"
              required
              disabled={loading}
            >
              <option value="">Select department</option>
              <option value="Cardiology">Cardiology</option>
              <option value="General Medicine">General Medicine</option>
              <option value="Dermatology">Dermatology</option>
              <option value="Orthopaedics">Orthopaedics</option>
              <option value="General Surgery">General Surgery</option>
              <option value="Pediatrics">Pediatrics</option>
              <option value="Neurology">Neurology</option>
              <option value="Radiology">Radiology</option>
            </NativeSelect>
          </Field>

          <Field label="Qualification *">
            <Input
              value={qualification}
              onChange={(e) => setQualification(e.target.value)}
              placeholder="MBBS, MD"
              required
              disabled={loading}
            />
          </Field>

          <Field label="Medical Registration Number">
            <Input
              value={registrationNumber}
              onChange={(e) => setRegistrationNumber(e.target.value)}
              placeholder="Medical council registration number"
              disabled={loading}
            />
            <p className="text-xs text-slate-400">
              Registration number storage will be added to the backend schema.
            </p>
          </Field>

          <Field label="Experience (years)">
            <Input
              type="number"
              min="0"
              step="1"
              value={experience}
              onChange={(e) => setExperience(e.target.value)}
              placeholder="10"
              disabled={loading}
            />
          </Field>

          <Field label="Availability">
            <NativeSelect
              value={availability}
              onChange={(e) => setAvailability(e.target.value)}
              className="h-10 w-full rounded-md border border-slate-300 bg-white px-3 text-sm text-slate-900"
              disabled={loading}
            >
              <option value="AVAILABLE">Available</option>
              <option value="BUSY">In consultation</option>
              <option value="ON_LEAVE">On leave</option>
            </NativeSelect>
          </Field>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <UserRound size={19} className="text-teal-700" />
            Contact & Consultation
          </CardTitle>
        </CardHeader>

        <CardContent className="grid gap-4 md:grid-cols-2">
          <Field label="Consultation Fee (₹)">
            <Input
              type="number"
              min="0"
              step="0.01"
              value={consultationFee}
              onChange={(e) => setConsultationFee(e.target.value)}
              placeholder="1000"
              disabled={loading}
            />
          </Field>

          <Field label="Phone">
            <Input
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="Phone number"
              autoComplete="tel"
              disabled={loading}
            />
          </Field>

          <Field label="Email">
            <Input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="doctor@hospital.com"
              autoComplete="email"
              disabled={loading}
            />
          </Field>
        </CardContent>
      </Card>

      <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
        <Button
          type="button"
          variant="outline"
          disabled={loading}
          onClick={() => router.push("/doctors")}
        >
          Cancel
        </Button>

        <Button
          type="submit"
          disabled={loading}
          className="gap-2 bg-[#10243B] hover:bg-[#173A52]"
        >
          {loading ? (
            <>
              <LoaderCircle size={16} className="animate-spin" />
              Saving Doctor...
            </>
          ) : (
            <>
              <Stethoscope size={16} />
              Add Doctor
            </>
          )}
        </Button>
      </div>
    </form>
  );
}

function Field({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="space-y-2">
      <label className="block text-sm font-medium text-slate-700">
        {label}
      </label>

      {children}
    </div>
  );
}
