"use client";

import {
  Activity,
  ArrowRight,
  ArrowUpRight,
  CalendarDays,
  CheckCircle2,
  Clock3,
  HeartPulse,
  Plus,
  ShieldCheck,
  Timer,
} from "lucide-react";
import { useRouter } from "next/navigation";

import AppShell from "@/components/layout/app-shell";
import SurgeryTable, {
  type Surgery,
} from "@/components/ot/surgery-table";
import OTStatCard from "@/components/ot/ot-stat-card";
import { Button } from "@/components/ui/button";
import { recordText } from "@/lib/module-records";
import { useModuleRecords } from "@/lib/use-module-records";

type OTData = Record<string, unknown>;

export default function OTPage() {
  const router = useRouter();
  const { records } = useModuleRecords<OTData>("ot");
  const allowedStatuses: Surgery["status"][] = [
    "SCHEDULED", "PREPARATION", "IN_PROGRESS", "RECOVERY", "COMPLETED", "CANCELLED",
  ];
  const surgeries: Surgery[] = records.map((record) => {
    const data = record.data;
    const rawStatus = recordText(data, "status", record.status).toUpperCase();
    return {
      id: record.id,
      surgeryNumber: recordText(data, "surgeryNumber", record.title),
      patientId: recordText(data, "patientId", "Not linked"),
      patientName: recordText(data, "patientName", "Patient not specified"),
      surgeon: recordText(data, "surgeon", "Not assigned"),
      department: recordText(data, "department", "Unassigned"),
      procedure: recordText(data, "procedure", record.title),
      otRoom: recordText(data, "otRoom", "Unassigned"),
      scheduledDate: recordText(data, "scheduledDate", record.createdAt),
      scheduledTime: recordText(data, "scheduledTime", "Not scheduled"),
      duration: recordText(data, "duration", "Not estimated"),
      status: allowedStatuses.includes(rawStatus as Surgery["status"])
        ? rawStatus as Surgery["status"]
        : "SCHEDULED",
      priority: recordText(data, "priority", "NORMAL").toUpperCase() === "URGENT" ? "URGENT" : "NORMAL",
    };
  });
  const roomStyles = [
    ["bg-blue-500", "bg-blue-50 text-blue-700", Activity],
    ["bg-amber-500", "bg-amber-50 text-amber-700", Clock3],
    ["bg-emerald-500", "bg-emerald-50 text-emerald-700", CheckCircle2],
    ["bg-violet-500", "bg-violet-50 text-violet-700", CalendarDays],
  ] as const;
  const theatreRooms = [...new Set(surgeries.map((surgery) => surgery.otRoom))]
    .filter((room) => room !== "Unassigned")
    .map((room, index) => {
      const surgery = surgeries.find((item) => item.otRoom === room && !["COMPLETED", "CANCELLED"].includes(item.status));
      const [color, badge, icon] = roomStyles[index % roomStyles.length];
      return {
        room,
        specialty: surgery?.department ?? "Operating Theatre",
        status: surgery ? surgery.status.replaceAll("_", " ") : "Available",
        detail: surgery?.procedure ?? "Awaiting next procedure",
        color,
        badge,
        icon,
      };
    });

  return (
    <AppShell>
      <div className="space-y-6">
        {/* Hero header */}
        <section className="relative isolate overflow-hidden rounded-3xl bg-gradient-to-br from-[#10243B] via-[#15384B] to-[#116B70] px-5 py-7 text-white shadow-lg sm:px-8 sm:py-8">
          <div className="pointer-events-none absolute -right-12 -top-20 -z-10 h-64 w-64 rounded-full border border-white/10" />
          <div className="pointer-events-none absolute right-12 top-0 -z-10 h-40 w-40 rounded-full border border-white/10" />
          <div className="pointer-events-none absolute bottom-[-100px] left-1/2 -z-10 h-52 w-52 rounded-full bg-teal-300/10 blur-3xl" />

          <div className="relative flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-teal-300/25 bg-white/10 px-3 py-1.5 text-xs font-medium text-teal-100">
                <span className="h-2 w-2 rounded-full bg-teal-300" />
                Hospital operations / Surgery
              </div>

              <div className="flex items-start gap-4">
                <div className="hidden h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-white/15 bg-white/10 sm:flex">
                  <HeartPulse size={27} className="text-teal-200" />
                </div>

                <div>
                  <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
                    Operation Theatre
                  </h1>

                  <p className="mt-2 max-w-xl text-sm leading-6 text-slate-300 sm:text-base">
                    Coordinate surgical schedules, monitor theatre
                    availability, and improve utilization across
                    operating rooms.
                  </p>
                </div>
              </div>

              <div className="mt-5 flex flex-wrap items-center gap-3 text-xs text-slate-300 sm:text-sm">
                <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-2">
                  <CalendarDays size={14} className="text-teal-200" />
                  Surgical scheduling
                </span>

                <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-2">
                  <Timer size={14} className="text-teal-200" />
                  Theatre utilization
                </span>
              </div>
            </div>

            <Button
              onClick={() => router.push("/ot/surgeries/new")}
              className="h-11 shrink-0 gap-2 bg-white px-5 font-semibold text-[#10243B] hover:bg-teal-50"
            >
              <Plus size={17} />
              Schedule Surgery
              <ArrowRight size={15} />
            </Button>
          </div>
        </section>

        {/* Statistics */}
        <section>
          <div className="mb-4">
            <h2 className="text-base font-semibold text-slate-900">
              Theatre overview
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Surgical workload and utilization indicators
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <OTStatCard
              title="Today's Surgeries"
              value="12"
              description="Scheduled for today"
              icon={CalendarDays}
            />

            <OTStatCard
              title="In Progress"
              value="2"
              description="Currently in OT"
              icon={Activity}
            />

            <OTStatCard
              title="OT Utilization"
              value="76%"
              description="Today's theatre usage"
              icon={Timer}
            />

            <OTStatCard
              title="Avg Surgery Time"
              value="1h 48m"
              description="Current average"
              icon={Clock3}
            />
          </div>
        </section>

        {/* Utilization alert */}
        <section className="overflow-hidden rounded-2xl border border-amber-200 bg-white shadow-sm">
          <div className="flex flex-col gap-4 p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5">
            <div className="flex items-start gap-3">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-amber-50 text-amber-700">
                <Clock3 size={21} />
              </div>

              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h2 className="text-sm font-semibold text-slate-900">
                    Theatre utilization opportunity
                  </h2>

                  <span className="rounded-full bg-amber-100 px-2.5 py-1 text-xs font-semibold text-amber-800">
                    OT-03
                  </span>
                </div>

                <p className="mt-1 max-w-2xl text-sm leading-5 text-slate-500">
                  A 45-minute scheduling gap has been identified between
                  procedures in this demo scenario. Review turnover,
                  cleaning, and readiness requirements before adjusting
                  the schedule.
                </p>
              </div>
            </div>

            <div className="flex shrink-0 items-center gap-2 rounded-xl bg-amber-50 px-3 py-2 text-sm font-medium text-amber-800">
              <Timer size={16} />
              45-minute gap
            </div>
          </div>

          <div className="h-1 bg-gradient-to-r from-amber-400 via-amber-200 to-transparent" />
        </section>

        {/* Operating room status */}
        <section className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm sm:p-6">
          <div className="mb-5 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-base font-semibold text-slate-900">
                Operating room status
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                Overview of room activity and upcoming procedures
              </p>
            </div>

            <span className="inline-flex w-fit items-center gap-2 rounded-full bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-500">
              <Activity size={14} />
              4 theatre rooms
            </span>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
            {theatreRooms.map((room) => {
              const Icon = room.icon;

              return (
                <div
                  key={room.room}
                  className="group overflow-hidden rounded-xl border border-slate-200 transition-all duration-200 hover:-translate-y-0.5 hover:border-teal-200 hover:shadow-md"
                >
                  <div className={`h-1 ${room.color}`} />

                  <div className="p-4">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="text-lg font-bold tracking-tight text-slate-900">
                          {room.room}
                        </p>
                        <p className="mt-1 text-xs text-slate-500">
                          {room.specialty}
                        </p>
                      </div>

                      <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-slate-50 text-slate-600">
                        <Icon size={18} />
                      </div>
                    </div>

                    <span
                      className={`mt-4 inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ${room.badge}`}
                    >
                      {room.status}
                    </span>

                    <p className="mt-3 min-h-10 text-sm leading-5 text-slate-600">
                      {room.detail}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          <p className="mt-4 text-xs leading-5 text-slate-400">
            Room statuses are static demo information. Confirm actual
            theatre readiness with authorized staff before scheduling.
          </p>
        </section>

        {/* Surgery schedule */}
        <section className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm">
          <div className="flex flex-col gap-3 border-b border-slate-100 px-5 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-6">
            <div className="flex items-start gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-teal-50 text-teal-700">
                <CalendarDays size={20} />
              </div>

              <div>
                <h2 className="text-base font-semibold text-slate-900">
                  Surgery schedule
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                  Review procedures, assigned surgeons, rooms, and status
                </p>
              </div>
            </div>

            <Button
              variant="outline"
              onClick={() => router.push("/ot/surgeries/new")}
              className="h-9 shrink-0 gap-2"
            >
              <Plus size={15} />
              Add surgery
            </Button>
          </div>

          <div className="p-3 sm:p-5">
            <SurgeryTable surgeries={surgeries} />
          </div>
        </section>

        {/* Safety reminder */}
        <div className="flex items-start gap-3 rounded-xl border border-slate-200 bg-slate-50/80 p-4">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white text-slate-500 shadow-sm">
            <ShieldCheck size={18} />
          </div>

          <div>
            <p className="text-sm font-medium text-slate-700">
              Surgical safety and readiness
            </p>
            <p className="mt-1 text-xs leading-5 text-slate-500">
              Verify consent, preoperative assessment, required equipment,
              staffing, and theatre cleaning status according to hospital
              protocols before proceeding with a procedure.
            </p>
          </div>
        </div>

        {/* Quick action */}
        <button
          type="button"
          onClick={() => router.push("/ot/surgeries/new")}
          className="group flex w-full items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-5 text-left shadow-sm transition-all hover:border-teal-200 hover:shadow-md sm:p-6"
        >
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-teal-50 text-teal-700">
              <Plus size={21} />
            </div>

            <div>
              <p className="text-sm font-semibold text-slate-900">
                Plan a surgical procedure
              </p>
              <p className="mt-1 text-sm text-slate-500">
                Create a surgery request and assign scheduling details.
              </p>
            </div>
          </div>

          <ArrowUpRight
            size={20}
            className="shrink-0 text-slate-400 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-teal-700"
          />
        </button>
      </div>
    </AppShell>
  );
}