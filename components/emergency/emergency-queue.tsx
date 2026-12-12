"use client";

import { useRouter } from "next/navigation";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export type EmergencyPatient = {
  id: string;
  patientId: string;
  name: string;
  age: number;
  gender: string;
  arrivalTime: string;
  triageLevel: "CRITICAL" | "URGENT" | "NON_URGENT";
  chiefComplaint: string;
  doctor: string;
  status:
    | "WAITING"
    | "TRIAGE"
    | "TREATMENT"
    | "OBSERVATION"
    | "ADMITTED"
    | "DISCHARGED";
  waitingTime: string;
};

type EmergencyQueueProps = {
  patients: EmergencyPatient[];
};

function getTriageVariant(
  level: EmergencyPatient["triageLevel"],
) {
  if (level === "CRITICAL") {
    return "destructive";
  }

  if (level === "URGENT") {
    return "secondary";
  }

  return "outline";
}

export default function EmergencyQueue({
  patients,
}: EmergencyQueueProps) {
  const router = useRouter();

  return (
    <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[1100px] text-sm">
          <thead className="border-b bg-slate-50">
            <tr>
              <th className="px-4 py-3 text-left font-medium text-slate-500">
                Patient
              </th>

              <th className="px-4 py-3 text-left font-medium text-slate-500">
                Arrival
              </th>

              <th className="px-4 py-3 text-left font-medium text-slate-500">
                Triage
              </th>

              <th className="px-4 py-3 text-left font-medium text-slate-500">
                Complaint
              </th>

              <th className="px-4 py-3 text-left font-medium text-slate-500">
                Doctor
              </th>

              <th className="px-4 py-3 text-left font-medium text-slate-500">
                Status
              </th>

              <th className="px-4 py-3 text-left font-medium text-slate-500">
                Waiting
              </th>

              <th className="px-4 py-3" />
            </tr>
          </thead>

          <tbody>
            {patients.map((patient) => (
              <tr
                key={patient.id}
                className="border-b last:border-b-0 hover:bg-slate-50"
              >
                <td className="px-4 py-4">
                  <p className="font-medium text-slate-900">
                    {patient.name}
                  </p>

                  <p className="text-xs text-slate-500">
                    {patient.patientId} · {patient.age}y ·{" "}
                    {patient.gender}
                  </p>
                </td>

                <td className="px-4 py-4 text-slate-700">
                  {patient.arrivalTime}
                </td>

                <td className="px-4 py-4">
                  <Badge
                    variant={getTriageVariant(
                      patient.triageLevel,
                    )}
                  >
                    {patient.triageLevel.replace("_", " ")}
                  </Badge>
                </td>

                <td className="max-w-[220px] px-4 py-4 text-slate-700">
                  {patient.chiefComplaint}
                </td>

                <td className="px-4 py-4 text-slate-700">
                  {patient.doctor}
                </td>

                <td className="px-4 py-4">
                  <Badge variant="outline">
                    {patient.status.replace("_", " ")}
                  </Badge>
                </td>

                <td className="px-4 py-4 font-medium text-slate-700">
                  {patient.waitingTime}
                </td>

                <td className="px-4 py-4">
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() =>
                      router.push(
                        `/emergency/patients/${patient.id}`,
                      )
                    }
                  >
                    Open
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}