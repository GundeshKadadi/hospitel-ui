"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import {
  Activity,
  ArrowRight,
  Building2,
  Stethoscope,
  Users,
  AlertCircle,
  LoaderCircle,
} from "lucide-react";

import AppShell from "@/components/layout/app-shell";
import { DepartmentStatCard } from "@/components/departments/department-stat-card";
import { DepartmentTable } from "@/components/departments/department-table";
import { buttonVariants } from "@/components/ui/button";
import { apiUrl } from "@/lib/api";

type Department = {
  id: string;
  name: string;
  code: string;
  description: string | null;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
};

const departmentHighlights = [
  {
    title: "Clinical departments",
    description: "Patient care and specialist services",
    icon: Stethoscope,
  },
  {
    title: "Hospital operations",
    description: "Teams, resources and daily coordination",
    icon: Building2,
  },
  {
    title: "Department performance",
    description: "Monitor activity across the hospital",
    icon: Activity,
  },
];

export default function DepartmentsPage() {
  const [departments, setDepartments] = useState<Department[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  async function loadDepartments() {
    try {
      const response = await fetch(apiUrl("/departments"), {
        cache: "no-store",
        credentials: "include",
      });

      const result = await response.json().catch(() => null);

      if (!response.ok) {
        throw new Error(
          result?.error ||
            result?.message ||
            "Failed to load departments."
        );
      }

      // Supports either a direct array or { departments: [...] }.
      const rows = Array.isArray(result)
        ? result
        : Array.isArray(result?.departments)
          ? result.departments
          : Array.isArray(result?.data)
            ? result.data
            : Array.isArray(result?.data?.departments)
              ? result.data.departments
              : null;

      if (!rows) {
        console.error("Unexpected departments API response:", result);
        throw new Error("Unable to read the departments returned by the API.");
      }

      setDepartments(rows);
      setError("");
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to connect to the departments API."
      );
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- updates follow awaited API requests
    void loadDepartments();
  }, []);

  const totalDepartments = departments.length;
  const activeDepartments = departments.filter(
    (department) => department.isActive
  ).length;

  return (
    <AppShell>
      <div className="space-y-7">
        <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#10243B] via-[#153D54] to-[#116B70] p-6 text-white shadow-lg sm:p-8">
          <div className="pointer-events-none absolute -right-16 -top-20 h-64 w-64 rounded-full bg-white/5 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-24 right-1/3 h-48 w-48 rounded-full bg-teal-300/10 blur-3xl" />

          <div className="relative flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-xs font-medium text-teal-100">
                <Building2 className="h-3.5 w-3.5" />
                HOSPITAL ADMINISTRATION
              </div>

              <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
                Departments
              </h1>

              <p className="mt-3 max-w-xl text-sm leading-6 text-slate-200 sm:text-base">
                Manage hospital departments, coordinate leadership, and
                maintain visibility into staffing and operational resources
                across your hospital.
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <Link
                  href="/departments/new"
                  className={buttonVariants({
                    className: "h-11 rounded-xl bg-white px-5 font-semibold text-[#10243B] hover:bg-slate-100",
                  })}
                >
                  <Building2 className="mr-2 h-4 w-4" />
                  Add Department
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>

                <div className="flex items-center gap-2 rounded-xl border border-white/15 bg-white/10 px-4 py-2.5 text-sm text-slate-100">
                  <Activity className="h-4 w-4 text-teal-200" />
                  Department directory
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 lg:w-64 lg:shrink-0">
              <div className="rounded-2xl border border-white/10 bg-white/10 p-4 backdrop-blur-sm">
                <p className="text-sm text-slate-200">Total departments</p>
                <p className="mt-2 text-3xl font-bold">
                  {loading ? "—" : totalDepartments}
                </p>
                <p className="mt-1 text-xs text-teal-100">Hospital-wide</p>
              </div>

              <div className="rounded-2xl border border-white/10 bg-white/10 p-4 backdrop-blur-sm">
                <p className="text-sm text-slate-200">Operational</p>
                <p className="mt-2 text-3xl font-bold">
                  {loading ? "—" : activeDepartments}
                </p>
                <p className="mt-1 text-xs text-teal-100">Currently active</p>
              </div>

              <div className="col-span-2 rounded-2xl border border-white/10 bg-slate-950/15 p-4">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p className="text-sm text-slate-200">
                      Workforce overview
                    </p>
                    <p className="mt-1 text-xl font-semibold">
                      Not configured
                    </p>
                  </div>
                  <div className="rounded-xl bg-white/10 p-3">
                    <Users className="h-6 w-6 text-teal-200" />
                  </div>
                </div>
                <p className="mt-2 text-xs text-slate-300">
                  Doctor and support staff assignments are not yet linked to
                  departments.
                </p>
              </div>
            </div>
          </div>
        </section>

        {error && (
          <div
            role="alert"
            className="flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700"
          >
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
            <div>
              <p className="font-medium">Unable to load departments</p>
              <p className="mt-1">{error}</p>
              <button
                type="button"
                onClick={() => {
                  setLoading(true);
                  setError("");
                  void loadDepartments();
                }}
                className="mt-2 font-semibold underline"
              >
                Try again
              </button>
            </div>
          </div>
        )}

        <section>
          <div className="mb-4">
            <h2 className="text-lg font-semibold tracking-tight text-slate-900">
              Department overview
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              A snapshot of your hospital&apos;s organizational structure.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <DepartmentStatCard
              title="Total Departments"
              value={loading ? "—" : totalDepartments}
              description="Across hospital operations"
            />
            <DepartmentStatCard
              title="Active Departments"
              value={loading ? "—" : activeDepartments}
              description="Currently operational"
            />
            <DepartmentStatCard
              title="Doctors"
              value="—"
              description="Department assignments not linked"
            />
            <DepartmentStatCard
              title="Support Staff"
              value="—"
              description="Staff records not configured"
            />
          </div>
        </section>

        <section className="grid gap-4 md:grid-cols-3">
          {departmentHighlights.map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.title}
                className="group rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-teal-200 hover:shadow-md"
              >
                <div className="flex items-start gap-4">
                  <div className="rounded-xl bg-teal-50 p-3 text-[#116B70] transition-colors group-hover:bg-teal-100">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-slate-900">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-sm leading-5 text-slate-500">
                      {item.description}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </section>

        <section className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm">
          <div className="flex flex-col justify-between gap-3 border-b border-slate-100 px-5 py-5 sm:flex-row sm:items-center sm:px-6">
            <div>
              <h2 className="text-lg font-semibold text-slate-900">
                Department directory
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                View and manage department details and assigned resources.
              </p>
            </div>

            <Link
              href="/departments/new"
              className={buttonVariants({
                variant: "outline",
                className: "h-10 rounded-xl border-slate-200",
              })}
            >
              Create department
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </div>

          <div className="p-3 sm:p-5">
            {loading ? (
              <div className="flex items-center justify-center gap-2 py-12 text-sm text-slate-500">
                <LoaderCircle className="h-4 w-4 animate-spin" />
                Loading departments...
              </div>
            ) : (
              <DepartmentTable departments={departments} />
            )}
          </div>
        </section>
      </div>
    </AppShell>
  );
}