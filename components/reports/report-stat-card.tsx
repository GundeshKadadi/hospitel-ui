
import { Card, CardContent } from "@/components/ui/card";
import { TrendingUp } from "lucide-react";

interface ReportStatCardProps {
  title: string;
  value: string;
  change: string;
  description: string;
}

export function ReportStatCard({
  title,
  value,
  change,
  description,
}: ReportStatCardProps) {
  return (
    <Card>
      <CardContent className="p-5">
        <p className="text-sm text-muted-foreground">{title}</p>

        <div className="mt-2 flex flex-wrap items-center gap-2">
          <p className="text-2xl font-semibold">{value}</p>
          <span className="flex items-center gap-1 text-xs text-emerald-600">
            <TrendingUp className="size-3" />
            {change}
          </span>
        </div>

        <p className="mt-2 text-xs text-muted-foreground">{description}</p>
      </CardContent>
    </Card>
  );
}