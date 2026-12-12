"use client";

import Link from "next/link";
import { useModuleRecords } from "@/lib/use-module-records";
import { recordNumber, recordText } from "@/lib/module-records";
import {
  ArrowRight,
  CheckCircle2,
  KeyRound,
  LockKeyhole,
  ShieldCheck,
  Users,
} from "lucide-react";

import { buttonVariants } from "@/components/ui/button";
import { RoleStatCard } from "@/components/roles/role-stat-card";
import { RoleTable, type HospitalRole } from "@/components/roles/role-table";
import AppShell from "@/components/layout/app-shell";

const accessAreas = [
  {
    icon: Users,
    title: "User access",
    description: "Control access according to staff responsibilities.",
  },
  {
    icon: LockKeyhole,
    title: "Clinical permissions",
    description: "Protect access to patient records and clinical workflows.",
  },
  {
    icon: KeyRound,
    title: "Administrative access",
    description: "Separate operational privileges from administration.",
  },
];

export default function RolesPage() {
  const { records } = useModuleRecords<Record<string, unknown>>("roles");
  const roles: HospitalRole[] = records.map((record) => ({
    id: record.id,
    name: recordText(record.data, "name", record.title),
    description: recordText(record.data, "description", ""),
    users: recordNumber(record.data, "users"),
    permissions: Array.isArray(record.data.permissions)
      ? record.data.permissions.length
      : recordNumber(record.data, "permissionCount"),
    status: record.status === "INACTIVE" ? "INACTIVE" : "ACTIVE",
    systemRole: record.data.systemRole === true,
  }));
  const activeRoles = roles.filter((role) => role.status === "ACTIVE").length;
  const assignedUsers = roles.reduce((total, role) => total + role.users, 0);
  const permissionGroups = new Set(
    roles.flatMap((role) => Array.isArray(records.find((record) => record.id === role.id)?.data.permissionGroups)
      ? records.find((record) => record.id === role.id)?.data.permissionGroups as string[]
      : []),
  ).size;

  return (
    <AppShell>
      <div className="space-y-7">
        {/* Hero */}
        <section className="relative isolate overflow-hidden rounded-3xl bg-gradient-to-br from-[#10243B] via-[#173A52] to-[#116B70] px-5 py-7 text-white shadow-lg sm:px-8 sm:py-8">
          <div className="pointer-events-none absolute -right-16 -top-20 -z-10 h-72 w-72 rounded-full border border-white/10" />
          <div className="pointer-events-none absolute right-16 top-4 -z-10 h-40 w-40 rounded-full border border-white/10" />
          <div className="pointer-events-none absolute -bottom-20 left-1/3 -z-10 h-48 w-48 rounded-full bg-teal-300/10 blur-3xl" />

          <div className="relative flex flex-col justify-between gap-7 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-teal-300/25 bg-white/10 px-3 py-1.5 text-xs font-medium text-teal-100">
                <ShieldCheck size={14} />
                HOSPITAL ADMINISTRATION / ACCESS CONTROL
              </div>

              <div className="flex items-start gap-4">
                <div className="hidden h-16 w-16 shrink-0 items-center justify-center rounded-2xl border border-white/15 bg-white/10 text-teal-200 shadow-inner sm:flex">
                  <ShieldCheck size={30} />
                </div>

                <div>
                  <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
                    Roles & Permissions
                  </h1>
                  <p className="mt-3 max-w-xl text-sm leading-6 text-slate-200 sm:text-base">
                    Define staff responsibilities and manage access to clinical
                    workflows, patient information, and hospital administration
                    tools.
                  </p>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-3 text-xs text-slate-200">
                <span className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-white/10 px-3 py-2">
                  <CheckCircle2 size={15} className="text-teal-200" />
                  Role directory
                </span>
                <span className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-white/10 px-3 py-2">
                  <LockKeyhole size={15} className="text-teal-200" />
                  Access management
                </span>
              </div>
            </div>

            <div className="flex shrink-0 flex-col gap-3 sm:flex-row lg:flex-col">
              <Link
                href="/roles/new"
                className="flex items-center h-11 gap-2 rounded-xl bg-white px-5 font-semibold text-[#10243B] shadow-sm hover:bg-teal-50"
              >
                <ShieldCheck size={17} />
                Create Role
                <ArrowRight size={16} />
              </Link>

              <div className="rounded-xl border border-white/15 bg-white/10 px-4 py-3">
                <p className="text-xs text-slate-300">Access management</p>
                <p className="mt-1 text-sm font-semibold text-white">
                  Role-based access control
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Statistics */}
        <section>
          <div className="mb-4">
            <h2 className="text-lg font-semibold tracking-tight text-slate-900">
              Access overview
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Summary of roles and permission groups in the hospital system.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <RoleStatCard
              title="Total Roles"
              value={roles.length}
              description="System and custom roles"
            />
            <RoleStatCard
              title="Active Roles"
              value={activeRoles}
              description="Available for assignment"
            />
            <RoleStatCard
              title="Assigned Users"
              value={assignedUsers}
              description="Across stored roles"
            />
            <RoleStatCard
              title="Permission Groups"
              value={permissionGroups}
              description="Clinical and administrative areas"
            />
          </div>
        </section>

        {/* Permission areas */}
        <section>
          <div className="mb-4">
            <h2 className="text-lg font-semibold tracking-tight text-slate-900">
              Access management areas
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Organize permissions around staff duties and hospital workflows.
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            {accessAreas.map((area) => {
              const Icon = area.icon;

              return (
                <div
                  key={area.title}
                  className="group rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-teal-200 hover:shadow-md"
                >
                  <div className="flex items-start gap-4">
                    <div className="rounded-xl bg-teal-50 p-3 text-[#116B70] transition-colors group-hover:bg-teal-100">
                      <Icon size={21} />
                    </div>

                    <div>
                      <h3 className="font-semibold text-slate-900">
                        {area.title}
                      </h3>
                      <p className="mt-1 text-sm leading-5 text-slate-500">
                        {area.description}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Roles directory */}
        <section className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm">
          <div className="flex flex-col justify-between gap-3 border-b border-slate-100 px-5 py-5 sm:flex-row sm:items-center sm:px-6">
            <div>
              <h2 className="text-lg font-semibold text-slate-900">
                Roles directory
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                Review available roles and manage their assignments.
              </p>
            </div>

            <Link
              href="/roles/new"
              className={buttonVariants({
                variant: "outline",
                className:
                  "h-10 gap-2 rounded-xl border-slate-200 text-slate-700 hover:border-teal-200 hover:bg-teal-50 hover:text-[#116B70]",
              })}
            >
              Create another role
              <ArrowRight size={15} />
            </Link>
          </div>

          <div className="p-3 sm:p-5">
            <RoleTable roles={roles} />
          </div>
        </section>

        {/* Security notice */}
        <section className="rounded-2xl border border-amber-200/80 bg-amber-50/70 p-4 sm:p-5">
          <div className="flex items-start gap-3">
            <div className="rounded-xl bg-amber-100 p-2.5 text-amber-800">
              <ShieldCheck size={19} />
            </div>

            <div>
              <h3 className="text-sm font-semibold text-amber-950">
                Security and authorization
              </h3>
              <p className="mt-1 text-sm leading-6 text-amber-900/80">
                Enforce role permissions
                on the backend and verify authorization on every protected API
                request. Hiding a menu item in the frontend alone does not
                secure patient records or clinical operations.
              </p>
            </div>
          </div>
        </section>
      </div>
    </AppShell>
  );
}