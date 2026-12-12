"use client";

import { useRouter } from "next/navigation";

export type Surgery = {
  id: string;
  surgeryNumber: string;
  patientId: string;
  patientName: string;
  surgeon: string;
  department: string;
  procedure: string;
  otRoom: string;
  scheduledDate: string;
  scheduledTime: string;
  duration: string;
  status:
    | "SCHEDULED"
    | "PREPARATION"
    | "IN_PROGRESS"
    | "RECOVERY"
    | "COMPLETED"
    | "CANCELLED";
  priority: "NORMAL" | "URGENT";
};

type SurgeryTableProps = {
  surgeries: Surgery[];
};

export default function SurgeryTable({
  surgeries,
}: SurgeryTableProps) {
  const router = useRouter();

  const statusStyles: Record<Surgery["status"], string> = {
    SCHEDULED: "bg-blue-50 text-blue-700",
    PREPARATION: "bg-amber-50 text-amber-700",
    IN_PROGRESS: "bg-purple-50 text-purple-700",
    RECOVERY: "bg-cyan-50 text-cyan-700",
    COMPLETED: "bg-emerald-50 text-emerald-700",
    CANCELLED: "bg-red-50 text-red-700",
  };

  return (
    <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[1100px]">
          <thead className="border-b border-slate-200 bg-slate-50">
            <tr>
              <th className="px-5 py-3 text-left text-xs font-semibold text-slate-500">
                Surgery
              </th>
              <th className="px-5 py-3 text-left text-xs font-semibold text-slate-500">
                Patient
              </th>
              <th className="px-5 py-3 text-left text-xs font-semibold text-slate-500">
                Procedure
              </th>
              <th className="px-5 py-3 text-left text-xs font-semibold text-slate-500">
                Surgeon
              </th>
              <th className="px-5 py-3 text-left text-xs font-semibold text-slate-500">
                OT Room
              </th>
              <th className="px-5 py-3 text-left text-xs font-semibold text-slate-500">
                Schedule
              </th>
              <th className="px-5 py-3 text-left text-xs font-semibold text-slate-500">
                Status
              </th>
            </tr>
          </thead>

          <tbody className="divide-y divide-slate-100">
            {surgeries.map((surgery) => (
              <tr
                key={surgery.id}
                onClick={() =>
                  router.push(`/ot/surgeries/${surgery.id}`)
                }
                className="cursor-pointer hover:bg-slate-50"
              >
                <td className="px-5 py-4">
                  <p className="text-sm font-semibold text-slate-900">
                    {surgery.surgeryNumber}
                  </p>

                  <p className="mt-1 text-xs text-slate-500">
                    {surgery.department}
                  </p>
                </td>

                <td className="px-5 py-4">
                  <p className="text-sm font-medium text-slate-900">
                    {surgery.patientName}
                  </p>

                  <p className="mt-1 text-xs text-slate-500">
                    {surgery.patientId}
                  </p>
                </td>

                <td className="px-5 py-4 text-sm text-slate-700">
                  {surgery.procedure}
                </td>

                <td className="px-5 py-4 text-sm text-slate-700">
                  {surgery.surgeon}
                </td>

                <td className="px-5 py-4 text-sm text-slate-700">
                  {surgery.otRoom}
                </td>

                <td className="px-5 py-4">
                  <p className="text-sm text-slate-700">
                    {surgery.scheduledDate}
                  </p>

                  <p className="mt-1 text-xs text-slate-500">
                    {surgery.scheduledTime} · {surgery.duration}
                  </p>
                </td>

                <td className="px-5 py-4">
                  <span
                    className={`rounded-full px-2.5 py-1 text-xs font-medium ${statusStyles[surgery.status]}`}
                  >
                    {surgery.status.replace("_", " ")}
                  </span>

                  {surgery.priority === "URGENT" && (
                    <span className="ml-2 rounded-full bg-red-50 px-2 py-1 text-xs font-medium text-red-700">
                      URGENT
                    </span>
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