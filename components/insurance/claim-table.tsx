"use client";

import { useRouter } from "next/navigation";
import { Badge } from "@/components/ui/badge";

export type InsuranceClaim = {
  id: string;
  claimNumber: string;
  patientId: string;
  patientName: string;
  insurer: string;
  policyNumber: string;
  admissionDate: string;
  claimAmount: number;
  approvedAmount: number;
  status:
    | "DRAFT"
    | "SUBMITTED"
    | "UNDER_REVIEW"
    | "APPROVED"
    | "PARTIALLY_APPROVED"
    | "REJECTED"
    | "SETTLED";
  pendingSince: string;
  blocker?: string;
};

type ClaimTableProps = {
  claims: InsuranceClaim[];
};

function getStatusVariant(status: InsuranceClaim["status"]) {
  if (status === "APPROVED" || status === "SETTLED") {
    return "default";
  }

  if (status === "REJECTED") {
    return "destructive";
  }

  return "secondary";
}

export default function ClaimTable({ claims }: ClaimTableProps) {
  const router = useRouter();

  return (
    <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[1000px] text-sm">
          <thead className="border-b bg-slate-50">
            <tr>
              <th className="px-4 py-3 text-left font-medium text-slate-500">
                Claim
              </th>
              <th className="px-4 py-3 text-left font-medium text-slate-500">
                Patient
              </th>
              <th className="px-4 py-3 text-left font-medium text-slate-500">
                Insurer
              </th>
              <th className="px-4 py-3 text-left font-medium text-slate-500">
                Claim Amount
              </th>
              <th className="px-4 py-3 text-left font-medium text-slate-500">
                Approved
              </th>
              <th className="px-4 py-3 text-left font-medium text-slate-500">
                Status
              </th>
              <th className="px-4 py-3 text-left font-medium text-slate-500">
                Pending
              </th>
            </tr>
          </thead>

          <tbody>
            {claims.map((claim) => (
              <tr
                key={claim.id}
                onClick={() => router.push(`/insurance/claims/${claim.id}`)}
                className="cursor-pointer border-b last:border-b-0 hover:bg-slate-50"
              >
                <td className="px-4 py-4">
                  <p className="font-medium text-slate-900">
                    {claim.claimNumber}
                  </p>
                  <p className="text-xs text-slate-500">
                    {claim.policyNumber}
                  </p>
                </td>

                <td className="px-4 py-4">
                  <p className="font-medium text-slate-900">
                    {claim.patientName}
                  </p>
                  <p className="text-xs text-slate-500">
                    {claim.patientId}
                  </p>
                </td>

                <td className="px-4 py-4 text-slate-700">
                  {claim.insurer}
                </td>

                <td className="px-4 py-4 font-medium text-slate-900">
                  ₹{claim.claimAmount.toLocaleString("en-IN")}
                </td>

                <td className="px-4 py-4 font-medium text-slate-900">
                  ₹{claim.approvedAmount.toLocaleString("en-IN")}
                </td>

                <td className="px-4 py-4">
                  <Badge variant={getStatusVariant(claim.status)}>
                    {claim.status.replaceAll("_", " ")}
                  </Badge>
                </td>

                <td className="px-4 py-4">
                  <p className="text-slate-700">
                    {claim.pendingSince}
                  </p>

                  {claim.blocker && (
                    <p className="mt-1 text-xs text-red-600">
                      {claim.blocker}
                    </p>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}