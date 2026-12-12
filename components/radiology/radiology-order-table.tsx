"use client";

import { useRouter } from "next/navigation";

export type RadiologyOrder = {
  id: string;
  orderNumber: string;
  patientId: string;
  patientName: string;
  doctor: string;
  department: string;
  study: string;
  modality: string;
  orderedAt: string;
  status:
    | "ORDERED"
    | "SCHEDULED"
    | "IN_PROGRESS"
    | "REPORT_PENDING"
    | "COMPLETED";
  priority: "NORMAL" | "URGENT";
};

type RadiologyOrderTableProps = {
  orders: RadiologyOrder[];
};

export default function RadiologyOrderTable({
  orders,
}: RadiologyOrderTableProps) {
  const router = useRouter();

  const getStatusClass = (
    status: RadiologyOrder["status"],
  ) => {
    switch (status) {
      case "COMPLETED":
        return "bg-emerald-50 text-emerald-700";

      case "IN_PROGRESS":
        return "bg-blue-50 text-blue-700";

      case "SCHEDULED":
        return "bg-indigo-50 text-indigo-700";

      case "REPORT_PENDING":
        return "bg-amber-50 text-amber-700";

      default:
        return "bg-slate-100 text-slate-600";
    }
  };

  return (
    <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[1000px] text-sm">
          <thead className="border-b border-slate-200 bg-slate-50">
            <tr>
              <th className="px-5 py-3 text-left font-medium text-slate-500">
                Order
              </th>

              <th className="px-5 py-3 text-left font-medium text-slate-500">
                Patient
              </th>

              <th className="px-5 py-3 text-left font-medium text-slate-500">
                Study
              </th>

              <th className="px-5 py-3 text-left font-medium text-slate-500">
                Doctor
              </th>

              <th className="px-5 py-3 text-left font-medium text-slate-500">
                Modality
              </th>

              <th className="px-5 py-3 text-left font-medium text-slate-500">
                Priority
              </th>

              <th className="px-5 py-3 text-left font-medium text-slate-500">
                Status
              </th>
            </tr>
          </thead>

          <tbody>
            {orders.map((order) => (
              <tr
                key={order.id}
                onClick={() =>
                  router.push(`/radiology/orders/${order.id}`)
                }
                className="cursor-pointer border-b border-slate-100 hover:bg-slate-50"
              >
                <td className="px-5 py-4">
                  <p className="font-medium text-slate-900">
                    {order.orderNumber}
                  </p>

                  <p className="text-xs text-slate-500">
                    {order.orderedAt}
                  </p>
                </td>

                <td className="px-5 py-4">
                  <p className="font-medium text-slate-900">
                    {order.patientName}
                  </p>

                  <p className="text-xs text-slate-500">
                    {order.patientId}
                  </p>
                </td>

                <td className="px-5 py-4">
                  <p className="font-medium text-slate-700">
                    {order.study}
                  </p>

                  <p className="text-xs text-slate-500">
                    {order.department}
                  </p>
                </td>

                <td className="px-5 py-4 text-slate-600">
                  {order.doctor}
                </td>

                <td className="px-5 py-4 text-slate-600">
                  {order.modality}
                </td>

                <td className="px-5 py-4">
                  <span
                    className={`rounded-full px-2.5 py-1 text-xs font-medium ${
                      order.priority === "URGENT"
                        ? "bg-red-50 text-red-700"
                        : "bg-slate-100 text-slate-600"
                    }`}
                  >
                    {order.priority}
                  </span>
                </td>

                <td className="px-5 py-4">
                  <span
                    className={`rounded-full px-2.5 py-1 text-xs font-medium ${getStatusClass(
                      order.status,
                    )}`}
                  >
                    {order.status.replaceAll("_", " ")}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}