
import type { ElementType } from "react";
import {
  ArrowDownRight,
  ArrowUpRight,
  Minus,
  TrendingUp,
} from "lucide-react";

type StatCardProps = {
  title: string;
  value: string;
  description: string;
  icon: ElementType;
};

const cardStyles: Record<
  string,
  {
    iconBg: string;
    iconColor: string;
    accent: string;
    iconRing: string;
  }
> = {
  "Total Patients": {
    iconBg: "bg-blue-50",
    iconColor: "text-blue-700",
    accent: "from-blue-500 to-cyan-400",
    iconRing: "ring-blue-100",
  },
  "Occupied Beds": {
    iconBg: "bg-teal-50",
    iconColor: "text-teal-700",
    accent: "from-teal-500 to-emerald-400",
    iconRing: "ring-teal-100",
  },
  "Today's OPD": {
    iconBg: "bg-violet-50",
    iconColor: "text-violet-700",
    accent: "from-violet-500 to-purple-400",
    iconRing: "ring-violet-100",
  },
  Emergency: {
    iconBg: "bg-rose-50",
    iconColor: "text-rose-700",
    accent: "from-rose-500 to-orange-400",
    iconRing: "ring-rose-100",
  },
};

export default function StatCard({
  title,
  value,
  description,
  icon: Icon,
}: StatCardProps) {
  const style = cardStyles[title] ?? {
    iconBg: "bg-slate-100",
    iconColor: "text-slate-700",
    accent: "from-slate-500 to-slate-300",
    iconRing: "ring-slate-200",
  };

  const trimmedDescription = description.trim();
  const isPositive = trimmedDescription.startsWith("+");
  const isNegative = trimmedDescription.startsWith("-");
  const isNeutral = !isPositive && !isNegative;

  const TrendIcon = isPositive
    ? ArrowUpRight
    : isNegative
      ? ArrowDownRight
      : isNeutral
        ? TrendingUp
        : Minus;

  return (
    <article className="group relative overflow-hidden rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-slate-300 hover:shadow-lg hover:shadow-slate-900/[0.06]">
      {/* Top accent */}
      <div
        className={`absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r ${style.accent} opacity-70 transition-opacity duration-300 group-hover:opacity-100`}
      />

      {/* Soft decorative background */}
      <div
        className={`pointer-events-none absolute -right-8 -top-10 h-28 w-28 rounded-full ${style.iconBg} opacity-40 blur-2xl transition-opacity duration-300 group-hover:opacity-70`}
      />

      <div className="relative flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="text-[13px] font-semibold text-slate-500">
            {title}
          </p>

          <p className="mt-3 text-3xl font-bold tracking-tight text-[#10243B] sm:text-[32px]">
            {value}
          </p>
        </div>

        <div
          className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl ${style.iconBg} ${style.iconColor} ring-1 ring-inset ${style.iconRing} transition-transform duration-300 group-hover:scale-105`}
        >
          <Icon size={22} strokeWidth={1.9} />
        </div>
      </div>

      <div className="relative mt-5 flex min-h-6 flex-wrap items-center gap-1.5 border-t border-slate-100 pt-3">
        <span
          className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${
            isPositive
              ? "bg-emerald-50 text-emerald-700"
              : isNegative
                ? "bg-rose-50 text-rose-700"
                : "bg-slate-100 text-slate-500"
          }`}
        >
          <TrendIcon size={13} strokeWidth={2.2} />
        </span>

        <p
          className={`text-xs font-medium leading-5 ${
            isPositive
              ? "text-emerald-700"
              : isNegative
                ? "text-rose-700"
                : "text-slate-500"
          }`}
        >
          {description}
        </p>
      </div>
    </article>
  );
}