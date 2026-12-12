import { LucideIcon } from "lucide-react";

type InventoryStatCardProps = {
  title: string;
  value: string;
  description: string;
  icon: LucideIcon;
};

export default function InventoryStatCard({
  title,
  value,
  description,
  icon: Icon,
}: InventoryStatCardProps) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5">
      <div className="flex items-center justify-between">
        <p className="text-sm font-medium text-slate-500">
          {title}
        </p>

        <div className="rounded-lg bg-slate-100 p-2">
          <Icon size={18} className="text-slate-700" />
        </div>
      </div>

      <p className="mt-4 text-3xl font-bold text-slate-900">
        {value}
      </p>

      <p className="mt-1 text-xs text-slate-500">
        {description}
      </p>
    </div>
  );
}