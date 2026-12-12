"use client";

import { useRouter } from "next/navigation";
import {
  Activity,
  ArrowRight,
  BedDouble,
  Clock3,
  UserRound,
} from "lucide-react";
import { Button } from "@/components/ui/button";

export type NursingPatient = {
  id: string;
  patientId: string;
  name: string;
  age: number;
  gender: string;
  ward: string;
  bed: string;
  doctor: string;
  diagnosis: string;
  lastVitals: string;
  pendingTasks: number;
  priority: "NORMAL" | "HIGH";
};

export default function NursingPatientList({
  patients,
}: {
  patients: NursingPatient[];
}) {
  const router = useRouter();

  return (
    <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
      <div className="border-b border-slate-200 p-6">
        <h2 className="text-lg font-semibold text-slate-900">
          My Assigned Patients
        </h2>

        <p className="mt-1 text-sm text-slate-500">
          Patients assigned to your current shift
        </p>
      </div>

      <div className="divide-y divide-slate-100">
        {patients.map((patient) => (
          <div
            key={patient.id}
            className="flex flex-col gap-5 p-5 hover:bg-slate-50 lg:flex-row lg:items-center lg:justify-between"
          >
            <div className="flex gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-slate-100">
                <UserRound size={20} className="text-slate-600" />
              </div>

              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="font-semibold text-slate-900">
                    {patient.name}
                  </h3>

                  {patient.priority === "HIGH" && (
                    <span className="rounded-full bg-red-50 px-2.5 py-1 text-xs font-semibold text-red-700">
                      High Priority
                    </span>
                  )}
                </div>

                <p className="mt-1 text-xs text-slate-500">
                  {patient.patientId} · {patient.age} years ·{" "}
                  {patient.gender}
                </p>

                <div className="mt-3 flex flex-wrap gap-4 text-xs text-slate-500">
                  <span className="flex items-center gap-1">
                    <BedDouble size={13} />
                    {patient.ward} · {patient.bed}
                  </span>

                  <span>{patient.doctor}</span>

                  <span className="flex items-center gap-1">
                    <Clock3 size={13} />
                    Vitals {patient.lastVitals}
                  </span>
                </div>

                <p className="mt-2 text-sm text-slate-600">
                  {patient.diagnosis}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2 text-sm">
                <Activity size={16} className="text-slate-400" />

                <span className="font-medium text-slate-700">
                  {patient.pendingTasks}
                </span>

                <span className="text-slate-500">tasks</span>
              </div>

              <Button
                onClick={() =>
                  router.push(`/nursing/patients/${patient.id}`)
                }
                className="flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium"
              >
                Open
                <ArrowRight size={15} />
              </Button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}