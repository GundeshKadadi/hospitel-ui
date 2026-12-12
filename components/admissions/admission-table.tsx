"use client";

import { useRouter } from "next/navigation";
import { ArrowRight } from "lucide-react";

export type Admission = {
  id: string;
  patientId: string;
  patientName: string;
  age: number;
  gender: string;
  department: string;
  doctor: string;
  ward: string;
  bed: string;
  admissionDate: string;
  status: "ADMITTED" | "DISCHARGE_PENDING" | "DISCHARGED";
};

export default function AdmissionTable({
  admissions,
}: {
  admissions: Admission[];
}) {
  const router = useRouter();

  return (
    <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
      <div className="border-b border-slate-200 p-6">
        <h2 className="text-lg font-semibold text-slate-900">
          Current Admissions
        </h2>

        <p className="mt-1 text-sm text-slate-500">
          Patients currently admitted in the hospital
        </p>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[1000px] text-left">
          <thead className="border-b border-slate-200 bg-slate-50">
            <tr>
              <th className="px-6 py-3 text-xs font-semibold uppercase text-slate-500">
                Patient
              </th>

              <th className="px-6 py-3 text-xs font-semibold uppercase text-slate-500">
                Department
              </th>

              <th className="px-6 py-3 text-xs font-semibold uppercase text-slate-500">
                Doctor
              </th>

              <th className="px-6 py-3 text-xs font-semibold uppercase text-slate-500">
                Ward / Bed
              </th>

              <th className="px-6 py-3 text-xs font-semibold uppercase text-slate-500">
                Admission
              </th>

              <th className="px-6 py-3 text-xs font-semibold uppercase text-slate-500">
                Status
              </th>

              <th />
            </tr>
          </thead>

          <tbody>
            {admissions.map((admission) => (
              <tr
                key={admission.id}
                onClick={() =>
                  router.push(`/patients/${admission.patientId}`)
                }
                className="cursor-pointer border-b border-slate-100 hover:bg-slate-50"
              >
                <td className="px-6 py-4">
                  <p className="text-sm font-semibold text-slate-900">
                    {admission.patientName}
                  </p>

                  <p className="mt-1 text-xs text-slate-500">
                    {admission.patientId}
                  </p>
                </td>

                <td className="px-6 py-4 text-sm text-slate-600">
                  {admission.department}
                </td>

                <td className="px-6 py-4 text-sm text-slate-600">
                  {admission.doctor}
                </td>

                <td className="px-6 py-4">
                  <p className="text-sm font-medium text-slate-800">
                    {admission.ward}
                  </p>

                  <p className="mt-1 text-xs text-slate-500">
                    Bed {admission.bed}
                  </p>
                </td>

                <td className="px-6 py-4 text-sm text-slate-600">
                  {admission.admissionDate}
                </td>

                <td className="px-6 py-4">
                  <StatusBadge status={admission.status} />
                </td>

                <td className="px-6 py-4">
                  <ArrowRight size={16} className="text-slate-400" />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function StatusBadge({
  status,
}: {
  status: Admission["status"];
}) {
  const styles = {
    ADMITTED: "bg-emerald-50 text-emerald-700",
    DISCHARGE_PENDING: "bg-amber-50 text-amber-700",
    DISCHARGED: "bg-slate-100 text-slate-600",
  };

  const labels = {
    ADMITTED: "Admitted",
    DISCHARGE_PENDING: "Discharge Pending",
    DISCHARGED: "Discharged",
  };

  return (
    <span
      className={`rounded-full px-3 py-1 text-xs font-semibold ${styles[status]}`}
    >
      {labels[status]}
    </span>
  );
}