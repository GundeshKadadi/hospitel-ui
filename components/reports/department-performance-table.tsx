
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const departments = [
  {
    name: "Cardiology",
    visits: 245,
    admissions: 42,
    revenue: 845000,
    occupancy: 88,
  },
  {
    name: "Orthopedics",
    visits: 198,
    admissions: 36,
    revenue: 672000,
    occupancy: 82,
  },
  {
    name: "General Medicine",
    visits: 385,
    admissions: 54,
    revenue: 728000,
    occupancy: 76,
  },
  {
    name: "Pediatrics",
    visits: 176,
    admissions: 21,
    revenue: 342000,
    occupancy: 64,
  },
  {
    name: "Neurology",
    visits: 142,
    admissions: 28,
    revenue: 519000,
    occupancy: 91,
  },
];

export function DepartmentPerformanceTable() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Department Performance</CardTitle>
        <p className="text-sm text-muted-foreground">
          Sample operational metrics by department
        </p>
      </CardHeader>

      <CardContent>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[760px] text-sm">
            <thead>
              <tr className="border-b text-left text-muted-foreground">
                <th className="p-3 font-medium">Department</th>
                <th className="p-3 font-medium">OPD Visits</th>
                <th className="p-3 font-medium">Admissions</th>
                <th className="p-3 font-medium">Revenue</th>
                <th className="p-3 font-medium">Bed Occupancy</th>
                <th className="p-3 font-medium">Status</th>
              </tr>
            </thead>

            <tbody>
              {departments.map((department) => (
                <tr
                  key={department.name}
                  className="border-b last:border-0"
                >
                  <td className="p-3 font-medium">{department.name}</td>
                  <td className="p-3">{department.visits}</td>
                  <td className="p-3">{department.admissions}</td>
                  <td className="p-3">
                    {department.revenue.toLocaleString("en-IN", {
                      style: "currency",
                      currency: "INR",
                      maximumFractionDigits: 0,
                    })}
                  </td>
                  <td className="p-3">
                    <div className="flex items-center gap-2">
                      <div className="h-2 w-20 overflow-hidden rounded-full bg-muted">
                        <div
                          className="h-full rounded-full bg-primary"
                          style={{ width: `${department.occupancy}%` }}
                        />
                      </div>
                      <span>{department.occupancy}%</span>
                    </div>
                  </td>
                  <td className="p-3">
                    <Badge
                      variant={
                        department.occupancy >= 90
                          ? "destructive"
                          : department.occupancy >= 80
                            ? "secondary"
                            : "outline"
                      }
                    >
                      {department.occupancy >= 90
                        ? "High occupancy"
                        : department.occupancy >= 80
                          ? "Busy"
                          : "Normal"}
                    </Badge>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </CardContent>
    </Card>
  );
}