"use client";

import { useParams, useRouter } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  CalendarClock,
  CheckCircle2,
  Clock,
  Mail,
  Phone,
  ShieldCheck,
  UserRound,
  Users,
  BriefcaseBusiness,
  ClipboardCheck,
  CalendarDays,
  History,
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
import { Suspense } from "react";

const demoStaff = [
  {
    id: "STF-001",
    employeeId: "EMP-2026-001",
    name: "Ananya Sharma",
    role: "Staff Nurse",
    department: "Nursing",
    phone: "9876543210",
    email: "ananya@example.com",
    shift: "Morning",
    joiningDate: "12 Jan 2024",
    employmentType: "Full-time",
    status: "ACTIVE",
  },
  {
    id: "STF-002",
    employeeId: "EMP-2026-002",
    name: "Rahul Verma",
    role: "Lab Technician",
    department: "Laboratory",
    phone: "9876543211",
    email: "rahul@example.com",
    shift: "Evening",
    joiningDate: "05 Mar 2023",
    employmentType: "Full-time",
    status: "ACTIVE",
  },
];
export default function StaffDetailsPage() {
  return (
    <Suspense
      fallback={
        <div className="animate-pulse space-y-4 p-6">
          <div className="h-8 w-48 rounded-lg bg-slate-200" />
          <div className="h-48 rounded-2xl bg-slate-200" />
          <div className="h-32 rounded-2xl bg-slate-200" />
        </div>
      }
    >
      <StaffDetailsPageContent />
    </Suspense>
  );
}
function StaffDetailsPageContent() {
  const router = useRouter();
  const params = useParams<{ id: string }>();

  const staff = demoStaff.find((member) => member.id === params.id);

  if (!staff) {
    return (
      <AppShell>
        <div className="mx-auto max-w-2xl py-16 text-center">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-slate-100 text-slate-400">
            <Users size={30} />
          </div>

          <h1 className="mt-5 text-2xl font-bold tracking-tight text-slate-900">
            Staff member not found
          </h1>

          <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-slate-500">
            This employee profile is not available in the current demo
            dataset. Return to the staff directory to select another employee.
          </p>

          <Button
            className="mt-6 rounded-xl bg-[#116B70] hover:bg-[#0D565A]"
            onClick={() => router.push("/staff")}
          >
            <ArrowLeft size={16} className="mr-2" />
            Back to Staff Directory
          </Button>
        </div>
      </AppShell>
    );
  }

  const initials = staff.name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <AppShell>
      <div className="mx-auto max-w-[1450px] space-y-6">
        {/* Navigation */}
        <Button
          variant="ghost"
          className="-ml-3 gap-2 text-slate-600 hover:text-slate-950"
          onClick={() => router.push("/staff")}
        >
          <ArrowLeft size={16} />
          Back to Staff Directory
        </Button>

        {/* Employee hero */}
        <section className="relative isolate overflow-hidden rounded-3xl bg-gradient-to-br from-[#10243B] via-[#153D54] to-[#116B70] p-6 text-white shadow-lg sm:p-8">
          <div className="pointer-events-none absolute -right-12 -top-20 -z-10 h-64 w-64 rounded-full border border-white/10" />
          <div className="pointer-events-none absolute right-16 top-8 -z-10 h-36 w-36 rounded-full border border-white/10" />
          <div className="pointer-events-none absolute bottom-0 right-1/3 -z-10 h-28 w-48 rounded-full bg-teal-300/10 blur-3xl" />

          <div className="relative flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex items-center gap-4 sm:gap-5">
              <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border border-white/20 bg-white/10 text-xl font-bold text-teal-100 shadow-inner sm:h-20 sm:w-20 sm:text-2xl">
                {initials}
              </div>

              <div>
                <div className="mb-3 flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-2 rounded-full border border-teal-300/25 bg-white/10 px-3 py-1.5 text-xs font-medium text-teal-100">
                    <ShieldCheck size={14} />
                    EMPLOYEE PROFILE
                  </span>

                  <Badge
                    className={
                      staff.status === "ACTIVE"
                        ? "border border-emerald-300/30 bg-emerald-400/15 text-emerald-100 hover:bg-emerald-400/15"
                        : "border border-slate-300/30 bg-white/10 text-slate-100 hover:bg-white/10"
                    }
                  >
                    <span
                      className={`mr-1.5 h-1.5 w-1.5 rounded-full ${
                        staff.status === "ACTIVE"
                          ? "bg-emerald-300"
                          : "bg-slate-300"
                      }`}
                    />
                    {staff.status === "ACTIVE" ? "Active" : staff.status}
                  </Badge>
                </div>

                <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
                  {staff.name}
                </h1>

                <p className="mt-2 text-sm text-slate-300 sm:text-base">
                  {staff.role} <span className="mx-1.5">·</span>
                  {staff.department}
                </p>

                <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm text-slate-300">
                  <span className="inline-flex items-center gap-2">
                    <BriefcaseBusiness size={15} className="text-teal-300" />
                    {staff.employeeId}
                  </span>

                  <span className="inline-flex items-center gap-2">
                    <CalendarClock size={15} className="text-teal-300" />
                    {staff.shift} Shift
                  </span>
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row">
              <Button
                variant="outline"
                className="rounded-xl border-white/20 bg-white/10 text-white hover:bg-white/20 hover:text-white"
                onClick={() => router.push("/staff")}
              >
                <Users size={16} className="mr-2" />
                Staff Directory
              </Button>
            </div>
          </div>
        </section>

        {/* Employment overview */}
        <section>
          <div className="mb-4">
            <h2 className="text-lg font-bold text-slate-900">
              Employment Overview
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Key information about this employee&apos;s current assignment.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            <MetricCard
              icon={CalendarClock}
              label="Assigned Shift"
              value={staff.shift}
              description="Scheduled work shift"
              iconClass="bg-teal-50 text-[#116B70]"
            />

            <MetricCard
              icon={CalendarDays}
              label="Joining Date"
              value={staff.joiningDate}
              description="Employment start date"
              iconClass="bg-blue-50 text-blue-700"
            />

            <MetricCard
              icon={BriefcaseBusiness}
              label="Employment Type"
              value={staff.employmentType}
              description="Current employment arrangement"
              iconClass="bg-violet-50 text-violet-700"
            />
          </div>
        </section>

        {/* Main profile details */}
        <div className="grid gap-6 xl:grid-cols-[1.5fr_1fr]">
          <Card className="overflow-hidden rounded-2xl border-slate-200/80 shadow-sm">
            <CardHeader className="border-b border-slate-100 px-5 py-5 sm:px-6">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-teal-50 text-[#116B70]">
                  <UserRound size={20} />
                </div>

                <div>
                  <CardTitle className="text-lg font-bold text-slate-900">
                    Employee Details
                  </CardTitle>
                  <p className="mt-1 text-sm text-slate-500">
                    Personal and professional information
                  </p>
                </div>
              </div>
            </CardHeader>

            <CardContent className="grid gap-x-8 gap-y-6 p-5 sm:grid-cols-2 sm:p-6">
              <Detail
                icon={UserRound}
                label="Full Name"
                value={staff.name}
              />

              <Detail
                icon={BriefcaseBusiness}
                label="Employee ID"
                value={staff.employeeId}
              />

              <Detail
                icon={ShieldCheck}
                label="Job Role"
                value={staff.role}
              />

              <Detail
                icon={Users}
                label="Department"
                value={staff.department}
              />

              <Detail
                icon={Phone}
                label="Contact Number"
                value={staff.phone}
              />

              <Detail
                icon={Mail}
                label="Email Address"
                value={staff.email}
              />
            </CardContent>
          </Card>

          {/* Employment status panel */}
          <Card className="overflow-hidden rounded-2xl border-slate-200/80 shadow-sm">
            <CardHeader className="border-b border-slate-100 px-5 py-5">
              <CardTitle className="text-lg font-bold text-slate-900">
                Employment Status
              </CardTitle>
              <p className="text-sm text-slate-500">
                Current assignment summary
              </p>
            </CardHeader>

            <CardContent className="space-y-5 p-5">
              <div className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50/80 p-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-100 text-emerald-700">
                    <CheckCircle2 size={20} />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-slate-900">
                      Employment
                    </p>
                    <p className="mt-1 text-xs text-slate-500">
                      Current staff status
                    </p>
                  </div>
                </div>

                <Badge
                  className={
                    staff.status === "ACTIVE"
                      ? "border-0 bg-emerald-100 text-emerald-800 hover:bg-emerald-100"
                      : "border-0 bg-slate-200 text-slate-700 hover:bg-slate-200"
                  }
                >
                  {staff.status === "ACTIVE" ? "Active" : staff.status}
                </Badge>
              </div>

              <div className="space-y-4">
                <InfoRow label="Department" value={staff.department} />
                <InfoRow label="Job role" value={staff.role} />
                <InfoRow label="Work shift" value={staff.shift} />
                <InfoRow
                  label="Employment type"
                  value={staff.employmentType}
                />
                <InfoRow
                  label="Joining date"
                  value={staff.joiningDate}
                  last
                />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* HR tools */}
        <section>
          <div className="mb-4">
            <h2 className="text-lg font-bold text-slate-900">
              HR & Workforce Tools
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Workforce capabilities planned for future integration.
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            <FeatureCard
              icon={ClipboardCheck}
              title="Attendance"
              description="Track attendance records and employee check-in history."
            />

            <FeatureCard
              icon={CalendarDays}
              title="Leave Requests"
              description="Review leave applications and availability."
            />

            <FeatureCard
              icon={History}
              title="Shift History"
              description="Review past shifts and staff assignment changes."
            />
          </div>
        </section>

        <div className="flex flex-col gap-3 rounded-2xl border border-blue-100 bg-blue-50/70 p-4 sm:flex-row sm:items-start">
          <ShieldCheck
            size={19}
            className="mt-0.5 shrink-0 text-blue-700"
          />
          <div>
            <p className="text-sm font-semibold text-blue-950">
              Employee data protection
            </p>
            <p className="mt-1 text-sm leading-5 text-blue-800">
              Employee contact and employment information should be accessible
              only to authorized hospital personnel.
            </p>
          </div>
        </div>

        <div className="flex justify-start pb-2">
          <Button
            variant="outline"
            className="rounded-xl"
            onClick={() => router.push("/staff")}
          >
            <ArrowLeft size={16} className="mr-2" />
            Back to Staff Directory
            <ArrowRight size={14} className="ml-2" />
          </Button>
        </div>

        <p className="text-center text-xs text-slate-400">
          Demo employee profile · Attendance, leave, and shift history are not
          connected to a backend.
        </p>
      </div>
    </AppShell>
  );
}

function MetricCard({
  icon: Icon,
  label,
  value,
  description,
  iconClass,
}: {
  icon: typeof CalendarClock;
  label: string;
  value: string;
  description: string;
  iconClass: string;
}) {
  return (
    <Card className="rounded-2xl border-slate-200/80 shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md">
      <CardContent className="p-5">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-sm font-medium text-slate-500">{label}</p>
            <p className="mt-2 text-xl font-bold tracking-tight text-slate-900">
              {value}
            </p>
          </div>

          <div
            className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${iconClass}`}
          >
            <Icon size={21} />
          </div>
        </div>

        <p className="mt-3 text-xs leading-5 text-slate-500">
          {description}
        </p>
      </CardContent>
    </Card>
  );
}

function Detail({
  icon: Icon,
  label,
  value,
}: {
  icon: typeof UserRound;
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-start gap-3">
      <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-slate-500">
        <Icon size={17} />
      </div>

      <div className="min-w-0">
        <p className="text-xs font-medium uppercase tracking-wide text-slate-500">
          {label}
        </p>
        <p className="mt-1 break-words text-sm font-semibold text-slate-900">
          {value}
        </p>
      </div>
    </div>
  );
}

function InfoRow({
  label,
  value,
  last = false,
}: {
  label: string;
  value: string;
  last?: boolean;
}) {
  return (
    <div
      className={`flex items-center justify-between gap-4 ${
        last ? "" : "border-b border-slate-100 pb-4"
      }`}
    >
      <span className="text-sm text-slate-500">{label}</span>
      <span className="text-right text-sm font-semibold text-slate-900">
        {value}
      </span>
    </div>
  );
}

function FeatureCard({
  icon: Icon,
  title,
  description,
}: {
  icon: typeof ClipboardCheck;
  title: string;
  description: string;
}) {
  return (
    <div className="group rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm transition-all hover:-translate-y-0.5 hover:border-teal-200 hover:shadow-md">
      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-teal-50 text-[#116B70] transition-colors group-hover:bg-teal-100">
        <Icon size={21} />
      </div>

      <h3 className="mt-4 font-semibold text-slate-900">{title}</h3>

      <p className="mt-2 text-sm leading-6 text-slate-500">{description}</p>

      <div className="mt-4 inline-flex items-center gap-1.5 text-xs font-medium text-slate-400">
        <Clock size={13} />
        Planned for backend integration
      </div>
    </div>
  );
}