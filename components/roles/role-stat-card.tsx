
import { Card, CardContent } from "@/components/ui/card";

interface RoleStatCardProps {
  title: string;
  value: number;
  description: string;
}

export function RoleStatCard({
  title,
  value,
  description,
}: RoleStatCardProps) {
  return (
    <Card>
      <CardContent className="p-5">
        <p className="text-sm text-muted-foreground">{title}</p>
        <p className="mt-2 text-2xl font-semibold">{value}</p>
        <p className="mt-1 text-xs text-muted-foreground">
          {description}
        </p>
      </CardContent>
    </Card>
  );
}