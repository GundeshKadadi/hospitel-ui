"use client";

import { Suspense } from "react";
import { useParams, useRouter } from "next/navigation";
import {
    ArrowLeft,
    ArrowRight,
    Check,
    KeyRound,
    LockKeyhole,
    ShieldCheck,
    Users,
    UserRound,
    FileText,
    CreditCard,
    Building2,
    Activity,
    ClipboardCheck,
    Settings2,
} from "lucide-react";

import AppShell from "@/components/layout/app-shell";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
    Card,
    CardContent,
} from "@/components/ui/card";

const roleDetails: Record<
    string,
    {
        name: string;
        description: string;
        status: "ACTIVE" | "INACTIVE";
        users: number;
        permissions: string[];
    }

    > = {
 "ROLE-001": {
    name: "Hospital Administrator",
    description: "Manages hospital configuration and operations.",
    status: "ACTIVE",
    users: 3,
    permissions: [
        "patients.view",
        "patients.create",
        "patients.edit",
        "billing.manage",
        "staff.manage",
        "departments.manage",
        "roles.manage",
        "reports.view",
        "audit_logs.view",
    ],
 },
 "ROLE-002": {
    name: "Doctor",
    description: "Accesses consultations and clinical records.",
    status: "ACTIVE",
    users: 24,
    permissions: [
        "patients.view",
        "opd.view",
        "admissions.view",
        "laboratory.manage",
        "radiology.manage",
    ],
 },
    };

const permissionGroups = [
    {
        title: "Patient records",
        prefix: "patients.",
        icon: UserRound,
        description: "Patient information and records",
    },
    {
        title: "Clinical workflows",
        prefix: "opd.",
        icon: Activity,
        description: "Outpatient and clinical operations",
    },
    {
        title: "Admissions",
        prefix: "admissions.",
        icon: Building2,
        description: "Inpatient admission workflows",
    },
    {
        title: "Laboratory",
        prefix: "laboratory.",
        icon: ClipboardCheck,
        description: "Laboratory orders and results",
    },
    {
        title: "Radiology",
        prefix: "radiology.",
        icon: Activity,
        description: "Radiology orders and reports",
    },
    {
        title: "Billing",
        prefix: "billing.",
        icon: CreditCard,
        description: "Financial operations",
    },
    {
        title: "Staff management",
        prefix: "staff.",
        icon: Users,
        description: "Workforce administration",
    },
    {
        title: "Departments",
        prefix: "departments.",
        icon: Building2,
        description: "Department configuration",
    },
    {
        title: "Role management",
        prefix: "roles.",
        icon: Settings2,
        description: "Roles and access configuration",
    },
    {
        title: "Reports",
        prefix: "reports.",
        icon: FileText,
        description: "Hospital reports and analytics",
    },
    {
        title: "Audit logs",
        prefix: "audit_logs.",
        icon: ShieldCheck,
        description: "Access and activity records",
    },
];

function formatPermission(permission: string) {
    const [resource, action] = permission.split(".");

    return {
        resource: resource.replaceAll("*", " "),
        action: action.replaceAll("*", " "),
    };
}

function RoleDetailsLoading() {
    return ( <AppShell> <div className="animate-pulse space-y-6"> <div className="h-9 w-36 rounded-xl bg-slate-200" /> <div className="h-64 rounded-3xl bg-slate-200" /> <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3"> <div className="h-28 rounded-2xl bg-slate-200" /> <div className="h-28 rounded-2xl bg-slate-200" /> <div className="h-28 rounded-2xl bg-slate-200" /> </div> <div className="h-72 rounded-2xl bg-slate-200" /> </div> </AppShell>
    );
}

export default function RoleDetailsPage() {
    return (
        <Suspense fallback={<RoleDetailsLoading />}> <RoleDetailsContent /> </Suspense>
    );
}

function RoleDetailsContent() {
    const params = useParams<{ id: string }>();
    const router = useRouter();
    const role = roleDetails[params.id];

    const assignedPermissionCount = role?.permissions.length ?? 0;

return ( 
    <AppShell> 
        <div className="space-y-7">
            <Button
                variant="ghost"
                onClick={() => router.push("/roles")}
                className="-ml-3 rounded-xl text-slate-600 hover:bg-slate-100 hover:text-slate-900"
            > 
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to roles 
            </Button>
            {!role ? (
                <Card className="rounded-3xl border-slate-200 shadow-sm">
                    <CardContent className="flex flex-col items-center px-6 py-16 text-center">
                    <div className="rounded-2xl bg-slate-100 p-4">
                        <ShieldCheck className="h-8 w-8 text-slate-500" />
                    </div>

                    <h1 className="mt-5 text-xl font-bold text-slate-900">
                        Role not found
                    </h1>

                    <p className="mt-2 max-w-md text-sm leading-6 text-slate-500">
                        This role is not available in the current demo dataset. Return
                        to the roles directory to view available roles.
                    </p>

                    <Button
                        onClick={() => router.push("/roles")}
                        className="mt-6 rounded-xl bg-[#116B70] hover:bg-[#0D575B]"
                    >
                        View all roles
                        <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                    </CardContent>
                </Card>
            ) : (
                <>
                    {/* Role hero */}
                    <section className="relative isolate overflow-hidden rounded-3xl bg-gradient-to-br from-[#10243B] via-[#173A52] to-[#116B70] p-6 text-white shadow-lg sm:p-8">
                    <div className="pointer-events-none absolute -right-12 -top-16 -z-10 h-64 w-64 rounded-full border border-white/10" />
                    <div className="pointer-events-none absolute right-16 top-4 -z-10 h-40 w-40 rounded-full border border-white/10" />
                    <div className="pointer-events-none absolute -bottom-20 left-1/3 -z-10 h-48 w-48 rounded-full bg-teal-300/10 blur-3xl" />

                    <div className="relative">
                        <div className="mb-5 flex flex-wrap items-center gap-2">
                        <span className="inline-flex items-center gap-2 rounded-full border border-teal-300/25 bg-white/10 px-3 py-1.5 text-xs font-medium text-teal-100">
                            <ShieldCheck size={14} />
                            ACCESS CONTROL / ROLE DETAILS
                        </span>

                        <Badge
                            variant="outline"
                            className={
                            role.status === "ACTIVE"
                                ? "border-emerald-300/30 bg-emerald-400/15 text-emerald-100"
                                : "border-white/20 bg-white/10 text-slate-200"
                            }
                        >
                            <span
                            className={`mr-1.5 h-1.5 w-1.5 rounded-full ${
                                role.status === "ACTIVE"
                                ? "bg-emerald-300"
                                : "bg-slate-300"
                            }`}
                            />
                            {role.status}
                        </Badge>
                        </div>

                        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
                        <div className="flex items-start gap-4">
                            <div className="hidden h-16 w-16 shrink-0 items-center justify-center rounded-2xl border border-white/15 bg-white/10 text-teal-100 sm:flex">
                            <ShieldCheck size={32} />
                            </div>

                            <div className="max-w-2xl">
                            <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
                                {role.name}
                            </h1>

                            <p className="mt-3 text-sm leading-6 text-slate-200 sm:text-base">
                                {role.description}
                            </p>

                            <div className="mt-4 flex flex-wrap gap-2 text-xs text-slate-200">
                                <span className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-white/10 px-3 py-2">
                                <KeyRound size={14} className="text-teal-200" />
                                Role ID: {params.id}
                                </span>

                                <span className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-white/10 px-3 py-2">
                                <LockKeyhole
                                    size={14}
                                    className="text-teal-200"
                                />
                                Role-based access
                                </span>
                            </div>
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-3 sm:min-w-64">
                            <div className="rounded-2xl border border-white/10 bg-white/10 p-4">
                            <p className="text-xs text-slate-200">Assigned users</p>
                            <p className="mt-1 text-3xl font-bold">{role.users}</p>
                            <p className="mt-1 text-xs text-teal-100">
                                Users with this role
                            </p>
                            </div>

                            <div className="rounded-2xl border border-white/10 bg-white/10 p-4">
                            <p className="text-xs text-slate-200">Permissions</p>
                            <p className="mt-1 text-3xl font-bold">
                                {assignedPermissionCount}
                            </p>
                            <p className="mt-1 text-xs text-teal-100">
                                Configured entries
                            </p>
                            </div>
                        </div>
                        </div>
                    </div>
                    </section>

                    {/* Summary cards */}
                    <section>
                    <div className="mb-4">
                        <h2 className="text-lg font-semibold tracking-tight text-slate-900">
                        Role overview
                        </h2>
                        <p className="mt-1 text-sm text-slate-500">
                        Summary of this role&apos;s assignments and access settings.
                        </p>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                        <Card className="rounded-2xl border-slate-200/80 shadow-sm">
                        <CardContent className="flex items-center gap-4 p-5">
                            <div className="rounded-xl bg-teal-50 p-3 text-[#116B70]">
                            <Users className="h-5 w-5" />
                            </div>
                            <div>
                            <p className="text-sm text-slate-500">Assigned users</p>
                            <p className="mt-1 text-2xl font-bold text-slate-900">
                                {role.users}
                            </p>
                            </div>
                        </CardContent>
                        </Card>

                        <Card className="rounded-2xl border-slate-200/80 shadow-sm">
                        <CardContent className="flex items-center gap-4 p-5">
                            <div className="rounded-xl bg-blue-50 p-3 text-blue-700">
                            <KeyRound className="h-5 w-5" />
                            </div>
                            <div>
                            <p className="text-sm text-slate-500">
                                Granted permissions
                            </p>
                            <p className="mt-1 text-2xl font-bold text-slate-900">
                                {assignedPermissionCount}
                            </p>
                            </div>
                        </CardContent>
                        </Card>

                        <Card className="rounded-2xl border-slate-200/80 shadow-sm sm:col-span-2 xl:col-span-1">
                        <CardContent className="flex items-center gap-4 p-5">
                            <div className="rounded-xl bg-emerald-50 p-3 text-emerald-700">
                            <Check className="h-5 w-5" />
                            </div>
                            <div>
                            <p className="text-sm text-slate-500">Role status</p>
                            <p className="mt-1 text-2xl font-bold text-slate-900">
                                {role.status === "ACTIVE" ? "Active" : "Inactive"}
                            </p>
                            </div>
                        </CardContent>
                        </Card>
                    </div>
                    </section>

                    {/* Permissions */}
                    <section className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm">
                    <div className="flex flex-col justify-between gap-3 border-b border-slate-100 px-5 py-5 sm:flex-row sm:items-center sm:px-6">
                        <div>
                        <h2 className="text-lg font-semibold text-slate-900">
                            Granted permissions
                        </h2>
                        <p className="mt-1 text-sm text-slate-500">
                            Access capabilities configured for this role.
                        </p>
                        </div>

                        <span className="inline-flex w-fit items-center gap-2 rounded-xl bg-teal-50 px-3 py-2 text-sm font-medium text-[#116B70]">
                        <KeyRound size={15} />
                        {assignedPermissionCount} permissions
                        </span>
                    </div>

                    <div className="grid gap-4 p-5 sm:grid-cols-2 xl:grid-cols-3 sm:p-6">
                        {permissionGroups.map((group) => {
                        const Icon = group.icon;

                        const permissions = role.permissions.filter((permission) =>
                            permission.startsWith(group.prefix),
                        );

                        if (permissions.length === 0) return null;

                        return (
                            <div
                            key={group.title}
                            className="rounded-2xl border border-slate-200/80 p-4 transition-colors hover:border-teal-200"
                            >
                            <div className="flex items-start gap-3">
                                <div className="rounded-xl bg-teal-50 p-2.5 text-[#116B70]">
                                <Icon className="h-5 w-5" />
                                </div>

                                <div className="min-w-0">
                                <h3 className="font-semibold text-slate-900">
                                    {group.title}
                                </h3>
                                <p className="mt-1 text-xs leading-5 text-slate-500">
                                    {group.description}
                                </p>
                                </div>
                            </div>

                            <div className="mt-4 space-y-2">
                                {permissions.map((permission) => {
                                const formatted = formatPermission(permission);

                                return (
                                    <div
                                    key={permission}
                                    className="flex items-start gap-2 rounded-lg bg-slate-50 px-3 py-2.5"
                                    >
                                    <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600" />
                                    <div className="min-w-0">
                                        <p className="text-sm font-medium capitalize text-slate-800">
                                        {formatted.action}
                                        </p>
                                        <p className="mt-0.5 break-all font-mono text-[11px] text-slate-500">
                                        {permission}
                                        </p>
                                    </div>
                                    </div>
                                );
                                })}
                            </div>
                            </div>
                        );
                        })}
                    </div>

                    {role.permissions.length === 0 && (
                        <div className="px-6 py-12 text-center">
                        <KeyRound className="mx-auto h-8 w-8 text-slate-400" />
                        <p className="mt-3 font-medium text-slate-800">
                            No permissions configured
                        </p>
                        <p className="mt-1 text-sm text-slate-500">
                            This role currently has no permissions in the demo dataset.
                        </p>
                        </div>
                    )}
                    </section>

                    {/* Security notice */}
                    <section className="rounded-2xl border border-amber-200/80 bg-amber-50/70 p-4 sm:p-5">
                    <div className="flex items-start gap-3">
                        <div className="rounded-xl bg-amber-100 p-2.5 text-amber-800">
                        <ShieldCheck className="h-5 w-5" />
                        </div>
                        <div>
                        <h3 className="text-sm font-semibold text-amber-950">
                            Security and authorization
                        </h3>
                        <p className="mt-1 text-sm leading-6 text-amber-900/80">
                            These permissions are displayed from static demo data.
                            Enforce authorization on the backend for every protected
                            API request, especially patient records, billing, and
                            clinical operations.
                        </p>
                        </div>
                    </div>
                    </section>
                </>
            )}
        </div>
    </AppShell>
);
}
