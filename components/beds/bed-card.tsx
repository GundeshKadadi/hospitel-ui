import {
BedDouble,
UserRound,
Wrench,
Clock3,
ShieldCheck,
ArrowUpRight,
} from "lucide-react";

import { Button } from "@/components/ui/button";

export type BedStatus =
| "AVAILABLE"
| "OCCUPIED"
| "CLEANING"
| "RESERVED"
| "MAINTENANCE";

type BedCardProps = {
bedNumber: string;
status: BedStatus;
patientName?: string;
patientId?: string;
onClick?: () => void;
};

const statusConfig: Record<
BedStatus,
{
label: string;
container: string;
badge: string;
icon: string;
dot: string;
description: string;
}

> = {
AVAILABLE: {
 label: "Available",
 container:
"border-teal-200/80 bg-gradient-to-br from-white to-teal-50/50 hover:border-teal-300",
 badge: "bg-teal-50 text-teal-700 ring-1 ring-inset ring-teal-200/70",
 icon: "bg-teal-50 text-teal-700",
 dot: "bg-teal-500",
 description: "Ready for admission",
 },
 OCCUPIED: {
 label: "Occupied",
 container:
 "border-blue-200/80 bg-gradient-to-br from-white to-blue-50/50 hover:border-blue-300",
 badge: "bg-blue-50 text-blue-700 ring-1 ring-inset ring-blue-200/70",
 icon: "bg-blue-50 text-blue-700",
 dot: "bg-blue-500",
 description: "Patient admitted",
 },
 CLEANING: {
 label: "Cleaning",
 container:
 "border-amber-200/80 bg-gradient-to-br from-white to-amber-50/50 hover:border-amber-300",
 badge: "bg-amber-50 text-amber-700 ring-1 ring-inset ring-amber-200/70",
 icon: "bg-amber-50 text-amber-700",
 dot: "bg-amber-500",
 description: "Cleaning in progress",
 },
 RESERVED: {
 label: "Reserved",
 container:
 "border-violet-200/80 bg-gradient-to-br from-white to-violet-50/50 hover:border-violet-300",
 badge:
 "bg-violet-50 text-violet-700 ring-1 ring-inset ring-violet-200/70",
 icon: "bg-violet-50 text-violet-700",
 dot: "bg-violet-500",
 description: "Reserved for patient",
 },
 MAINTENANCE: {
 label: "Maintenance",
 container:
 "border-rose-200/80 bg-gradient-to-br from-white to-rose-50/50 hover:border-rose-300",
 badge: "bg-rose-50 text-rose-700 ring-1 ring-inset ring-rose-200/70",
 icon: "bg-rose-50 text-rose-700",
 dot: "bg-rose-500",
 description: "Temporarily unavailable",
 },
 };

export default function BedCard({
bedNumber,
status,
patientName,
patientId,
onClick,
}: BedCardProps) {
const config = statusConfig[status];

return (
<Button
type="button"
onClick={onClick}
variant="outline"
aria-label={`Bed ${bedNumber}, status ${config.label}${
        patientName ? `, patient ${patientName}` : ""
      }`}
className={`group relative h-auto min-h-[164px] w-full flex-col items-stretch justify-start gap-0 overflow-hidden rounded-2xl border p-4 text-left whitespace-normal shadow-none transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md focus-visible:ring-2 focus-visible:ring-teal-500 focus-visible:ring-offset-2 ${config.container}`}
>
{/* Status accent */}
<div
className={`absolute inset-x-0 top-0 h-[3px] ${config.dot} opacity-70 transition-opacity group-hover:opacity-100`}
/>
  {/* Bed header */}
  <div className="flex w-full items-start justify-between gap-2">
    <div className="flex min-w-0 items-center gap-2.5">
      <div
        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${config.icon}`}
      >
        <BedDouble size={20} strokeWidth={1.8} />
      </div>

      <div className="min-w-0">
        <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-slate-400">
          Bed number
        </p>
        <p className="mt-0.5 text-sm font-bold tracking-tight text-[#10243B]">
          {bedNumber}
        </p>
      </div>
    </div>

    <span
      className={`inline-flex shrink-0 items-center gap-1.5 rounded-full px-2 py-1 text-[10px] font-bold ${config.badge}`}
    >
      <span className={`h-1.5 w-1.5 rounded-full ${config.dot}`} />
      {config.label}
    </span>
  </div>

  {/* Patient or status details */}
  <div className="mt-5 flex min-h-[48px] w-full items-start border-t border-slate-200/70 pt-3">
    {status === "OCCUPIED" && patientName ? (
      <div className="flex min-w-0 items-start gap-2.5">
        <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-blue-100 text-blue-700">
          <UserRound size={15} />
        </div>

        <div className="min-w-0">
          <p className="truncate text-xs font-semibold text-slate-800">
            {patientName}
          </p>

          {patientId ? (
            <p className="mt-1 break-all font-mono text-[10px] leading-4 text-slate-400">
              {patientId}
            </p>
          ) : (
            <p className="mt-1 text-[11px] text-slate-500">
              Inpatient
            </p>
          )}
        </div>
      </div>
    ) : (
      <div className="flex items-center gap-2.5">
        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white/80 text-slate-500 ring-1 ring-inset ring-slate-200/70">
          {status === "MAINTENANCE" ? (
            <Wrench size={15} />
          ) : status === "CLEANING" ? (
            <Clock3 size={15} />
          ) : status === "RESERVED" ? (
            <ShieldCheck size={15} />
          ) : (
            <BedDouble size={15} />
          )}
        </div>

        <div className="min-w-0">
          <p className="text-xs font-semibold text-slate-700">
            {config.description}
          </p>
          <p className="mt-1 text-[11px] text-slate-400">
            {status === "AVAILABLE"
              ? "Open for assignment"
              : status === "CLEANING"
                ? "Awaiting readiness"
                : status === "RESERVED"
                  ? "Allocation pending"
                  : "Service required"}
          </p>
        </div>
      </div>
    )}
  </div>

  {/* Hover affordance */}
  <div className="absolute bottom-3 right-3 flex h-6 w-6 items-center justify-center rounded-lg text-slate-300 transition-colors group-hover:bg-white group-hover:text-teal-700">
    <ArrowUpRight size={14} />
  </div>
</Button>

);
}
