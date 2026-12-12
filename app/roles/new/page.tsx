import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  KeyRound,
  LockKeyhole,
  ShieldCheck,
  Users,
} from "lucide-react";

import AppShell from "@/components/layout/app-shell";
import { RoleForm } from "@/components/roles/role-form";
import { Button } from "@/components/ui/button";

const setupSteps = [
  {
    icon: ShieldCheck,
    title: "Define the role",
    description: "Choose a clear name and describe its responsibilities.",
  },
  {
    icon: KeyRound,
    title: "Configure permissions",
    description: "Select the actions this role should be allowed to perform.",
  },
  {
    icon: Users,
    title: "Assign responsibly",
    description: "Grant the role only to staff who need the access.",
  },
];

export default function NewRolePage() {
  return (
    <AppShell>
      <div className="mx-auto space-y-7">
        {/* Hero */}
        <section className="relative isolate overflow-hidden rounded-3xl bg-gradient-to-br from-[#10243B] via-[#173A52] to-[#116B70] px-5 py-7 text-white shadow-lg sm:px-8 sm:py-8">
          <div className="pointer-events-none absolute -right-12 -top-20 -z-10 h-64 w-64 rounded-full border border-white/10" />
          <div className="pointer-events-none absolute right-16 top-4 -z-10 h-40 w-40 rounded-full border border-white/10" />
          <div className="pointer-events-none absolute -bottom-20 left-1/3 -z-10 h-48 w-48 rounded-full bg-teal-300/10 blur-3xl" />

          <div className="relative">
            <Button
              variant="ghost"
              className="mb-5 h-9 rounded-lg px-3 text-slate-200 hover:bg-white/10 hover:text-white"
            >
              <Link href="/roles" className="flex items-center">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back to roles
              </Link>
            </Button>

            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
              <div className="max-w-2xl">
                <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-teal-300/25 bg-white/10 px-3 py-1.5 text-xs font-medium text-teal-100">
                  <ShieldCheck size={14} />
                  HOSPITAL ADMINISTRATION / ACCESS CONTROL
                </div>

                <div className="flex items-start gap-4">
                  <div className="hidden h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-white/15 bg-white/10 text-teal-200 sm:flex">
                    <ShieldCheck size={28} />
                  </div>

                  <div>
                    <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
                      Create Role
                    </h1>
                    <p className="mt-3 max-w-xl text-sm leading-6 text-slate-200 sm:text-base">
                      Define staff responsibilities and configure controlled
                      access to patient records, clinical workflows, and
                      hospital administration tools.
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex shrink-0 items-center gap-3 rounded-2xl border border-white/15 bg-white/10 p-4">
                <div className="rounded-xl bg-white/10 p-3">
                  <LockKeyhole className="h-6 w-6 text-teal-200" />
                </div>
                <div>
                  <p className="text-sm font-semibold">Access configuration</p>
                  <p className="mt-1 text-xs text-slate-300">
                    Role-based permissions
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Setup guide */}
        <section>
          <div className="mb-4">
            <h2 className="text-lg font-semibold tracking-tight text-slate-900">
              Role setup guide
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Follow these principles when creating a new access role.
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            {setupSteps.map((step, index) => {
              const Icon = step.icon;

              return (
                <div
                  key={step.title}
                  className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-teal-200 hover:shadow-md"
                >
                  <div className="flex items-start gap-3">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-teal-50 text-[#116B70]">
                      <Icon className="h-5 w-5" />
                    </div>

                    <div>
                      <div className="mb-1 flex items-center gap-2">
                        <span className="flex h-5 w-5 items-center justify-center rounded-full bg-slate-100 text-[10px] font-bold text-slate-600">
                          {index + 1}
                        </span>
                        <h3 className="text-sm font-semibold text-slate-900">
                          {step.title}
                        </h3>
                      </div>

                      <p className="text-xs leading-5 text-slate-500">
                        {step.description}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Existing form */}
        <section className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm">
          <div className="flex items-center gap-3 border-b border-slate-100 px-5 py-5 sm:px-7">
            <div className="rounded-xl bg-teal-50 p-3 text-[#116B70]">
              <KeyRound className="h-5 w-5" />
            </div>

            <div>
              <h2 className="text-lg font-semibold text-slate-900">
                Role configuration
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                Enter role details and configure the required permissions.
              </p>
            </div>
          </div>

          <div className="p-5 sm:p-7">
            <RoleForm />
          </div>
        </section>

        {/* Security reminder */}
        <section className="rounded-2xl border border-amber-200/80 bg-amber-50/70 p-4 sm:p-5">
          <div className="flex items-start gap-3">
            <div className="rounded-xl bg-amber-100 p-2.5 text-amber-800">
              <ShieldCheck className="h-5 w-5" />
            </div>

            <div>
              <h3 className="text-sm font-semibold text-amber-950">
                Follow the principle of least privilege
              </h3>
              <p className="mt-1 text-sm leading-6 text-amber-900/80">
                Give each role only the permissions required for its duties.
                Backend authorization must enforce these permissions on every
                protected request; frontend menu visibility is not a security
                boundary.
              </p>
            </div>
          </div>
        </section>

        <div className="flex justify-end">
          <Button
            variant="outline"
            className="rounded-xl border-slate-200"
          >
            <Link href="/roles">
              Return to role directory
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </div>
    </AppShell>
  );
}