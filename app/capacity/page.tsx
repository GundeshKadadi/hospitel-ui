import Link from "next/link";
import {
  Activity,
  ArrowRight,
  BedDouble,
  Building2,
  CheckCircle2,
  Clock3,
  Users,
  AlertTriangle,
} from "lucide-react";

import AppShell from "@/components/layout/app-shell";
import { Button } from "@/components/ui/button";

const wards = [
  {
    name: "Cardiology",
    location: "Block A · Floor 2",
    occupied: 28,
    capacity: 32,
    waiting: 5,
    color: "bg-rose-500",
  },
  {
    name: "General Medicine",
    location: "Block A · Floor 3",
    occupied: 39,
    capacity: 48,
    waiting: 8,
    color: "bg-teal-600",
  },
  {
    name: "Orthopaedics",
    location: "Block B · Floor 1",
    occupied: 18,
    capacity: 24,
    waiting: 3,
    color: "bg-blue-500",
  },
  {
    name: "General Surgery",
    location: "Block B · Floor 2",
    occupied: 21,
    capacity: 28,
    waiting: 4,
    color: "bg-violet-500",
  },
];

export default function CapacityPage() {
  const totalCapacity = wards.reduce((sum, ward) => sum + ward.capacity, 0);
  const occupiedBeds = wards.reduce((sum, ward) => sum + ward.occupied, 0);
  const availableBeds = totalCapacity - occupiedBeds;
  const occupancy = Math.round((occupiedBeds / totalCapacity) * 100);

  return (
    <AppShell>
      <div className="mx-auto max-w-[1500px] space-y-7">
        {/* Hero */}
        <section className="relative isolate overflow-hidden rounded-3xl bg-gradient-to-br from-[#10243B] via-[#173A52] to-[#116B70] px-5 py-7 text-white shadow-lg sm:px-8 sm:py-9">
          <div className="pointer-events-none absolute -right-16 -top-20 -z-10 h-64 w-64 rounded-full border border-white/10" />
          <div className="pointer-events-none absolute right-12 top-8 -z-10 h-36 w-36 rounded-full border border-white/10" />

          <div className="relative flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-teal-300/25 bg-white/10 px-3 py-1.5 text-xs font-medium text-teal-100">
                <Activity size={14} />
                Hospital operations / Capacity intelligence
              </div>

              <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
                Capacity Management
              </h1>

              <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-300 sm:text-base">
                Understand bed availability, identify capacity pressure, and
                coordinate admissions across hospital wards.
              </p>
            </div>

            <Button
              className="h-11 gap-2 self-start rounded-xl bg-white px-5 font-semibold text-[#10243B] hover:bg-teal-50 lg:self-auto"
            >
              <Link href="/wards" className="flex items-center gap-1">
                <BedDouble size={17} />
                View beds
                <ArrowRight size={16} />
              </Link>
            </Button>
          </div>
        </section>

        {/* Summary cards */}
        <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <CapacityStat
            title="Total Capacity"
            value={totalCapacity.toString()}
            subtitle="Across listed wards"
            icon={<BedDouble size={21} />}
            iconClass="bg-blue-50 text-blue-700"
          />
          <CapacityStat
            title="Occupied Beds"
            value={occupiedBeds.toString()}
            subtitle={`${occupancy}% occupancy`}
            icon={<Users size={21} />}
            iconClass="bg-rose-50 text-rose-700"
          />
          <CapacityStat
            title="Available Beds"
            value={availableBeds.toString()}
            subtitle="Based on sample ward data"
            icon={<CheckCircle2 size={21} />}
            iconClass="bg-teal-50 text-teal-700"
          />
          <CapacityStat
            title="Waiting Patients"
            value={wards.reduce((sum, ward) => sum + ward.waiting, 0).toString()}
            subtitle="Illustrative admission pressure"
            icon={<Clock3 size={21} />}
            iconClass="bg-amber-50 text-amber-700"
          />
        </section>

        {/* Overall capacity */}
        <section className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm sm:p-6">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <h2 className="text-lg font-bold text-[#10243B]">
                Hospital capacity overview
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                Current utilization across the wards listed below.
              </p>
            </div>

            <span className="w-fit rounded-full border border-teal-100 bg-teal-50 px-3 py-1.5 text-xs font-semibold text-teal-800">
              Sample data
            </span>
          </div>

          <div className="mt-7 grid gap-6 md:grid-cols-[1fr_auto] md:items-center">
            <div>
              <div className="flex items-end justify-between gap-3">
                <div>
                  <p className="text-4xl font-bold tracking-tight text-[#10243B]">
                    {occupancy}%
                  </p>
                  <p className="mt-1 text-sm text-slate-500">
                    {occupiedBeds} of {totalCapacity} beds occupied
                  </p>
                </div>

                <p className="text-sm font-semibold text-teal-700">
                  {availableBeds} beds available
                </p>
              </div>

              <div
                className="mt-4 h-3 overflow-hidden rounded-full bg-slate-100"
                role="progressbar"
                aria-label="Overall ward occupancy"
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={occupancy}
              >
                <div
                  className="h-full rounded-full bg-gradient-to-r from-teal-600 to-cyan-500 transition-all"
                  style={{ width: `${occupancy}%` }}
                />
              </div>

              <div className="mt-2 flex justify-between text-xs text-slate-400">
                <span>0% utilization</span>
                <span>100% utilization</span>
              </div>
            </div>

            <div className="flex items-center gap-3 rounded-2xl border border-amber-100 bg-amber-50/70 p-4 md:max-w-xs">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-amber-700">
                <AlertTriangle size={20} />
              </div>
              <div>
                <p className="text-sm font-semibold text-slate-800">
                  Capacity requires context
                </p>
                <p className="mt-1 text-xs leading-5 text-slate-600">
                  Review ward-level pressure and discharge delays before
                  making placement decisions.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Ward capacity */}
        <section className="space-y-4">
          <div>
            <h2 className="text-xl font-bold tracking-tight text-[#10243B]">
              Ward capacity
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Compare occupancy and waiting demand by department.
            </p>
          </div>

          <div className="grid gap-4 xl:grid-cols-2">
            {wards.map((ward) => {
              const percentage = Math.round(
                (ward.occupied / ward.capacity) * 100,
              );
              const isHigh = percentage >= 85;

              return (
                <article
                  key={ward.name}
                  className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm transition hover:shadow-md sm:p-6"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-start gap-3">
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-[#10243B]">
                        <Building2 size={21} />
                      </div>

                      <div>
                        <h3 className="font-semibold text-slate-900">
                          {ward.name}
                        </h3>
                        <p className="mt-1 text-xs text-slate-500">
                          {ward.location}
                        </p>
                      </div>
                    </div>

                    <span
                      className={`rounded-full px-2.5 py-1 text-xs font-semibold ${
                        isHigh
                          ? "bg-amber-50 text-amber-700"
                          : "bg-teal-50 text-teal-700"
                      }`}
                    >
                      {isHigh ? "High occupancy" : "Available capacity"}
                    </span>
                  </div>

                  <div className="mt-6 flex items-end justify-between gap-3">
                    <div>
                      <p className="text-3xl font-bold tracking-tight text-[#10243B]">
                        {percentage}%
                      </p>
                      <p className="mt-1 text-xs text-slate-500">
                        {ward.occupied} occupied of {ward.capacity} beds
                      </p>
                    </div>

                    <div className="text-right">
                      <p className="text-lg font-bold text-teal-700">
                        {ward.capacity - ward.occupied}
                      </p>
                      <p className="text-xs text-slate-500">Available</p>
                    </div>
                  </div>

                  <div className="mt-4 h-2.5 overflow-hidden rounded-full bg-slate-100">
                    <div
                      className={`h-full rounded-full transition-all ${ward.color}`}
                      style={{ width: `${percentage}%` }}
                    />
                  </div>

                  <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4">
                    <span className="inline-flex items-center gap-2 text-xs text-slate-500">
                      <Users size={14} />
                      {ward.waiting} patients waiting
                    </span>

                    <Link
                      href="/wards"
                      className="inline-flex items-center gap-1 text-xs font-semibold text-teal-700 hover:text-teal-900"
                    >
                      Review beds
                      <ArrowRight size={14} />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* Operational links */}
        <section className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm sm:p-6">
          <h2 className="font-bold text-[#10243B]">
            Capacity-related workflows
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Open the relevant workspace to investigate capacity constraints.
          </p>

          <div className="mt-5 grid gap-3 sm:grid-cols-3">
            <WorkflowLink
              href="/wards"
              title="Beds & wards"
              description="Review bed status and assignments."
            />
            <WorkflowLink
              href="/admissions"
              title="Admissions"
              description="Review inpatient admissions."
            />
            <WorkflowLink
              href="/discharge"
              title="Discharge management"
              description="Review pending patient discharges."
            />
          </div>
        </section>

        <p className="text-xs leading-5 text-slate-400">
          Capacity figures are illustrative and cover only the four wards
          configured on this page. They are not live hospital-wide metrics.
        </p>
      </div>
    </AppShell>
  );
}

function CapacityStat({
  title,
  value,
  subtitle,
  icon,
  iconClass,
}: {
  title: string;
  value: string;
  subtitle: string;
  icon: React.ReactNode;
  iconClass: string;
}) {
  return (
    <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-sm font-medium text-slate-500">{title}</p>
          <p className="mt-3 text-3xl font-bold tracking-tight text-[#10243B]">
            {value}
          </p>
        </div>

        <div
          className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${iconClass}`}
        >
          {icon}
        </div>
      </div>

      <p className="mt-4 border-t border-slate-100 pt-3 text-xs text-slate-500">
        {subtitle}
      </p>
    </div>
  );
}

function WorkflowLink({
  href,
  title,
  description,
}: {
  href: string;
  title: string;
  description: string;
}) {
  return (
    <Link
      href={href}
      className="group flex items-start justify-between gap-3 rounded-xl border border-slate-200 p-4 transition hover:border-teal-200 hover:bg-teal-50/40"
    >
      <div>
        <p className="text-sm font-semibold text-slate-800">{title}</p>
        <p className="mt-1 text-xs leading-5 text-slate-500">
          {description}
        </p>
      </div>
      <ArrowRight
        size={16}
        className="mt-0.5 shrink-0 text-slate-400 transition group-hover:translate-x-0.5 group-hover:text-teal-700"
      />
    </Link>
  );
}