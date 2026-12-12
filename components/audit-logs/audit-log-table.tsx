
"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { Search, ShieldAlert } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { NativeSelect } from "@/components/ui/native-select";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export interface AuditLog {
  id: string;
  timestamp: string;
  user: string;
  role: string;
  action: string;
  module: string;
  entity: string;
  entityId: string;
  status: "SUCCESS" | "FAILED";
  ipAddress: string;
  description: string;
}

type Props = {
  logs: AuditLog[];
};

export function AuditLogTable({ logs }: Props) {
  const router = useRouter();
  const [search, setSearch] = useState("");
  const [moduleFilter, setModuleFilter] = useState("ALL");
  const [statusFilter, setStatusFilter] = useState("ALL");
  const [actionFilter, setActionFilter] = useState("ALL");

  const filteredLogs = useMemo(() => {
    const query = search.trim().toLowerCase();

    return logs.filter((log) => {
      const matchesSearch = [
        log.id,
        log.user,
        log.role,
        log.action,
        log.module,
        log.entityId,
        log.description,
      ].some((value) => value.toLowerCase().includes(query));

      return (
        matchesSearch &&
        (moduleFilter === "ALL" || log.module === moduleFilter) &&
        (statusFilter === "ALL" || log.status === statusFilter) &&
        (actionFilter === "ALL" || log.action === actionFilter)
      );
    });
  }, [logs, search, moduleFilter, statusFilter, actionFilter]);

  return (
    <Card>
      <CardHeader>
        <CardTitle>Activity History</CardTitle>
      </CardHeader>

      <CardContent className="space-y-4">
        <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-4">
          <div className="relative">
            <Search className="absolute left-3 top-3 size-4 text-muted-foreground" />
            <Input
              className="pl-9"
              placeholder="Search user, record, action..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <NativeSelect
            className="h-10 rounded-md border border-input bg-background px-3 text-sm"
            value={moduleFilter}
            onChange={(e) => setModuleFilter(e.target.value)}
            aria-label="Filter by module"
          >
            <option value="ALL">All modules</option>
            <option value="Patients">Patients</option>
            <option value="Billing">Billing</option>
            <option value="Laboratory">Laboratory</option>
            <option value="Roles">Roles</option>
            <option value="Pharmacy">Pharmacy</option>
            <option value="OPD">OPD</option>
          </NativeSelect>

          <NativeSelect
            className="h-10 rounded-md border border-input bg-background px-3 text-sm"
            value={actionFilter}
            onChange={(e) => setActionFilter(e.target.value)}
            aria-label="Filter by action"
          >
            <option value="ALL">All actions</option>
            <option value="VIEW">View</option>
            <option value="CREATE">Create</option>
            <option value="UPDATE">Update</option>
            <option value="DELETE">Delete</option>
            <option value="DISPENSE">Dispense</option>
          </NativeSelect>

          <NativeSelect
            className="h-10 rounded-md border border-input bg-background px-3 text-sm"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            aria-label="Filter by status"
          >
            <option value="ALL">All results</option>
            <option value="SUCCESS">Successful</option>
            <option value="FAILED">Failed</option>
          </NativeSelect>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[1000px] text-sm">
            <thead>
              <tr className="border-b text-left text-muted-foreground">
                <th className="p-3 font-medium">Timestamp</th>
                <th className="p-3 font-medium">User</th>
                <th className="p-3 font-medium">Action</th>
                <th className="p-3 font-medium">Module</th>
                <th className="p-3 font-medium">Record</th>
                <th className="p-3 font-medium">Result</th>
                <th className="p-3 font-medium">Details</th>
              </tr>
            </thead>

            <tbody>
              {filteredLogs.map((log) => (
                <tr
                  key={log.id}
                  className="border-b last:border-0 hover:bg-muted/40"
                >
                  <td className="whitespace-nowrap p-3">
                    {new Date(log.timestamp).toLocaleString("en-IN", {
                      dateStyle: "medium",
                      timeStyle: "short",
                    })}
                  </td>

                  <td className="p-3">
                    <p className="font-medium">{log.user}</p>
                    <p className="text-xs text-muted-foreground">{log.role}</p>
                  </td>

                  <td className="p-3">
                    <Badge variant="outline">{log.action}</Badge>
                  </td>

                  <td className="p-3">{log.module}</td>

                  <td className="p-3">
                    <p>{log.entity}</p>
                    <p className="text-xs text-muted-foreground">
                      {log.entityId}
                    </p>
                  </td>

                  <td className="p-3">
                    <Badge
                      variant={log.status === "SUCCESS" ? "secondary" : "destructive"}
                    >
                      {log.status}
                    </Badge>
                  </td>

                  <td className="p-3">
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => router.push(`/audit-logs/${log.id}`)}
                    >
                      View
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {filteredLogs.length === 0 && (
          <div className="flex flex-col items-center gap-2 py-10 text-center">
            <ShieldAlert className="size-8 text-muted-foreground" />
            <p className="font-medium">No matching audit records</p>
            <p className="text-sm text-muted-foreground">
              Try changing your search or filters.
            </p>
          </div>
        )}

        <p className="text-xs text-muted-foreground">
          Showing {filteredLogs.length} of {logs.length} records.
        </p>
      </CardContent>
    </Card>
  );
}