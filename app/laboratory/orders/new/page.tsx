import {
  AlertTriangle,
  ClipboardPlus,
  Clock3,
  FlaskConical,
  ShieldCheck,
} from "lucide-react";

import AppShell from "@/components/layout/app-shell";
import LabOrderForm from "@/components/laboratory/lab-order-form";

const steps = [
  {
    icon: ClipboardPlus,
    title: "Patient details",
    description: "Select the correct patient and verify identifiers.",
  },
  {
    icon: FlaskConical,
    title: "Investigation details",
    description: "Specify the requested tests and clinical context.",
  },
  {
    icon: ShieldCheck,
    title: "Review the order",
    description: "Confirm the request before submitting it.",
  },
];

export default function NewLabOrderPage() {
  return (
    <AppShell>
      <div className="mx-auto max-w-7xl space-y-6">
        {/* Hero */}
        <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#10243B] via-[#173B53] to-[#116B70] p-6 text-white shadow-lg sm:p-8">
          <div className="pointer-events-none absolute -right-12 -top-16 h-64 w-64 rounded-full border border-white/10" />
          <div className="pointer-events-none absolute right-8 top-8 h-36 w-36 rounded-full border border-white/10" />

          <div className="relative z-10 flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
            <div className="max-w-2xl">
              <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-teal-200/20 bg-white/10 px-3 py-1.5 text-xs font-medium text-teal-100">
                <FlaskConical className="h-3.5 w-3.5" />
                Laboratory management
              </div>

              <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
                New Laboratory Order
              </h1>

              <p className="mt-2 max-w-xl text-sm leading-6 text-slate-200 sm:text-base">
                Create a laboratory investigation request, capture the clinical
                context, and prepare the order for laboratory processing.
              </p>
            </div>

            <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border border-white/15 bg-white/10 shadow-inner sm:h-20 sm:w-20">
              <ClipboardPlus className="h-9 w-9 text-teal-200 sm:h-10 sm:w-10" />
            </div>
          </div>

          <div className="relative z-10 mt-7 flex flex-wrap gap-x-5 gap-y-2 border-t border-white/15 pt-5 text-xs text-slate-200 sm:text-sm">
            <span className="inline-flex items-center gap-2">
              <UserCheckIcon />
              Patient identification
            </span>
            <span className="inline-flex items-center gap-2">
              <FlaskConical className="h-4 w-4 text-teal-200" />
              Test selection
            </span>
            <span className="inline-flex items-center gap-2">
              <Clock3 className="h-4 w-4 text-teal-200" />
              Order tracking
            </span>
          </div>
        </section>

        {/* Workflow steps */}
        <section className="grid gap-4 sm:grid-cols-3">
          {steps.map((step, index) => {
            const Icon = step.icon;

            return (
              <div
                key={step.title}
                className="group rounded-2xl border border-slate-200/80 bg-white p-4 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-teal-200 hover:shadow-md sm:p-5"
              >
                <div className="flex items-start gap-3">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-teal-50 text-teal-700 transition-colors group-hover:bg-teal-100">
                    <Icon className="h-5 w-5" />
                  </div>

                  <div>
                    <span className="text-xs font-semibold text-slate-400">
                      STEP 0{index + 1}
                    </span>
                    <h2 className="mt-1 text-sm font-semibold text-slate-900">
                      {step.title}
                    </h2>
                    <p className="mt-1.5 text-sm leading-5 text-slate-500">
                      {step.description}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </section>

        {/* Clinical notice */}
        <section className="flex gap-3 rounded-2xl border border-amber-200 bg-amber-50 p-4 sm:p-5">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-100">
            <AlertTriangle className="h-5 w-5 text-amber-700" />
          </div>

          <div>
            <h2 className="text-sm font-semibold text-amber-950">
              Verify patient and test details
            </h2>
            <p className="mt-1 text-sm leading-5 text-amber-800">
              Confirm patient identifiers, requested investigations, and
              clinical priority. Follow hospital procedures for urgent tests,
              specimen collection, and labeling.
            </p>
          </div>
        </section>

        {/* Existing form */}
        <section className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm">
          <div className="flex items-center gap-3 border-b border-slate-100 px-5 py-5 sm:px-7">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-teal-50 text-teal-700">
              <FlaskConical className="h-5 w-5" />
            </div>

            <div>
              <h2 className="text-lg font-semibold text-slate-900">
                Investigation request
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                Complete the required information to create the order.
              </p>
            </div>
          </div>

          <div className="p-5 sm:p-7">
            <LabOrderForm />
          </div>
        </section>

        <p className="px-1 text-center text-xs leading-5 text-slate-400">
          Hospital OS · Laboratory Services · Follow approved hospital
          procedures for test ordering and specimen handling.
        </p>
      </div>
    </AppShell>
  );
}

function UserCheckIcon() {
  return <ShieldCheck className="h-4 w-4 text-teal-200" />;
}