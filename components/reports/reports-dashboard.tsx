
"use client";

import { useEffect, useMemo, useState } from "react";
import {
  Activity,
  BedDouble,
  Download,
  IndianRupee,
  Users,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { NativeSelect } from "@/components/ui/native-select";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ReportStatCard } from "@/components/reports/report-stat-card";
import { DepartmentPerformanceTable } from "@/components/reports/department-performance-table";
import { apiRequest } from "@/lib/api";

type ReportsData = {
  patients: number;
  appointmentsToday: number;
  activeAdmissions: number;
  beds: { occupied: number; total: number };
  operationalAlerts: { dischargePending: number };
  monthly: Array<{ month: string; patients: number; admissions: number; revenue: number }>;
  outstandingBilling: number;
};

const reportCategories = [
  "All Reports",
  "Patients",
  "Admissions",
  "Finance",
  "Capacity",
];

export function ReportsDashboard() {
  const [period, setPeriod] = useState("6");
  const [category, setCategory] = useState("All Reports");
  const [reports, setReports] = useState<ReportsData | null>(null);

  useEffect(() => {
    let isCurrent = true;
    void apiRequest<{ success: boolean; data: ReportsData }>("/reports")
      .then((response) => {
        if (isCurrent) setReports(response.data);
      })
      .catch((error: unknown) => {
        console.error("Loading report insights failed:", error);
      });
    return () => {
      isCurrent = false;
    };
  }, []);

  const data = useMemo(
    () => (reports?.monthly ?? []).slice(-Number(period)),
    [period, reports]
  );

  const maxRevenue = Math.max(...data.map((item) => item.revenue), 1);
  const maxPatients = Math.max(...data.map((item) => item.patients), 1);
  const periodRevenue = data.reduce((total, item) => total + item.revenue, 0);
  const periodAdmissions = data.reduce((total, item) => total + item.admissions, 0);
  const occupancy = reports?.beds.total
    ? Math.round((reports.beds.occupied / reports.beds.total) * 100)
    : 0;

  function exportReport() {
    const csvRows = [
      ["Month", "Patients", "Admissions", "Revenue (INR lakhs)"],
      ...data.map((item) => [
        item.month,
        item.patients,
        item.admissions,
        item.revenue,
      ]),
    ];

    const csv = csvRows
      .map((row) =>
        row.map((value) => `"${String(value).replace(/"/g, '""')}"`).join(",")
      )
      .join("\n");

    const blob = new Blob(["\uFEFF" + csv], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = "hospital-report.csv";
    anchor.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <h2 className="text-lg font-semibold">Hospital Overview</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Summary metrics and operational trends.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <NativeSelect
            aria-label="Report category"
            className="h-10 rounded-md border border-input bg-background px-3 text-sm"
            value={category}
            onChange={(event) => setCategory(event.target.value)}
          >
            {reportCategories.map((item) => (
              <option key={item}>{item}</option>
            ))}
          </NativeSelect>

          <NativeSelect
            aria-label="Report period"
            className="h-10 rounded-md border border-input bg-background px-3 text-sm"
            value={period}
            onChange={(event) => setPeriod(event.target.value)}
          >
            <option value="3">Last 3 months</option>
            <option value="6">Last 6 months</option>
          </NativeSelect>

          <Button variant="outline" onClick={exportReport}>
            <Download className="mr-2 size-4" />
            Export CSV
          </Button>
        </div>
      </div>

      {category === "All Reports" || category === "Patients" ? (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <ReportStatCard
            title="Registered Patients"
            value={(reports?.patients ?? 0).toLocaleString("en-IN")}
            change="Live"
            description="Registered patient records"
          />
          <ReportStatCard
            title="OPD Visits"
            value={(reports?.appointmentsToday ?? 0).toLocaleString("en-IN")}
            change="Today"
            description="Appointments scheduled today"
          />
          <ReportStatCard
            title="Admissions"
            value={periodAdmissions.toLocaleString("en-IN")}
            change="Selected period"
            description="Admissions in report period"
          />
          <ReportStatCard
            title="Average Wait"
            value="Not available"
            change=""
            description="Wait duration is not captured in source records"
          />
        </div>
      ) : null}

      {category === "All Reports" || category === "Finance" ? (
        <div className="grid gap-4 sm:grid-cols-2">
          <ReportStatCard
            title="Monthly Revenue"
            value={`₹${periodRevenue.toLocaleString("en-IN")}`}
            change="Selected period"
            description="Invoice amounts recorded in the report period"
          />
          <ReportStatCard
            title="Outstanding Billing"
            value={`₹${(reports?.outstandingBilling ?? 0).toLocaleString("en-IN")}`}
            change="Current"
            description="Outstanding invoice balances"
          />
        </div>
      ) : null}

      {category === "All Reports" || category === "Capacity" ? (
        <div className="grid gap-4 sm:grid-cols-2">
          <ReportStatCard
            title="Bed Occupancy"
            value={`${occupancy}%`}
            change="Current"
            description="Occupied beds divided by tracked capacity"
          />
          <ReportStatCard
            title="Discharges Pending"
            value={String(reports?.operationalAlerts.dischargePending ?? 0)}
            change="Current"
            description="Admissions awaiting discharge clearance"
          />
        </div>
      ) : null}

      {category === "All Reports" || category === "Admissions" ? (
        <ReportStatCard
          title="Average Length of Stay"
          value="Not available"
          change=""
          description="Length of stay is not included in the current report data"
        />
      ) : null}

      {(category === "All Reports" ||
        category === "Patients" ||
        category === "Admissions") && (
        <div className="grid gap-6 xl:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Users className="size-5" />
                Patient Activity
              </CardTitle>
              <p className="text-sm text-muted-foreground">
                Registered visits by month
              </p>
            </CardHeader>

            <CardContent>
              <div className="flex h-56 items-end gap-3">
                {data.map((item) => (
                  <div
                    key={item.month}
                    className="flex h-full min-w-0 flex-1 flex-col items-center justify-end gap-2"
                  >
                    <span className="text-xs text-muted-foreground">
                      {item.patients.toLocaleString("en-IN")}
                    </span>
                    <div
                      className="w-full max-w-12 rounded-t-md bg-primary/80"
                      style={{
                        height: `${(item.patients / maxPatients) * 70}%`,
                      }}
                    />
                    <span className="text-xs">{item.month}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <IndianRupee className="size-5" />
                Revenue Trend
              </CardTitle>
              <p className="text-sm text-muted-foreground">
                Monthly revenue in ₹ lakhs
              </p>
            </CardHeader>

            <CardContent>
              <div className="flex h-56 items-end gap-3">
                {data.map((item) => (
                  <div
                    key={item.month}
                    className="flex h-full min-w-0 flex-1 flex-col items-center justify-end gap-2"
                  >
                    <span className="text-xs text-muted-foreground">
                      ₹{item.revenue}L
                    </span>
                    <div
                      className="w-full max-w-12 rounded-t-md bg-emerald-600/80"
                      style={{
                        height: `${(item.revenue / maxRevenue) * 70}%`,
                      }}
                    />
                    <span className="text-xs">{item.month}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {(category === "All Reports" || category === "Capacity") && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BedDouble className="size-5" />
              Capacity Snapshot
            </CardTitle>
            <p className="text-sm text-muted-foreground">
              Illustrative hospital capacity indicators
            </p>
          </CardHeader>

          <CardContent className="grid gap-5 sm:grid-cols-3">
            <Metric label="Occupied beds" value="164 / 200" percent={82} />
            <Metric label="Discharge readiness" value="72%" percent={72} />
            <Metric label="OT utilization" value="76%" percent={76} />
          </CardContent>
        </Card>
      )}

      {(category === "All Reports" || category === "Admissions") && (
        <DepartmentPerformanceTable />
      )}

      <p className="text-xs text-muted-foreground">
        All figures are illustrative demo data. The selected period changes the
        sample charts and CSV export; summary cards and department metrics are
        not yet connected to live records.
      </p>
    </div>
  );
}

function Metric({
  label,
  value,
  percent,
}: {
  label: string;
  value: string;
  percent: number;
}) {
  return (
    <div className="space-y-3">
      <div className="flex items-center gap-2 text-sm text-muted-foreground">
        <Activity className="size-4" />
        {label}
      </div>
      <p className="text-xl font-semibold">{value}</p>
      <div className="h-2 overflow-hidden rounded-full bg-muted">
        <div
          className="h-full rounded-full bg-primary"
          style={{ width: `${percent}%` }}
        />
      </div>
    </div>
  );
}