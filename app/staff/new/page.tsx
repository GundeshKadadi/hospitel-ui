"use client";
import {
  ArrowLeft,
  ArrowRight,
  BadgeCheck,
  CalendarClock,
  ClipboardList,
  ShieldCheck,
  UserRoundPlus,
  Users,
} from "lucide-react";
import { useRouter } from "next/navigation";

import AppShell from "@/components/layout/app-shell";
import StaffForm from "@/components/staff/staff-form";
import { Button } from "@/components/ui/button";

export default function NewStaffPage() {
  const router = useRouter();

  return (
    <AppShell>
      <div className="mx-auto max-w-[1400px] space-y-6">
        {/* Navigation */}
        <Button
          variant="ghost"
          className="-ml-3 gap-2 text-slate-600 hover:text-slate-950"
          onClick={() => router.push("/staff")}
        >
          <ArrowLeft size={16} />
          Back to Staff Directory
        </Button>

        {/* Hero */}
        <section className="relative isolate overflow-hidden rounded-3xl bg-gradient-to-br from-[#10243B] via-[#153D54] to-[#116B70] px-5 py-7 text-white shadow-lg sm:px-8 sm:py-9">
          <div className="pointer-events-none absolute -right-12 -top-20 -z-10 h-64 w-64 rounded-full border border-white/10" />
          <div className="pointer-events-none absolute right-16 top-10 -z-10 h-36 w-36 rounded-full border border-white/10" />
          <div className="pointer-events-none absolute bottom-0 right-1/3 -z-10 h-28 w-48 rounded-full bg-teal-300/10 blur-3xl" />

          <div className="relative flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex items-start gap-4">
              <div className="hidden h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-white/15 bg-white/10 text-teal-200 sm:flex">
                <UserRoundPlus size={28} />
              </div>

              <div>
                <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-teal-300/25 bg-white/10 px-3 py-1.5 text-xs font-medium text-teal-100">
                  <ShieldCheck size={14} />
                  HOSPITAL ADMINISTRATION / WORKFORCE
                </div>

                <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
                  Add Staff Member
                </h1>

                <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-300 sm:text-base">
                  Create an employee record, assign a department, and configure
                  the staff member&apos;s work shift.
                </p>

                <div className="mt-5 flex flex-wrap gap-3 text-xs font-medium text-slate-200">
                  <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-2">
                    <ClipboardList size={14} className="text-teal-300" />
                    Employee details
                  </span>
                  <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-2">
                    <Users size={14} className="text-teal-300" />
                    Department assignment
                  </span>
                  <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-2">
                    <CalendarClock size={14} className="text-teal-300" />
                    Shift allocation
                  </span>
                </div>
              </div>
            </div>

            <div className="flex shrink-0 items-center gap-3 rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur-sm">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-teal-400/15 text-teal-200">
                <BadgeCheck size={23} />
              </div>
              <div>
                <p className="font-semibold">Staff onboarding</p>
                <p className="mt-1 text-xs text-slate-300">
                  Employee registration
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Workflow guidance */}
        <section className="grid gap-4 md:grid-cols-3">
          <WorkflowCard
            number="01"
            icon={ClipboardList}
            title="Employee Information"
            description="Enter the employee's personal and professional details accurately."
          />

          <WorkflowCard
            number="02"
            icon={Users}
            title="Department & Role"
            description="Assign the appropriate hospital department and job role."
          />

          <WorkflowCard
            number="03"
            icon={CalendarClock}
            title="Shift & Availability"
            description="Set the work shift and confirm the employee's assignment."
          />
        </section>

        {/* Staff form */}
        <section className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm">
          <div className="flex items-center gap-3 border-b border-slate-100 px-5 py-5 sm:px-6">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-teal-50 text-[#116B70]">
              <UserRoundPlus size={20} />
            </div>

            <div>
              <h2 className="font-bold text-slate-900">
                Employee Registration Form
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                Complete the required fields to register a staff member.
              </p>
            </div>
          </div>

          <div className="p-5 sm:p-6 lg:p-7">
            <StaffForm />
          </div>
        </section>

        {/* Footer note */}
        <div className="flex items-start gap-3 rounded-2xl border border-blue-100 bg-blue-50/70 p-4">
          <ShieldCheck
            size={19}
            className="mt-0.5 shrink-0 text-blue-700"
          />
          <div>
            <p className="text-sm font-semibold text-blue-950">
              Employee data and access
            </p>
            <p className="mt-1 text-sm leading-5 text-blue-800">
              Verify employee details and assign access according to the
              responsibilities of their hospital role.
            </p>
          </div>
        </div>

        <div className="flex justify-start pb-2">
          <Button
            variant="outline"
            className="rounded-xl"
            onClick={() => router.push("/staff")}
          >
            Cancel
            <ArrowRight size={15} className="ml-2" />
          </Button>
        </div>
      </div>
    </AppShell>
  );
}

function WorkflowCard({
  number,
  icon: Icon,
  title,
  description,
}: {
  number: string;
  icon: typeof ClipboardList;
  title: string;
  description: string;
}) {
  return (
    <div className="group rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm transition-all hover:-translate-y-0.5 hover:border-teal-200 hover:shadow-md">
      <div className="flex items-start justify-between">
        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-teal-50 text-[#116B70] transition-colors group-hover:bg-teal-100">
          <Icon size={21} />
        </div>

        <span className="text-sm font-bold tracking-wider text-slate-300">
          {number}
        </span>
      </div>

      <h3 className="mt-4 font-semibold text-slate-900">{title}</h3>

      <p className="mt-2 text-sm leading-6 text-slate-500">
        {description}
      </p>
    </div>
  );
}