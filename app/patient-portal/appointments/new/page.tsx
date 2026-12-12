
"use client";

import { Suspense, useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import {
  ArrowLeft,
  CalendarDays,
  CheckCircle2,
  Clock,
  Stethoscope,
} from "lucide-react";

import { apiRequest } from "@/lib/api";

type Doctor = {
  id: string;
  name: string;
  specialty: string;
  qualification: string;
  experience: number;
  fee: number;
};

const TIME_SLOTS = [
  "09:00 AM",
  "09:30 AM",
  "10:00 AM",
  "10:30 AM",
  "11:00 AM",
  "11:30 AM",
  "02:00 PM",
  "02:30 PM",
  "03:00 PM",
  "03:30 PM",
  "04:00 PM",
];

function BookingForm() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const doctorIdFromUrl = searchParams.get("doctorId") ?? "";
  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [loadingDoctors, setLoadingDoctors] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    void apiRequest<{ data: Array<{
      id: string;
      firstName: string;
      lastName: string;
      specialization: string;
      department: string;
      qualification: string | null;
      yearsOfExperience: number | null;
      consultationFee: number | string | null;
    }> }>("/portal/patient/doctors")
      .then((response) => {
        if (!active) return;
        setDoctors(response.data.map((item) => ({
          id: item.id,
          name: `Dr. ${item.firstName} ${item.lastName}`.trim(),
          specialty: item.specialization || item.department,
          qualification: item.qualification || "Qualification not listed",
          experience: item.yearsOfExperience ?? 0,
          fee: Number(item.consultationFee ?? 0),
        })));
      })
      .catch((reason: unknown) => {
        if (active) setError(reason instanceof Error ? reason.message : "Unable to load doctors.");
      })
      .finally(() => {
        if (active) setLoadingDoctors(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const [doctorId, setDoctorId] = useState(doctorIdFromUrl);
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [reason, setReason] = useState("");
  const [appointmentType, setAppointmentType] = useState("OPD");
  const doctor = doctors.find(
    (item) => item.id === doctorId
  );

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");

    if (!doctor || !date || !time || !reason.trim()) {
      setError("Please complete all required fields.");
      return;
    }

    const chosenDate = new Date(`${date}T00:00:00`);
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    if (chosenDate < today) {
      setError("Please select today or a future date.");
      return;
    }

    const timeParts = time.match(/^(\d{1,2}):(\d{2})\s(AM|PM)$/);
    if (!timeParts) {
      setError("Choose a valid appointment time.");
      return;
    }
    let hour = Number(timeParts[1]) % 12;
    if (timeParts[3] === "PM") hour += 12;
    const scheduledAt = new Date(`${date}T${String(hour).padStart(2, "0")}:${timeParts[2]}:00`);

    setSubmitting(true);
    try {
      await apiRequest("/portal/patient/appointments", {
        method: "POST",
        body: {
          doctorId: doctor.id,
          scheduledAt: scheduledAt.toISOString(),
          type: appointmentType,
          reason: reason.trim(),
        },
      });
      router.push("/patient-portal/appointments");
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "Unable to book your appointment.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="mx-auto space-y-6">
      <button
        type="button"
        onClick={() => router.back()}
        className="inline-flex items-center gap-2 text-sm font-medium text-slate-500 hover:text-slate-900"
      >
        <ArrowLeft size={17} />
        Back
      </button>

      <div>
        <p className="text-sm font-semibold text-teal-700">
          PATIENT PORTAL
        </p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-900">
          Book an appointment
        </h1>
        <p className="mt-2 text-sm text-slate-500">
          Choose a doctor and preferred time for your visit.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7">
          <h2 className="flex items-center gap-2 text-lg font-semibold text-slate-900">
            <Stethoscope className="text-teal-700" size={20} />
            Doctor details
          </h2>

          <label
            htmlFor="doctor"
            className="mb-2 mt-5 block text-sm font-medium text-slate-700"
          >
            Select doctor
          </label>

          <select
            id="doctor"
            value={doctorId}
            onChange={(event) => setDoctorId(event.target.value)}
            required
            className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 outline-none focus:border-teal-600 focus:ring-2 focus:ring-teal-100"
          >
            {loadingDoctors && <option disabled>Loading doctors...</option>}
            <option value="">Choose a doctor</option>
            {doctors.map((item) => (
              <option key={item.id} value={String(item.id)}>
                {item.name} — {item.specialty}
              </option>
            ))}
          </select>

          {doctor && (
            <div className="mt-4 flex items-center justify-between gap-4 rounded-xl bg-teal-50 p-4">
              <div>
                <p className="font-semibold text-slate-900">
                  {doctor.name}
                </p>
                <p className="mt-1 text-sm text-slate-600">
                  {doctor.specialty}
                </p>
                <p className="mt-1 text-xs text-slate-500">
                  {doctor.qualification} · {doctor.experience}
                </p>
              </div>
              <div className="shrink-0 text-right">
                <p className="text-xs text-slate-500">
                  Consultation fee
                </p>
                <p className="text-xl font-bold text-teal-800">
                  ₹{doctor.fee}
                </p>
              </div>
            </div>
          )}
        </section>

        <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7">
          <h2 className="flex items-center gap-2 text-lg font-semibold text-slate-900">
            <CalendarDays className="text-teal-700" size={20} />
            Appointment details
          </h2>

          <div className="mt-5 grid gap-5 sm:grid-cols-2">
            <div>
              <label
                htmlFor="date"
                className="mb-2 block text-sm font-medium text-slate-700"
              >
                Preferred date
              </label>
              <input
                id="date"
                type="date"
                min={new Date().toLocaleDateString("en-CA")}
                value={date}
                onChange={(event) => setDate(event.target.value)}
                required
                className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none focus:border-teal-600 focus:ring-2 focus:ring-teal-100"
              />
            </div>

            <div>
              <label
                htmlFor="time"
                className="mb-2 block text-sm font-medium text-slate-700"
              >
                Preferred time
              </label>
              <select
                id="time"
                value={time}
                onChange={(event) => setTime(event.target.value)}
                required
                className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm outline-none focus:border-teal-600 focus:ring-2 focus:ring-teal-100"
              >
                <option value="">Choose a time</option>
                {TIME_SLOTS.map((slot) => (
                  <option key={slot} value={slot}>
                    {slot}
                  </option>
                ))}
              </select>
              <p className="mt-2 text-xs text-slate-500">
                Your requested time is checked against the live appointment schedule.
              </p>
            </div>

            <div className="sm:col-span-2">
              <label
                htmlFor="appointmentType"
                className="mb-2 block text-sm font-medium text-slate-700"
              >
                Appointment type
              </label>
              <select
                id="appointmentType"
                value={appointmentType}
                onChange={(event) => setAppointmentType(event.target.value)}
                className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm outline-none focus:border-teal-600 focus:ring-2 focus:ring-teal-100"
              >
                <option value="OPD">New consultation</option>
                <option value="FOLLOW_UP">Follow-up visit</option>
                <option value="EMERGENCY">Emergency</option>
              </select>
            </div>

            <div className="sm:col-span-2">
              <label
                htmlFor="reason"
                className="mb-2 block text-sm font-medium text-slate-700"
              >
                Reason for visit
              </label>
              <textarea
                id="reason"
                value={reason}
                onChange={(event) => setReason(event.target.value)}
                placeholder="Briefly describe your symptoms or reason for the visit"
                rows={4}
                maxLength={500}
                required
                className="w-full resize-y rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none focus:border-teal-600 focus:ring-2 focus:ring-teal-100"
              />
            </div>
          </div>
        </section>

        {error && (
          <p role="alert" className="rounded-xl bg-red-50 p-3 text-sm text-red-700">
            {error}
          </p>
        )}

        <div className="flex flex-col-reverse justify-end gap-3 sm:flex-row">
          <button
            type="button"
            onClick={() => router.push("/patient-portal/doctors")}
            className="rounded-xl border border-slate-300 px-5 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-50"
          >
            Find another doctor
          </button>

          <button
            type="submit"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-teal-800 px-5 py-3 text-sm font-semibold text-white hover:bg-teal-900"
          >
            <CheckCircle2 size={18} />
            {submitting ? "Booking..." : "Book appointment"}
          </button>
        </div>
      </form>

      <div className="flex items-start gap-3 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900">
        <Clock className="mt-0.5 shrink-0" size={18} />
        <p>Appointment requests are checked and saved by the hospital system.</p>
      </div>
    </div>
  );
}

export default function NewAppointmentPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-4xl animate-pulse p-8 text-sm text-slate-500">
          Loading appointment form...
        </div>
      }
    >
      <BookingForm />
    </Suspense>
  );
}
