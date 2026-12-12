"use client";

import { useRouter } from "next/navigation";
import {
  ArrowRight,
  CheckCircle2,
  Clock3,
} from "lucide-react";
import { Button } from "@/components/ui/button";

export type OPDPatient = {
  id: string;
  token: string;
  patientId: string;
  patientName: string;
  age: number;
  gender: string;
  doctor: string;
  department: string;
  appointmentTime: string;
  status: "WAITING" | "IN_CONSULTATION" | "COMPLETED";
};

type OPDQueueProps = {
  patients: OPDPatient[];
};

export default function OPDQueue({ patients }: OPDQueueProps) {
  const router = useRouter();

  return (
    <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
      <div className="border-b border-slate-200 p-6">
        <h2 className="text-lg font-semibold text-slate-900">
          Today&apos;s OPD Queue
        </h2>

        <p className="mt-1 text-sm text-slate-500">
          Patients scheduled for consultation today
        </p>
      </div>

      <div className="divide-y divide-slate-100">
        {patients.map((patient) => (
          <div
            key={patient.id}
            className="flex flex-col gap-4 p-5 hover:bg-slate-50 lg:flex-row lg:items-center lg:justify-between"
          >
            <div className="flex items-center gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-slate-100">
                <span className="text-sm font-bold text-slate-700">
                  {patient.token}
                </span>
              </div>

              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="font-semibold text-slate-900">
                    {patient.patientName}
                  </h3>

                  <span className="text-xs text-slate-400">
                    {patient.patientId}
                  </span>
                </div>

                <div className="mt-1 flex flex-wrap gap-3 text-xs text-slate-500">
                  <span>
                    {patient.age} years · {patient.gender}
                  </span>

                  <span>{patient.department}</span>

                  <span>{patient.doctor}</span>

                  <span className="flex items-center gap-1">
                    <Clock3 size={13} />
                    {patient.appointmentTime}
                  </span>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <StatusBadge status={patient.status} />

              {patient.status !== "COMPLETED" && (
                <Button
                  onClick={() =>
                    router.push(`/opd/consultation/${patient.id}`)
                  }
                  className="flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium"
                >
                  {patient.status === "WAITING"
                    ? "Start Consultation"
                    : "Continue"}

                  <ArrowRight size={15} />
                </Button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function StatusBadge({
  status,
}: {
  status: OPDPatient["status"];
}) {
  if (status === "WAITING") {
    return (
      <span className="rounded-full bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-700">
        Waiting
      </span>
    );
  }

  if (status === "IN_CONSULTATION") {
    return (
      <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
        In Consultation
      </span>
    );
  }

  return (
    <span className="flex items-center gap-1 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
      <CheckCircle2 size={13} />
      Completed
    </span>
  );
}