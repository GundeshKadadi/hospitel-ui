import {
BedDouble,
Building2,
CheckCircle2,
Users,
} from "lucide-react";

import BedCard, { type BedStatus } from "./bed-card";

type Bed = {
bedNumber: string;
status: BedStatus;
patientName?: string;
patientId?: string;
};

type WardSectionProps = {
name: string;
floor: string;
type: string;
beds: Bed[];
};

export default function WardSection({
name,
floor,
type,
beds,
}: WardSectionProps) {
const occupied = beds.filter(
(bed) => bed.status === "OCCUPIED",
).length;

const available = beds.filter(
(bed) => bed.status === "AVAILABLE",
).length;

const cleaning = beds.filter(
(bed) => bed.status === "CLEANING",
).length;

const reserved = beds.filter(
(bed) => bed.status === "RESERVED",
).length;

const maintenance = beds.filter(
(bed) => bed.status === "MAINTENANCE",
).length;

const occupancy = beds.length
? Math.round((occupied / beds.length) * 100)
: 0;

return ( <section className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm transition-shadow duration-200 hover:shadow-md">
{/* Ward header */} <div className="border-b border-slate-100 p-5 sm:p-6"> <div className="flex flex-col justify-between gap-5 xl:flex-row xl:items-center"> <div className="flex items-start gap-3.5"> <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-teal-50 text-teal-700"> <Building2 size={23} strokeWidth={1.8} /> </div>

        <div className="min-w-0">
          <h3 className="text-base font-bold tracking-tight text-[#10243B]">
            {name}
          </h3>

          <div className="mt-2 flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-lg bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-600">
              <Building2 size={12} />
              {floor}
            </span>

            <span className="rounded-lg border border-slate-200 px-2.5 py-1 text-xs font-medium text-slate-500">
              {type}
            </span>
          </div>
        </div>
      </div>

      {/* Ward metrics */}
      <div className="grid grid-cols-3 gap-3 sm:gap-5 xl:min-w-[350px]">
        <Metric
          icon={<BedDouble size={15} />}
          label="Total beds"
          value={beds.length}
          color="text-slate-600"
        />

        <Metric
          icon={<Users size={15} />}
          label="Occupied"
          value={occupied}
          color="text-rose-600"
        />

        <Metric
          icon={<CheckCircle2 size={15} />}
          label="Available"
          value={available}
          color="text-teal-700"
        />
      </div>
    </div>

    {/* Ward occupancy */}
    <div className="mt-6 rounded-xl bg-[#F6F9FC] p-4">
      <div className="mb-2.5 flex items-center justify-between gap-3">
        <span className="text-xs font-semibold text-slate-600">
          Ward occupancy
        </span>

        <span className="text-xs font-bold text-[#10243B]">
          {occupancy}%
        </span>
      </div>

      <div
        className="h-2 overflow-hidden rounded-full bg-slate-200"
        role="progressbar"
        aria-label={`${name} occupancy`}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={occupancy}
      >
        <div
          className="h-full rounded-full bg-gradient-to-r from-teal-600 to-cyan-500 transition-all duration-500"
          style={{ width: `${occupancy}%` }}
        />
      </div>

      <div className="mt-3 flex flex-wrap gap-x-4 gap-y-2">
        <StatusLegend color="bg-rose-500" label={`${occupied} occupied`} />
        <StatusLegend color="bg-teal-500" label={`${available} available`} />
        <StatusLegend color="bg-amber-500" label={`${cleaning} cleaning`} />

        {reserved > 0 && (
          <StatusLegend
            color="bg-violet-500"
            label={`${reserved} reserved`}
          />
        )}

        {maintenance > 0 && (
          <StatusLegend
            color="bg-slate-400"
            label={`${maintenance} maintenance`}
          />
        )}
      </div>
    </div>
  </div>

  {/* Bed grid */}
  <div className="p-5 sm:p-6">
    <div className="mb-4 flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
      <div>
        <h4 className="text-sm font-bold text-[#10243B]">
          Bed directory
        </h4>
        <p className="mt-1 text-xs text-slate-500">
          Bed assignments and availability for this ward.
        </p>
      </div>

      <span className="self-start rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-500 sm:self-auto">
        {beds.length} beds
      </span>
    </div>

    {beds.length > 0 ? (
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {beds.map((bed) => (
          <BedCard key={bed.bedNumber} {...bed} />
        ))}
      </div>
    ) : (
      <div className="rounded-xl border border-dashed border-slate-200 py-10 text-center">
        <BedDouble className="mx-auto text-slate-300" size={26} />
        <p className="mt-3 text-sm font-semibold text-slate-700">
          No beds configured
        </p>
        <p className="mt-1 text-xs text-slate-500">
          Beds for this ward will appear here when configured.
        </p>
      </div>
    )}
  </div>
</section>


);
}

function Metric({
icon,
label,
value,
color,
}: {
icon: React.ReactNode;
label: string;
value: number;
color: string;
}) {
return ( <div className="min-w-0 rounded-xl border border-slate-100 bg-white p-3">
<div className={`flex items-center gap-1.5 ${color}`}>
{icon} <span className="truncate text-[11px] font-medium text-slate-500">
{label} </span> </div>

  <p className="mt-2 text-xl font-bold tracking-tight text-[#10243B]">
    {value.toString().padStart(2, "0")}
  </p>
</div>


);
}

function StatusLegend({
color,
label,
}: {
color: string;
label: string;
}) {
return ( <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-slate-500">
<span className={`h-2 w-2 rounded-full ${color}`} />
{label} </span>
);
}
