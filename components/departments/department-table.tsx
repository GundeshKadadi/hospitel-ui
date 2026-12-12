"use client";

import { useRouter } from "next/navigation";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export interface Department {
  id: string;
  name: string;
  code: string;
  description: string | null;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

interface DepartmentTableProps {
  departments: Department[];
}

export function DepartmentTable({
  departments,
}: DepartmentTableProps) {
  const router = useRouter();

  return (
    <Card>
      <CardHeader>
        <CardTitle>Department Directory</CardTitle>
      </CardHeader>

      <CardContent>
        {departments.length === 0 ? (
          <div className="py-10 text-center text-sm text-muted-foreground">
            No departments found.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[700px] text-sm">
              <thead>
                <tr className="border-b text-left text-muted-foreground">
                  <th className="p-3 font-medium">Department</th>
                  <th className="p-3 font-medium">Code</th>
                  <th className="p-3 font-medium">Description</th>
                  <th className="p-3 font-medium">Created At</th>
                  <th className="p-3 font-medium">Status</th>
                  <th className="p-3 font-medium">Action</th>
                </tr>
              </thead>

              <tbody>
                {departments.map((department) => (
                  <tr
                    key={department.id}
                    className="border-b last:border-0 hover:bg-muted/40"
                  >
                    <td className="p-3 font-medium">
                      {department.name}
                    </td>

                    <td className="p-3">{department.code}</td>

                    <td className="p-3">
                      {department.description || "—"}
                    </td>

                    <td className="p-3">
                      {new Date(
                        department.createdAt
                      ).toLocaleDateString("en-IN")}
                    </td>

                    <td className="p-3">
                      <Badge
                        variant={
                          department.isActive
                            ? "default"
                            : "secondary"
                        }
                      >
                        {department.isActive ? "ACTIVE" : "INACTIVE"}
                      </Badge>
                    </td>

                    <td className="p-3">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() =>
                          router.push(
                            `/departments/${department.id}`
                          )
                        }
                      >
                        View
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </CardContent>
    </Card>
  );
}