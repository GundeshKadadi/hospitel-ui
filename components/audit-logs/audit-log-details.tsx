
"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { AuditLog } from "@/components/audit-logs/audit-log-table";
import { apiRequest } from "@/lib/api";

type AuditRecordResponse = {
  success: boolean;
  data: {
    id: string;
    module: string;
    title: string;
    status: string;
    createdAt: string;
    data: Record<string, unknown>;
  };
};

export function AuditLogDetails() {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const [log, setLog] = useState<AuditLog | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let isCurrent = true;
    void apiRequest<AuditRecordResponse>(`/audit-logs/${encodeURIComponent(params.id)}`)
      .then(({ data: record }) => {
        const data = record.data;
        if (isCurrent) {
          setLog({
            id: record.id,
            timestamp: record.createdAt,
            user: typeof data.user === "string" ? data.user : "System",
            role: typeof data.role === "string" ? data.role : "Unassigned",
            action: typeof data.action === "string" ? data.action.toUpperCase() : "UPDATE",
            module: typeof data.module === "string" ? data.module : record.module,
            entity: typeof data.entity === "string" ? data.entity : record.title,
            entityId: typeof data.entityId === "string" ? data.entityId : record.id,
            status: record.status === "FAILED" || data.success === false ? "FAILED" : "SUCCESS",
            ipAddress: typeof data.ipAddress === "string" ? data.ipAddress : "Not recorded",
            description: typeof data.description === "string" ? data.description : record.title,
          });
        }
      })
      .catch((error: unknown) => {
        console.error("Loading audit record failed:", error);
      })
      .finally(() => {
        if (isCurrent) setLoading(false);
      });

    return () => {
      isCurrent = false;
    };
  }, [params.id]);

  if (loading) {
    return <Card><CardContent className="p-6 text-sm text-muted-foreground">Loading audit record...</CardContent></Card>;
  }

  if (!log) {
    return (
      <Card>
        <CardContent className="space-y-4 p-6">
          <h2 className="text-xl font-semibold">Audit record not found</h2>
          <p className="text-sm text-muted-foreground">
            This record does not exist in the stored audit records.
          </p>
          <Button onClick={() => router.push("/audit-logs")}>
            <ArrowLeft className="mr-2 size-4" />
            Back to Audit Logs
          </Button>
        </CardContent>
      </Card>
    );
  }

  const fields = [
    ["Record ID", log.id],
    ["Timestamp", new Date(log.timestamp).toLocaleString("en-IN")],
    ["User", log.user],
    ["User Role", log.role],
    ["Action", log.action],
    ["Module", log.module],
    ["Entity Type", log.entity],
    ["Entity ID", log.entityId],
    ["IP Address", log.ipAddress],
  ];

  return (
    <div className="space-y-6">
      <Button variant="outline" onClick={() => router.push("/audit-logs")}>
        <ArrowLeft className="mr-2 size-4" />
        Back to Audit Logs
      </Button>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-sm text-muted-foreground">{log.id}</p>
          <h1 className="mt-1 text-2xl font-semibold">Activity Details</h1>
        </div>

        <Badge variant={log.status === "SUCCESS" ? "secondary" : "destructive"}>
          {log.status}
        </Badge>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Event Information</CardTitle>
        </CardHeader>

        <CardContent className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {fields.map(([label, value]) => (
            <div key={label}>
              <p className="text-sm text-muted-foreground">{label}</p>
              <p className="mt-1 break-words font-medium">{value}</p>
            </div>
          ))}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Event Description</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm">{log.description}</p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Integrity and Security</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground">
            Integrity verification and authenticated actor attribution depend on
            the server-side audit policy configured for this deployment.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}