"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import {
  Activity,
  ArrowLeft,
  ArrowRight,
  CalendarDays,
  CheckCircle2,
  Clock3,
  HeartPulse,
  Stethoscope,
  TrendingUp,
  Users,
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

type Doctor = {
  id: string;
  doctorNumber: string;
  firstName: string;
  lastName: string;
  specialization: string;
  department: string;
  qualification: string | null;
  phone: string | null;
  email: string | null;
  consultationFee: number | string | null;
  availability: string;
  yearsOfExperience: number | null;
  isActive: boolean;
};

type DoctorResponse = {
  success: boolean;
  message?: string;
  data?: Doctor;
};

const appointments = [
  { time: "09:00 AM", patient: "Rajesh Kumar", status: "Completed" },
  { time: "09:30 AM", patient: "Vikram Singh", status: "Completed" },
  { time: "10:30 AM", patient: "Anita Sharma", status: "Waiting" },
  { time: "11:00 AM", patient: "Suresh Patel", status: "Scheduled" },
  { time: "11:30 AM", patient: "Priya Nair", status: "Scheduled" },
];

function MetricCard({
  title,
  value,
  description,
  icon: Icon,
  color,
}: {
  title: string;
  value: string;
  description: string;
  icon: React.ElementType;
  color: "blue" | "teal" | "purple" | "orange";
}) {
  const styles = {
    blue: "bg-blue-50 text-blue-700",
    teal: "bg-teal-50 text-teal-700",
    purple: "bg-purple-50 text-purple-700",
    orange: "bg-orange-50 text-orange-700",
  };

  return (
    <Card className="border-slate-200 shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md">
      <CardContent className="flex items-start justify-between gap-4 p-5">
        <div className="min-w-0">
          <p className="text-sm font-medium text-slate-500">{title}</p>
          <p className="mt-2 text-2xl font-bold tracking-tight text-slate-900">
            {value}
          </p>
          <p className="mt-1 text-xs text-slate-500">{description}</p>
        </div>
        <div className={`rounded-xl p-3 ${styles[color]}`}>
          <Icon className="h-5 w-5" />
        </div>
      </CardContent>
    </Card>
  );
}

function formatAvailability(availability: string) {
  return availability
    .toLowerCase()
    .replaceAll("_", " ")
    .replace(/\b\w/g, (letter) => letter.toUpperCase());
}

export default function DoctorDetailsClient() {
  const params = useParams<{ id: string }>();
  const router = useRouter();

  const doctorId = params.id;

  const [doctor, setDoctor] = useState<Doctor | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!doctorId) return;

    const controller = new AbortController();

    async function fetchDoctor() {
      setLoading(true);
      setError("");

      try {
        const response = await fetch(
          apiUrl(`/doctors/${encodeURIComponent(doctorId)}`),
          {
            method: "GET",
            credentials: "include",
            headers: { Accept: "application/json" },
            signal: controller.signal,
            cache: "no-store",
          }
        );

        const result: DoctorResponse = await response.json();

        if (!response.ok || !result.success || !result.data) {
          throw new Error(result.message || "Unable to load doctor details.");
        }

        setDoctor(result.data);
      } catch (err) {
        if (err instanceof Error && err.name === "AbortError") return;

        setError(
          err instanceof Error
            ? err.message
            : "Something went wrong while loading the doctor."
        );
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    fetchDoctor();

    return () => controller.abort();
  }, [doctorId]);

  if (loading) {
    return (
      <AppShell>
        <div className="mx-auto max-w-7xl space-y-6 p-4 md:p-6">
          <Card>
            <CardContent className="p-8">
              <div className="flex items-center gap-3 text-slate-500">
                <Activity className="h-5 w-5 animate-pulse" />
                Loading doctor profile...
              </div>
            </CardContent>
          </Card>
        </div>
      </AppShell>
    );
  }

  if (error || !doctor) {
    return (
      <AppShell>
        <div className="mx-auto max-w-7xl space-y-5 p-4 md:p-6">
          <Button
            variant="outline"
            onClick={() => router.back()}
            className="gap-2"
          >
            <ArrowLeft className="h-4 w-4" />
            Go Back
          </Button>

          <Card className="border-red-200">
            <CardContent className="p-6">
              <div className="flex items-start gap-3">
                <div className="rounded-lg bg-red-50 p-2 text-red-600">
                  <HeartPulse className="h-5 w-5" />
                </div>
                <div>
                  <h2 className="font-semibold text-slate-900">
                    Unable to load doctor
                  </h2>
                  <p className="mt-1 text-sm text-slate-600">
                    {error || "Doctor not found."}
                  </p>
                  <Button
                    className="mt-4"
                    onClick={() => window.location.reload()}
                  >
                    Try Again
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </AppShell>
    );
  }

  const doctorName = `Dr. ${doctor.firstName} ${doctor.lastName}`;
  const availability = formatAvailability(doctor.availability);
  const qualification = doctor.qualification || "Not provided";
  const experience =
    doctor.yearsOfExperience != null
      ? `${doctor.yearsOfExperience} years`
      : "Not provided";

  const consultationFee =
    doctor.consultationFee != null &&
    doctor.consultationFee !== ""
      ? `₹${Number(doctor.consultationFee).toLocaleString("en-IN")}`
      : "Not set";

  const completedCount = appointments.filter(
    (appointment) => appointment.status === "Completed"
  ).length;

  const waitingCount = appointments.filter(
    (appointment) => appointment.status === "Waiting"
  ).length;

  const upcomingCount = appointments.filter(
    (appointment) => appointment.status === "Scheduled"
  ).length;

  return (
    <AppShell>
      <div className="mx-auto max-w-7xl space-y-6 p-4 md:p-6">
        {/* Page heading */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <button
              type="button"
              onClick={() => router.back()}
              className="mb-3 inline-flex items-center gap-2 text-sm font-medium text-slate-500 transition hover:text-[#116B70]"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to Doctors
            </button>
            <h1 className="text-2xl font-bold tracking-tight text-[#10243B] md:text-3xl">
              Doctor Details
            </h1>
            <p className="mt-1 text-sm text-slate-500">
              View professional information and daily activity.
            </p>
          </div>

          <Badge
            className={
              doctor.isActive
                ? "border-emerald-200 bg-emerald-50 px-3 py-1 text-emerald-700"
                : "border-slate-200 bg-slate-100 px-3 py-1 text-slate-600"
            }
          >
            {doctor.isActive ? "Active Profile" : "Inactive Profile"}
          </Badge>
        </div>

        {/* Doctor profile banner */}
        <Card className="overflow-hidden border-0 bg-gradient-to-br from-[#10243B] to-[#116B70] text-white shadow-lg">
          <CardContent className="p-6 md:p-8">
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
              <div className="flex items-start gap-4 md:gap-5">
                <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border border-white/20 bg-white/10 md:h-20 md:w-20">
                  <Stethoscope className="h-8 w-8 md:h-10 md:w-10" />
                </div>

                <div className="min-w-0">
                  <div className="mb-2 flex flex-wrap items-center gap-2">
                    <span className="rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-medium">
                      {doctor.doctorNumber}
                    </span>
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-semibold ${
                        doctor.availability.toUpperCase() === "AVAILABLE"
                          ? "bg-emerald-400/20 text-emerald-100"
                          : "bg-amber-400/20 text-amber-100"
                      }`}
                    >
                      {availability}
                    </span>
                  </div>

                  <h2 className="break-words text-2xl font-bold md:text-3xl">
                    {doctorName}
                  </h2>

                  <p className="mt-2 text-sm text-teal-50 md:text-base">
                    {doctor.specialization} · {doctor.department} Department
                  </p>

                  <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm text-white/80">
                    <span className="inline-flex items-center gap-2">
                      <HeartPulse className="h-4 w-4" />
                      {qualification}
                    </span>
                    <span className="inline-flex items-center gap-2">
                      <Clock3 className="h-4 w-4" />
                      {experience} experience
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex shrink-0 flex-wrap gap-3">
                <Button
                  onClick={() => router.push("/appointments")}
                  className="gap-2 bg-white text-[#10243B] hover:bg-teal-50"
                >
                  <CalendarDays className="h-4 w-4" />
                  Schedule Appointment
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Metrics */}
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <MetricCard
            title="Specialization"
            value={doctor.specialization}
            description={doctor.department}
            icon={HeartPulse}
            color="blue"
          />
          <MetricCard
            title="Today's Appointments"
            value="18"
            description="Across the daily schedule"
            icon={CalendarDays}
            color="teal"
          />
          <MetricCard
            title="Avg Consultation"
            value="17 min"
            description="Illustrative daily average"
            icon={Clock3}
            color="purple"
          />
          <MetricCard
            title="Patients Today"
            value="11"
            description="Illustrative patient count"
            icon={Users}
            color="orange"
          />
        </div>

        {/* Schedule and capacity */}
        <div className="grid gap-6 xl:grid-cols-3">
          <Card className="xl:col-span-2">
            <CardHeader className="flex flex-row flex-wrap items-center justify-between gap-3">
              <div>
                <CardTitle className="text-lg text-[#10243B]">
                  Today&apos;s Schedule
                </CardTitle>
                <p className="mt-1 text-sm text-slate-500">
                  Appointment activity overview
                </p>
              </div>
              <Button
                variant="outline"
                onClick={() => router.push("/appointments")}
                className="gap-2"
              >
                View appointments
                <ArrowRight className="h-4 w-4" />
              </Button>
            </CardHeader>

            <CardContent>
              <div className="mb-5 grid grid-cols-3 gap-3">
                <div className="rounded-xl bg-emerald-50 p-3">
                  <p className="text-xs font-medium text-emerald-700">
                    Completed
                  </p>
                  <p className="mt-1 text-2xl font-bold text-emerald-800">
                    {completedCount}
                  </p>
                </div>
                <div className="rounded-xl bg-amber-50 p-3">
                  <p className="text-xs font-medium text-amber-700">Waiting</p>
                  <p className="mt-1 text-2xl font-bold text-amber-800">
                    {waitingCount}
                  </p>
                </div>
                <div className="rounded-xl bg-blue-50 p-3">
                  <p className="text-xs font-medium text-blue-700">Upcoming</p>
                  <p className="mt-1 text-2xl font-bold text-blue-800">
                    {upcomingCount}
                  </p>
                </div>
              </div>

              <div className="space-y-1">
                {appointments.map((appointment) => (
                  <div
                    key={`${appointment.time}-${appointment.patient}`}
                    className="flex flex-wrap items-center justify-between gap-3 rounded-xl px-3 py-3 transition hover:bg-slate-50"
                  >
                    <div className="flex min-w-0 items-center gap-3">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-slate-600">
                        <Clock3 className="h-4 w-4" />
                      </div>
                      <div className="min-w-0">
                        <p className="font-medium text-slate-800">
                          {appointment.patient}
                        </p>
                        <p className="mt-0.5 text-xs text-slate-500">
                          {appointment.time}
                        </p>
                      </div>
                    </div>

                    <Badge
                      className={
                        appointment.status === "Completed"
                          ? "border-emerald-200 bg-emerald-50 text-emerald-700"
                          : appointment.status === "Waiting"
                            ? "border-amber-200 bg-amber-50 text-amber-700"
                            : "border-blue-200 bg-blue-50 text-blue-700"
                      }
                    >
                      {appointment.status}
                    </Badge>
                  </div>
                ))}
              </div>

              <p className="mt-4 text-xs text-slate-400">
                Appointment rows are illustrative demo data.
              </p>
            </CardContent>
          </Card>

          <Card className="border-teal-100 bg-gradient-to-br from-white to-teal-50/60">
            <CardHeader>
              <div className="flex items-center gap-2">
                <div className="rounded-lg bg-teal-100 p-2 text-[#116B70]">
                  <TrendingUp className="h-5 w-5" />
                </div>
                <CardTitle className="text-lg text-[#10243B]">
                  Capacity Intelligence
                </CardTitle>
              </div>
              <p className="text-sm text-slate-500">
                Illustrative schedule utilization
              </p>
            </CardHeader>

            <CardContent>
              <div className="flex items-end justify-between">
                <div>
                  <p className="text-4xl font-bold text-[#10243B]">82%</p>
                  <p className="mt-1 text-sm text-slate-500">
                    Schedule utilization
                  </p>
                </div>
                <Badge className="border-teal-200 bg-teal-100 text-teal-800">
                  <TrendingUp className="mr-1 h-3 w-3" />
                  Optimizable
                </Badge>
              </div>

              <div className="mt-5 h-2.5 overflow-hidden rounded-full bg-slate-200">
                <div className="h-full w-[82%] rounded-full bg-[#116B70]" />
              </div>

              <div className="mt-5 rounded-xl border border-teal-100 bg-white p-4">
                <div className="flex items-start gap-3">
                  <div className="rounded-lg bg-emerald-50 p-2 text-emerald-700">
                    <CheckCircle2 className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-semibold text-slate-800">
                      2 unused slots identified
                    </p>
                    <p className="mt-1 text-sm text-slate-500">
                      Potential availability between 2–4 PM.
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-5 grid grid-cols-2 gap-3">
                <div className="rounded-xl bg-white p-3">
                  <p className="text-xs text-slate-500">Utilized</p>
                  <p className="mt-1 text-xl font-bold text-[#10243B]">
                    82%
                  </p>
                </div>
                <div className="rounded-xl bg-white p-3">
                  <p className="text-xs text-slate-500">Remaining</p>
                  <p className="mt-1 text-xl font-bold text-[#10243B]">
                    18%
                  </p>
                </div>
              </div>

              <Button
                className="mt-5 w-full gap-2 bg-[#116B70] hover:bg-[#0D565A]"
                onClick={() => router.push("/capacity")}
              >
                Explore capacity insights
                <ArrowRight className="h-4 w-4" />
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Professional overview */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg text-[#10243B]">
              Professional Overview
            </CardTitle>
            <p className="text-sm text-slate-500">
              Registered doctor information
            </p>
          </CardHeader>

          <CardContent>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              <div>
                <p className="text-sm text-slate-500">Doctor ID</p>
                <p className="mt-1 break-all font-semibold text-slate-800">
                  {doctor.doctorNumber}
                </p>
              </div>
              <div>
                <p className="text-sm text-slate-500">Department</p>
                <p className="mt-1 font-semibold text-slate-800">
                  {doctor.department}
                </p>
              </div>
              <div>
                <p className="text-sm text-slate-500">Specialization</p>
                <p className="mt-1 font-semibold text-slate-800">
                  {doctor.specialization}
                </p>
              </div>
              <div>
                <p className="text-sm text-slate-500">Qualification</p>
                <p className="mt-1 font-semibold text-slate-800">
                  {qualification}
                </p>
              </div>
              <div>
                <p className="text-sm text-slate-500">Experience</p>
                <p className="mt-1 font-semibold text-slate-800">
                  {experience}
                </p>
              </div>
              <div>
                <p className="text-sm text-slate-500">Consultation Fee</p>
                <p className="mt-1 font-semibold text-slate-800">
                  {consultationFee}
                </p>
              </div>
              <div>
                <p className="text-sm text-slate-500">Phone</p>
                <p className="mt-1 break-words font-semibold text-slate-800">
                  {doctor.phone || "Not provided"}
                </p>
              </div>
              <div>
                <p className="text-sm text-slate-500">Email</p>
                <p className="mt-1 break-words font-semibold text-slate-800">
                  {doctor.email || "Not provided"}
                </p>
              </div>
              <div>
                <p className="text-sm text-slate-500">Availability</p>
                <p className="mt-1 font-semibold text-slate-800">
                  {availability}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-200 pt-4 text-xs text-slate-400">
          <span>CityCare Hospital · Doctor Management</span>
          <span>Schedule and utilization figures are illustrative demo data.</span>
        </div>
      </div>
    </AppShell>
  );
}