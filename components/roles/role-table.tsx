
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

export interface HospitalRole {
  id: string;
  name: string;
  description: string;
  users: number;
  permissions: number;
  status: "ACTIVE" | "INACTIVE";
  systemRole: boolean;
}

export function RoleTable({ roles }: { roles: HospitalRole[] }) {
  const router = useRouter();

  return (
    <Card>
      <CardHeader>
        <CardTitle>Roles Directory</CardTitle>
      </CardHeader>

      <CardContent>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[800px] text-sm">
            <thead>
              <tr className="border-b text-left text-muted-foreground">
                <th className="p-3 font-medium">Role</th>
                <th className="p-3 font-medium">Assigned Users</th>
                <th className="p-3 font-medium">Permissions</th>
                <th className="p-3 font-medium">Type</th>
                <th className="p-3 font-medium">Status</th>
                <th className="p-3 font-medium">Action</th>
              </tr>
            </thead>

            <tbody>
              {roles.map((role) => (
                <tr
                  key={role.id}
                  className="border-b last:border-0 hover:bg-muted/40"
                >
                  <td className="p-3">
                    <p className="font-medium">{role.name}</p>
                    <p className="mt-1 text-xs text-muted-foreground">
                      {role.description}
                    </p>
                  </td>
                  <td className="p-3">{role.users}</td>
                  <td className="p-3">{role.permissions}</td>
                  <td className="p-3">
                    <Badge variant={role.systemRole ? "secondary" : "outline"}>
                      {role.systemRole ? "System" : "Custom"}
                    </Badge>
                  </td>
                  <td className="p-3">
                    <Badge
                      variant={role.status === "ACTIVE" ? "default" : "secondary"}
                    >
                      {role.status}
                    </Badge>
                  </td>
                  <td className="p-3">
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => router.push(`/roles/${role.id}`)}
                    >
                      View
                    </Button>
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