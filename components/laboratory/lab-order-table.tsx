"use client";

import { useRouter } from "next/navigation";
import { ArrowRight } from "lucide-react";

export type LabOrder = {
  id: string;
  orderNumber: string;
  patientId: string;
  patientName: string;
  doctor: string;
  department: string;
  tests: string[];
  orderedAt: string;
  status:
    | "ORDERED"
    | "SAMPLE_COLLECTED"
    | "PROCESSING"
    | "RESULT_READY"
    | "COMPLETED";
  priority: "NORMAL" | "URGENT";
};

export default function LabOrderTable({
  orders,
}: {
  orders: LabOrder[];
}) {
  const router = useRouter();

  return (
    <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
      <div className="border-b border-slate-200 p-6">
        <h2 className="text-lg font-semibold text-slate-900">
          Laboratory Orders
        </h2>

        <p className="mt-1 text-sm text-slate-500">
          Track investigations from order to result
        </p>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[1050px] text-left">
          <thead className="border-b border-slate-200 bg-slate-50">
            <tr>
              <th className="px-6 py-3 text-xs font-semibold uppercase text-slate-500">
                Order
              </th>

              <th className="px-6 py-3 text-xs font-semibold uppercase text-slate-500">
                Patient
              </th>

              <th className="px-6 py-3 text-xs font-semibold uppercase text-slate-500">
                Tests
              </th>

              <th className="px-6 py-3 text-xs font-semibold uppercase text-slate-500">
                Doctor
              </th>

              <th className="px-6 py-3 text-xs font-semibold uppercase text-slate-500">
                Ordered
              </th>

              <th className="px-6 py-3 text-xs font-semibold uppercase text-slate-500">
                Priority
              </th>

              <th className="px-6 py-3 text-xs font-semibold uppercase text-slate-500">
                Status
              </th>

              <th />
            </tr>
          </thead>

          <tbody>
            {orders.map((order) => (
              <tr
                key={order.id}
                onClick={() =>
                  router.push(`/laboratory/orders/${order.id}`)
                }
                className="cursor-pointer border-b border-slate-100 hover:bg-slate-50"
              >
                <td className="px-6 py-4">
                  <p className="text-sm font-semibold text-slate-900">
                    {order.orderNumber}
                  </p>

                  <p className="mt-1 text-xs text-slate-500">
                    {order.department}
                  </p>
                </td>

                <td className="px-6 py-4">
                  <p className="text-sm font-semibold text-slate-900">
                    {order.patientName}
                  </p>

                  <p className="mt-1 text-xs text-slate-500">
                    {order.patientId}
                  </p>
                </td>

                <td className="px-6 py-4">
                  <div className="max-w-xs space-y-1">
                    {order.tests.map((test) => (
                      <p
                        key={test}
                        className="text-sm text-slate-600"
                      >
                        {test}
                      </p>
                    ))}
                  </div>
                </td>

                <td className="px-6 py-4 text-sm text-slate-600">
                  {order.doctor}
                </td>

                <td className="px-6 py-4 text-sm text-slate-600">
                  {order.orderedAt}
                </td>

                <td className="px-6 py-4">
                  <PriorityBadge priority={order.priority} />
                </td>

                <td className="px-6 py-4">
                  <StatusBadge status={order.status} />
                </td>

                <td className="px-6 py-4">
                  <ArrowRight
                    size={16}
                    className="text-slate-400"
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function PriorityBadge({
  priority,
}: {
  priority: LabOrder["priority"];
}) {
  return (
    <span
      className={`rounded-full px-3 py-1 text-xs font-semibold ${
        priority === "URGENT"
          ? "bg-red-50 text-red-700"
          : "bg-slate-100 text-slate-600"
      }`}
    >
      {priority === "URGENT" ? "Urgent" : "Normal"}
    </span>
  );
}

function StatusBadge({
  status,
}: {
  status: LabOrder["status"];
}) {
  const styles = {
    ORDERED: "bg-amber-50 text-amber-700",
    SAMPLE_COLLECTED: "bg-blue-50 text-blue-700",
    PROCESSING: "bg-violet-50 text-violet-700",
    RESULT_READY: "bg-emerald-50 text-emerald-700",
    COMPLETED: "bg-slate-100 text-slate-600",
  };

  const labels = {
    ORDERED: "Ordered",
    SAMPLE_COLLECTED: "Sample Collected",
    PROCESSING: "Processing",
    RESULT_READY: "Result Ready",
    COMPLETED: "Completed",
  };

  return (
    <span
      className={`rounded-full px-3 py-1 text-xs font-semibold ${styles[status]}`}
    >
      {labels[status]}
    </span>
  );
}