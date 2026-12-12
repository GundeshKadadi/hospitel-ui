"use client";

import { useRouter } from "next/navigation";
import { Eye } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export type DischargeStatus =
  | "PENDING"
  | "IN_PROGRESS"
  | "BLOCKED"
  | "READY"
  | "COMPLETED";

export type DischargeBlocker =
  | "MEDICAL"
  | "PHARMACY"
  | "BILLING"
  | "INSURANCE"
  | "NURSING"
  | "NONE";

export type Discharge = {
  id: string;
  dischargeNumber: string;
  patientId: string;
  patientName: string;
  ward: string;
  bed: string;
  doctor: string;
  admissionDate: string;
  requestedAt: string;
  status: DischargeStatus;
  blocker: DischargeBlocker;
  waitingTime: string;
  owner: string;
  estimatedBedRelease: string;
};

type Props = {
  discharges: Discharge[];
};

function getStatusVariant(status: DischargeStatus) {
  switch (status) {
    case "READY":
      return "default";
    case "COMPLETED":
      return "secondary";
    case "BLOCKED":
      return "destructive";
    default:
      return "outline";
  }
}

function getBlockerLabel(blocker: DischargeBlocker) {
  if (blocker === "NONE") return "No blocker";

  return blocker.charAt(0) + blocker.slice(1).toLowerCase();
}

export default function DischargeTable({ discharges }: Props) {
  const router = useRouter();

  return (
    <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[1100px] text-sm">
          <thead className="border-b bg-slate-50">
            <tr className="text-left text-slate-500">
              <th className="px-5 py-4 font-medium">Patient</th>
              <th className="px-5 py-4 font-medium">Ward / Bed</th>
              <th className="px-5 py-4 font-medium">Doctor</th>
              <th className="px-5 py-4 font-medium">Status</th>
              <th className="px-5 py-4 font-medium">Blocker</th>
              <th className="px-5 py-4 font-medium">Waiting</th>
              <th className="px-5 py-4 font-medium">Owner</th>
              <th className="px-5 py-4 font-medium">Action</th>
            </tr>
          </thead>

          <tbody className="divide-y">
            {discharges.map((discharge) => (
              <tr
                key={discharge.id}
                className="hover:bg-slate-50"
              >
                <td className="px-5 py-4">
                  <p className="font-medium text-slate-900">
                    {discharge.patientName}
                  </p>

                  <p className="text-xs text-slate-500">
                    {discharge.patientId}
                  </p>
                </td>

                <td className="px-5 py-4">
                  <p className="text-slate-900">
                    {discharge.ward}
                  </p>

                  <p className="text-xs text-slate-500">
                    Bed {discharge.bed}
                  </p>
                </td>

                <td className="px-5 py-4 text-slate-700">
                  {discharge.doctor}
                </td>

                <td className="px-5 py-4">
                  <Badge variant={getStatusVariant(discharge.status)}>
                    {discharge.status.replace("_", " ")}
                  </Badge>
                </td>

                <td className="px-5 py-4">
                  <span
                    className={
                      discharge.blocker === "NONE"
                        ? "text-emerald-600"
                        : "font-medium text-red-600"
                    }
                  >
                    {getBlockerLabel(discharge.blocker)}
                  </span>
                </td>

                <td className="px-5 py-4 font-medium text-slate-700">
                  {discharge.waitingTime}
                </td>

                <td className="px-5 py-4 text-slate-600">
                  {discharge.owner}
                </td>

                <td className="px-5 py-4">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() =>
                      router.push(`/discharge/${discharge.id}`)
                    }
                  >
                    <Eye size={15} />
                    View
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