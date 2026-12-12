"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  CalendarClock,
  CheckCircle2,
  Clock,
  Filter,
  Plus,
  Search,
  ShieldCheck,
  UserCheck,
  Users,
  X,
} from "lucide-react";

import AppShell from "@/components/layout/app-shell";
import StaffStatCard from "@/components/staff/staff-stat-card";
import StaffTable, {
  type StaffMember,
} from "@/components/staff/staff-table";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { NativeSelect } from "@/components/ui/native-select";
import { recordText } from "@/lib/module-records";
import { useModuleRecords } from "@/lib/use-module-records";

type StaffData = Record<string, unknown>;

export default function StaffPage() {
  const router = useRouter();
  const { records } = useModuleRecords<StaffData>("staff");
  const staffData: StaffMember[] = records.map((record) => {
    const data = record.data;
    const rawStatus = recordText(data, "status", record.status).toUpperCase();
    return {
      id: record.id,
      employeeId: recordText(data, "employeeId", record.title),
      name: recordText(data, "name", record.title),
      role: recordText(data, "role", "Unassigned"),
      department: recordText(data, "department", "Unassigned"),
      phone: recordText(data, "phone", "Not recorded"),
      shift: recordText(data, "shift", "Unassigned"),
      joiningDate: recordText(data, "joiningDate", "Not recorded"),
      status: ["ACTIVE", "ON_LEAVE", "INACTIVE"].includes(rawStatus)
        ? rawStatus as StaffMember["status"]
        : "ACTIVE",
    };
  });
  const [search, setSearch] = useState("");
  const [department, setDepartment] = useState("ALL");
  const [status, setStatus] = useState("ALL");

  const filteredStaff = useMemo(() => {
    const normalizedSearch = search.trim().toLowerCase();

    return staffData.filter((member) => {
      const matchesSearch = [
        member.name,
        member.employeeId,
        member.role,
        member.department,
        member.shift,
      ]
        .join(" ")
        .toLowerCase()
        .includes(normalizedSearch);

      const matchesDepartment =
        department === "ALL" || member.department === department;

      const matchesStatus =
        status === "ALL" || member.status === status;

      return matchesSearch && matchesDepartment && matchesStatus;
    });
  }, [staffData, search, department, status]);

  const activeFilters =
    Number(department !== "ALL") + Number(status !== "ALL");

  const resetFilters = () => {
    setSearch("");
    setDepartment("ALL");
    setStatus("ALL");
  };

  return (
    <AppShell>
      <div className="mx-auto max-w-[1600px] space-y-6">
        {/* Hero */}
        <section className="relative isolate overflow-hidden rounded-3xl bg-gradient-to-br from-[#10243B] via-[#153D54] to-[#116B70] px-5 py-7 text-white shadow-lg sm:px-8 sm:py-8">
          <div className="pointer-events-none absolute -right-12 -top-20 -z-10 h-64 w-64 rounded-full border border-white/10" />
          <div className="pointer-events-none absolute right-20 top-8 -z-10 h-36 w-36 rounded-full border border-white/10" />
          <div className="pointer-events-none absolute bottom-0 right-1/3 -z-10 h-24 w-48 rounded-full bg-teal-300/10 blur-3xl" />

          <div className="relative flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-teal-300/25 bg-white/10 px-3 py-1.5 text-xs font-medium text-teal-100">
                <ShieldCheck size={14} />
                HOSPITAL ADMINISTRATION / WORKFORCE
              </div>

              <div className="flex items-start gap-4">
                <div className="hidden h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-white/15 bg-white/10 text-teal-200 sm:flex">
                  <Users size={27} />
                </div>

                <div>
                  <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
                    Staff Management
                  </h1>
                  <p className="mt-2 max-w-xl text-sm leading-6 text-slate-300 sm:text-base">
                    Manage employee records, monitor workforce availability,
                    and organize department staffing across your hospital.
                  </p>
                </div>
              </div>

              <div className="mt-5 flex flex-wrap gap-3 text-xs font-medium text-slate-200">
                <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-2">
                  <CheckCircle2 size={14} className="text-teal-300" />
                  Employee directory
                </span>
                <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-2">
                  <CalendarClock size={14} className="text-teal-300" />
                  Shift visibility
                </span>
              </div>
            </div>

            <Button
              onClick={() => router.push("/staff/new")}
              className="h-11 shrink-0 gap-2 rounded-xl bg-white px-5 font-semibold text-[#10243B] shadow-sm hover:bg-teal-50"
            >
              <Plus size={17} />
              Add Staff Member
              <ArrowRight size={15} />
            </Button>
          </div>
        </section>

        {/* Workforce metrics */}
        <section>
          <div className="mb-4 flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="text-lg font-bold text-slate-900">
                Workforce Overview
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                Hospital staffing at a glance
              </p>
            </div>
            <span className="text-xs text-slate-400">
              Organization-wide figures
            </span>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <StaffStatCard
              title="Total Staff"
              value="248"
              description="Registered employees"
              icon={Users}
            />

            <StaffStatCard
              title="Active Staff"
              value="221"
              description="Currently employed"
              icon={UserCheck}
            />

            <StaffStatCard
              title="On Leave"
              value="12"
              description="Approved leave"
              icon={CalendarClock}
            />

            <StaffStatCard
              title="Shift Coverage"
              value="94%"
              description="Planned shift coverage"
              icon={Clock}
            />
          </div>
        </section>

        {/* Search and filters */}
        <section className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm">
          <div className="flex flex-col gap-3 border-b border-slate-100 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-teal-50 text-[#116B70]">
                <Filter size={19} />
              </div>
              <div>
                <h2 className="font-semibold text-slate-900">
                  Find Staff
                </h2>
                <p className="text-xs text-slate-500">
                  Search employees or narrow results by department and status.
                </p>
              </div>
            </div>

            {(search || activeFilters > 0) && (
              <Button
                variant="ghost"
                size="sm"
                className="w-fit gap-2 text-slate-500 hover:text-slate-900"
                onClick={resetFilters}
              >
                <X size={15} />
                Clear filters
              </Button>
            )}
          </div>

          <div className="grid gap-4 p-5 md:grid-cols-2 xl:grid-cols-[minmax(240px,1.5fr)_minmax(180px,1fr)_minmax(180px,1fr)]">
            <div>
              <label
                htmlFor="staff-search"
                className="mb-2 block text-xs font-semibold uppercase tracking-wide text-slate-500"
              >
                Search directory
              </label>
              <div className="relative">
                <Search
                  size={17}
                  className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                />
                <Input
                  id="staff-search"
                  placeholder="Name, employee ID, role..."
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                  className="h-11 rounded-xl border-slate-200 pl-10 shadow-none focus-visible:ring-[#116B70]"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="staff-department"
                className="mb-2 block text-xs font-semibold uppercase tracking-wide text-slate-500"
              >
                Department
              </label>
              <NativeSelect
                id="staff-department"
                className="h-11 w-full rounded-xl border border-slate-200 bg-white px-3 text-sm text-slate-700 outline-none transition focus:border-[#116B70] focus:ring-2 focus:ring-[#116B70]/10"
                value={department}
                onChange={(event) => setDepartment(event.target.value)}
              >
                <option value="ALL">All departments</option>
                <option value="Nursing">Nursing</option>
                <option value="Laboratory">Laboratory</option>
                <option value="Pharmacy">Pharmacy</option>
                <option value="Front Office">Front Office</option>
                <option value="Patient Care">Patient Care</option>
                <option value="Inventory">Inventory</option>
              </NativeSelect>
            </div>

            <div>
              <label
                htmlFor="staff-status"
                className="mb-2 block text-xs font-semibold uppercase tracking-wide text-slate-500"
              >
                Employment status
              </label>
              <NativeSelect
                id="staff-status"
                className="h-11 w-full rounded-xl border border-slate-200 bg-white px-3 text-sm text-slate-700 outline-none transition focus:border-[#116B70] focus:ring-2 focus:ring-[#116B70]/10"
                value={status}
                onChange={(event) => setStatus(event.target.value)}
              >
                <option value="ALL">All statuses</option>
                <option value="ACTIVE">Active</option>
                <option value="ON_LEAVE">On leave</option>
                <option value="INACTIVE">Inactive</option>
              </NativeSelect>
            </div>
          </div>

          {(search || activeFilters > 0) && (
            <div className="flex flex-wrap items-center gap-2 border-t border-slate-100 bg-slate-50/70 px-5 py-3">
              <span className="mr-1 text-xs text-slate-500">
                Active filters:
              </span>

              {search && (
                <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-medium text-slate-700">
                  Search: {search}
                  <button
                    type="button"
                    aria-label="Clear search"
                    onClick={() => setSearch("")}
                    className="text-slate-400 hover:text-slate-800"
                  >
                    <X size={13} />
                  </button>
                </span>
              )}

              {department !== "ALL" && (
                <span className="rounded-full border border-teal-100 bg-teal-50 px-3 py-1 text-xs font-medium text-teal-800">
                  {department}
                </span>
              )}

              {status !== "ALL" && (
                <span className="rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-medium text-slate-700">
                  {status === "ON_LEAVE"
                    ? "On leave"
                    : status === "ACTIVE"
                      ? "Active"
                      : "Inactive"}
                </span>
              )}
            </div>
          )}
        </section>

        {/* Directory */}
        <section className="space-y-4">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="text-lg font-bold text-slate-900">
                Employee Directory
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                Showing{" "}
                <span className="font-semibold text-slate-800">
                  {filteredStaff.length}
                </span>{" "}
                of {staffData.length} demo records
              </p>
            </div>

            <div className="flex items-center gap-2 text-sm text-slate-500">
              <Users size={16} />
              <span>
                {filteredStaff.length === 1 ? "1 employee" : `${filteredStaff.length} employees`}
              </span>
            </div>
          </div>

          {filteredStaff.length > 0 ? (
            <StaffTable staff={filteredStaff} />
          ) : (
            <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-5 py-14 text-center">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-100 text-slate-400">
                <Users size={25} />
              </div>

              <h3 className="mt-4 font-semibold text-slate-900">
                No staff members found
              </h3>
              <p className="mx-auto mt-2 max-w-sm text-sm leading-6 text-slate-500">
                Try changing your search or filters to find employees in the
                directory.
              </p>

              <Button
                variant="outline"
                className="mt-5 rounded-xl"
                onClick={resetFilters}
              >
                <X size={15} className="mr-2" />
                Clear all filters
              </Button>
            </div>
          )}
        </section>

        <p className="text-center text-xs text-slate-400">
          Workforce figures and employee records are demonstration data.
        </p>
      </div>
    </AppShell>
  );
}