"use client";

import { Suspense, useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import {
  Activity,
  ArrowLeft,
  ArrowRight,
  Building2,
  CheckCircle2,
  Clock3,
  MapPin,
  Phone,
  ShieldCheck,
  Stethoscope,
  Users,
  UserRound,
} from "lucide-react";

import AppShell from "@/components/layout/app-shell";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { apiUrl } from "@/lib/api";

interface Department {
  id: string;
  name: string;
  code: string;
  description: string | null;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

function DetailCard({
  icon: Icon,
  label,
  value,
  description,
}: {
  icon: typeof Building2;
  label: string;
  value: string | number;
  description?: string;
}) {
  return (
    <Card className="rounded-2xl border-slate-200/80 shadow-sm transition-shadow hover:shadow-md">
      <CardContent className="p-5">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <p className="text-sm font-medium text-slate-500">{label}</p>
            <p className="mt-2 break-words text-xl font-bold tracking-tight text-slate-900">
              {value}
            </p>
            {description && (
              <p className="mt-1 text-xs leading-5 text-slate-500">
                {description}
              </p>
            )}
          </div>
          <div className="shrink-0 rounded-xl bg-teal-50 p-3 text-[#116B70]">
            <Icon className="h-5 w-5" />
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

export default function DepartmentDetailsPage() {
  return (
    <Suspense
      fallback={
        <div className="animate-pulse space-y-4 p-6">
          <div className="h-8 w-48 rounded-lg bg-slate-200" />
          <div className="h-48 rounded-2xl bg-slate-200" />
          <div className="h-32 rounded-2xl bg-slate-200" />
        </div>
      }
    >
      <DepartmentDetailsContent />
    </Suspense>
  );
}

function DepartmentDetailsContent() {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const id = params.id;

  const [department, setDepartment] = useState<Department | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    async function loadDepartment() {
      setLoading(true);
      setError("");

      try {
        const response = await fetch(
          apiUrl(`/departments/${encodeURIComponent(id)}`),
          {
            cache: "no-store",
            credentials: "include",
            signal: controller.signal,
          }
        );

        if (response.status === 404) {
          setDepartment(null);
          return;
        }

        if (!response.ok) {
          throw new Error(
            `Unable to load department (HTTP ${response.status}).`
          );
        }

        const result: unknown = await response.json();

        if (
          !result ||
          typeof result !== "object" ||
          !("success" in result) ||
          !("data" in result) ||
          !result.success ||
          !result.data ||
          typeof result.data !== "object" ||
          !("id" in result.data) ||
          !("name" in result.data) ||
          !("code" in result.data) ||
          !("isActive" in result.data)
        ) {
          throw new Error("The departments API returned an unexpected response.");
        }

        setDepartment(result.data as Department);

      } catch (err) {
        if (err instanceof Error && err.name === "AbortError") return;

        setError(
          err instanceof Error
            ? err.message
            : "Unable to load department details."
        );
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }

    void loadDepartment();

    return () => controller.abort();
  }, [id]);

  const backButton = (
    <Button
      variant="ghost"
      onClick={() => router.push("/departments")}
      className="rounded-xl text-slate-600 hover:bg-slate-100 hover:text-slate-900"
    >
      <ArrowLeft className="mr-2 h-4 w-4" />
      Back to departments
    </Button>
  );

  return (
    <AppShell>
      <div className="space-y-7">
        {backButton}

        {loading ? (
          <Card className="rounded-3xl">
            <CardContent className="py-16 text-center text-muted-foreground">
              Loading department details...
            </CardContent>
          </Card>
        ) : error ? (
          <Card className="rounded-3xl">
            <CardContent className="flex flex-col items-center gap-4 py-16 text-center">
              <p className="font-semibold text-destructive">{error}</p>
              <Button
                variant="outline"
                onClick={() => window.location.reload()}
              >
                Try again
              </Button>
            </CardContent>
          </Card>
        ) : !department ? (
          <Card className="rounded-3xl">
            <CardContent className="flex flex-col items-center px-6 py-16 text-center">
              <Building2 className="h-10 w-10 text-slate-500" />
              <h1 className="mt-5 text-xl font-bold">Department not found</h1>
              <p className="mt-2 text-sm text-muted-foreground">
                This department could not be found in the database.
              </p>
              <Button
                className="mt-6 bg-[#116B70] hover:bg-[#0D575B]"
                onClick={() => router.push("/departments")}
              >
                View departments
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </CardContent>
          </Card>
        ) : (
          <>
            <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#10243B] via-[#153D54] to-[#116B70] p-6 text-white shadow-lg sm:p-8">
              <div className="pointer-events-none absolute -right-12 -top-16 h-64 w-64 rounded-full bg-white/5 blur-3xl" />

              <div className="relative">
                <div className="mb-5 flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-xs font-medium text-teal-100">
                    <Building2 className="h-3.5 w-3.5" />
                    DEPARTMENT PROFILE
                  </span>

                  <Badge
                    variant="outline"
                    className={
                      department.isActive
                        ? "border-emerald-300/30 bg-emerald-400/15 text-emerald-100"
                        : "border-white/20 bg-white/10 text-slate-200"
                    }
                  >
                    {department.isActive ? "ACTIVE" : "INACTIVE"}
                  </Badge>
                </div>

                <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
                  <div className="flex items-start gap-4">
                    <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border border-white/15 bg-white/10 sm:h-20 sm:w-20">
                      <Building2 className="h-8 w-8 text-teal-100 sm:h-10 sm:w-10" />
                    </div>

                    <div className="min-w-0">
                      <p className="text-sm font-medium text-teal-100">
                        {department.code}
                      </p>
                      <h1 className="mt-1 break-words text-3xl font-bold tracking-tight sm:text-4xl">
                        {department.name}
                      </h1>
                      <p className="mt-3 text-sm text-slate-200">
                        {department.description || "No description provided"}
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3 sm:min-w-64">
                    <div className="rounded-2xl border border-white/10 bg-white/10 p-4">
                      <p className="text-xs text-slate-200">Doctors</p>
                      <p className="mt-1 text-2xl font-bold">—</p>
                    </div>
                    <div className="rounded-2xl border border-white/10 bg-white/10 p-4">
                      <p className="text-xs text-slate-200">Support staff</p>
                      <p className="mt-1 text-2xl font-bold">—</p>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            <section>
              <div className="mb-4">
                <h2 className="text-lg font-semibold tracking-tight text-slate-900">
                  Department overview
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                  Information retrieved from the hospital database.
                </p>
              </div>

              <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                <DetailCard
                  icon={Users}
                  label="Total workforce"
                  value="—"
                  description="Not provided by the API"
                />
                <DetailCard
                  icon={Stethoscope}
                  label="Medical team"
                  value="—"
                  description="Not provided by the API"
                />
                <DetailCard
                  icon={UserRound}
                  label="Department head"
                  value="—"
                  description="Not provided by the API"
                />
                <DetailCard
                  icon={MapPin}
                  label="Location"
                  value="—"
                  description="Not provided by the API"
                />
              </div>
            </section>

            <div className="grid gap-6 xl:grid-cols-5">
              <Card className="rounded-2xl border-slate-200/80 shadow-sm xl:col-span-3">
                <CardHeader className="border-b border-slate-100">
                  <CardTitle className="text-base">
                    Department information
                  </CardTitle>
                </CardHeader>

                <CardContent className="grid gap-5 p-5 sm:grid-cols-2 sm:p-6">
                  <div className="flex items-start gap-3">
                    <Building2 className="mt-1 h-5 w-5 text-[#116B70]" />
                    <div>
                      <p className="text-xs uppercase tracking-wide text-slate-500">
                        Department name
                      </p>
                      <p className="mt-1 font-semibold">{department.name}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Activity className="mt-1 h-5 w-5 text-[#116B70]" />
                    <div>
                      <p className="text-xs uppercase tracking-wide text-slate-500">
                        Department code
                      </p>
                      <p className="mt-1 font-semibold">{department.code}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="mt-1 h-5 w-5 text-[#116B70]" />
                    <div>
                      <p className="text-xs uppercase tracking-wide text-slate-500">
                        Operational status
                      </p>
                      <p className="mt-1 font-semibold">
                        {department.isActive ? "Operational" : "Inactive"}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Phone className="mt-1 h-5 w-5 text-[#116B70]" />
                    <div>
                      <p className="text-xs uppercase tracking-wide text-slate-500">
                        Contact extension
                      </p>
                      <p className="mt-1 font-semibold">—</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 sm:col-span-2">
                    <ShieldCheck className="mt-1 h-5 w-5 text-[#116B70]" />
                    <div>
                      <p className="text-xs uppercase tracking-wide text-slate-500">
                        Description
                      </p>
                      <p className="mt-1 font-semibold">
                        {department.description || "No description provided"}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 sm:col-span-2">
                    <Clock3 className="mt-1 h-5 w-5 text-[#116B70]" />
                    <div>
                      <p className="text-xs uppercase tracking-wide text-slate-500">
                        Created at
                      </p>
                      <p className="mt-1 font-semibold">
                        {new Date(department.createdAt).toLocaleString("en-IN")}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="rounded-2xl border-slate-200/80 shadow-sm xl:col-span-2">
                <CardHeader className="border-b border-slate-100">
                  <div className="flex items-center gap-3">
                    <div className="rounded-xl bg-teal-50 p-2.5 text-[#116B70]">
                      <Activity className="h-5 w-5" />
                    </div>
                    <CardTitle className="text-base">
                      Department operations
                    </CardTitle>
                  </div>
                </CardHeader>

                <CardContent className="space-y-4 p-5">
                  {[
                    {
                      icon: Users,
                      title: "Staff allocation",
                      description: "Workforce information is not yet available.",
                    },
                    {
                      icon: Building2,
                      title: "Bed capacity",
                      description: "Ward and bed utilization is not yet connected.",
                    },
                    {
                      icon: Stethoscope,
                      title: "Appointments",
                      description: "Clinical schedules are not yet connected.",
                    },
                    {
                      icon: Clock3,
                      title: "Performance",
                      description: "Operational metrics are not yet available.",
                    },
                  ].map((item) => {
                    const Icon = item.icon;

                    return (
                      <div key={item.title} className="flex items-start gap-3">
                        <div className="mt-0.5 rounded-lg bg-slate-100 p-2 text-slate-600">
                          <Icon className="h-4 w-4" />
                        </div>
                        <div>
                          <p className="text-sm font-medium text-slate-800">
                            {item.title}
                          </p>
                          <p className="mt-1 text-xs leading-5 text-slate-500">
                            {item.description}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </CardContent>
              </Card>
            </div>

            <div className="flex items-start gap-3 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3.5">
              <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#116B70]" />
              <div>
                <p className="text-sm font-medium text-slate-800">
                  Live department record
                </p>
                <p className="mt-1 text-xs leading-5 text-slate-500">
                  Department details and status are loaded from the API.
                  Staffing, leadership, location, and operational metrics
                  require additional backend data.
                </p>
              </div>
            </div>
          </>
        )}
      </div>
    </AppShell>
  );
}