"use client";

import { useRouter } from "next/navigation";

export type PharmacyOrder = {
  id: string;
  prescriptionNumber: string;
  patientId: string;
  patientName: string;
  doctor: string;
  department: string;
  medicines: string[];
  orderedAt: string;
  status:
    | "PENDING"
    | "VERIFIED"
    | "READY"
    | "DISPENSED"
    | "CANCELLED";
  priority: "NORMAL" | "URGENT";
};

type PharmacyOrderTableProps = {
  orders: PharmacyOrder[];
};

export default function PharmacyOrderTable({
  orders,
}: PharmacyOrderTableProps) {
  const router = useRouter();

  const getStatusClass = (status: PharmacyOrder["status"]) => {
    switch (status) {
      case "DISPENSED":
        return "bg-emerald-50 text-emerald-700";

      case "READY":
        return "bg-blue-50 text-blue-700";

      case "VERIFIED":
        return "bg-indigo-50 text-indigo-700";

      case "CANCELLED":
        return "bg-red-50 text-red-700";

      default:
        return "bg-amber-50 text-amber-700";
    }
  };

  return (
    <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[1000px] text-sm">
          <thead className="border-b border-slate-200 bg-slate-50">
            <tr>
              <th className="px-5 py-3 text-left font-medium text-slate-500">
                Prescription
              </th>
              <th className="px-5 py-3 text-left font-medium text-slate-500">
                Patient
              </th>
              <th className="px-5 py-3 text-left font-medium text-slate-500">
                Doctor
              </th>
              <th className="px-5 py-3 text-left font-medium text-slate-500">
                Medicines
              </th>
              <th className="px-5 py-3 text-left font-medium text-slate-500">
                Time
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
                  router.push(`/pharmacy/dispensing/${order.id}`)
                }
                className="cursor-pointer border-b border-slate-100 transition hover:bg-slate-50"
              >
                <td className="px-5 py-4">
                  <p className="font-medium text-slate-900">
                    {order.prescriptionNumber}
                  </p>

                  <p className="text-xs text-slate-500">
                    {order.patientId}
                  </p>
                </td>

                <td className="px-5 py-4">
                  <p className="font-medium text-slate-900">
                    {order.patientName}
                  </p>

                  <p className="text-xs text-slate-500">
                    {order.department}
                  </p>
                </td>

                <td className="px-5 py-4 text-slate-700">
                  {order.doctor}
                </td>

                <td className="px-5 py-4">
                  <div className="max-w-[260px] space-y-1">
                    {order.medicines.map((medicine) => (
                      <p
                        key={medicine}
                        className="text-xs text-slate-600"
                      >
                        • {medicine}
                      </p>
                    ))}
                  </div>
                </td>

                <td className="px-5 py-4 text-slate-600">
                  {order.orderedAt}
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
                    {order.status.replace("_", " ")}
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