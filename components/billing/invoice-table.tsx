"use client";

import { useRouter } from "next/navigation";

export type Invoice = {
  id: string;
  invoiceNumber: string;
  patientId: string;
  patientName: string;
  encounterType: "OPD" | "IPD" | "EMERGENCY";
  invoiceDate: string;
  totalAmount: number;
  paidAmount: number;
  balanceAmount: number;
  status:
    | "DRAFT"
    | "ISSUED"
    | "PARTIALLY_PAID"
    | "PAID"
    | "OVERDUE"
    | "CANCELLED";
};

type InvoiceTableProps = {
  invoices: Invoice[];
};

export default function InvoiceTable({
  invoices,
}: InvoiceTableProps) {
  const router = useRouter();

  const statusStyles: Record<Invoice["status"], string> = {
    DRAFT: "bg-slate-100 text-slate-700",
    ISSUED: "bg-blue-50 text-blue-700",
    PARTIALLY_PAID: "bg-amber-50 text-amber-700",
    PAID: "bg-emerald-50 text-emerald-700",
    OVERDUE: "bg-red-50 text-red-700",
    CANCELLED: "bg-slate-100 text-slate-500",
  };

  return (
    <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[1100px]">
          <thead className="border-b border-slate-200 bg-slate-50">
            <tr>
              <th className="px-5 py-3 text-left text-xs font-semibold text-slate-500">
                Invoice
              </th>

              <th className="px-5 py-3 text-left text-xs font-semibold text-slate-500">
                Patient
              </th>

              <th className="px-5 py-3 text-left text-xs font-semibold text-slate-500">
                Type
              </th>

              <th className="px-5 py-3 text-left text-xs font-semibold text-slate-500">
                Date
              </th>

              <th className="px-5 py-3 text-right text-xs font-semibold text-slate-500">
                Total
              </th>

              <th className="px-5 py-3 text-right text-xs font-semibold text-slate-500">
                Paid
              </th>

              <th className="px-5 py-3 text-right text-xs font-semibold text-slate-500">
                Balance
              </th>

              <th className="px-5 py-3 text-left text-xs font-semibold text-slate-500">
                Status
              </th>
            </tr>
          </thead>

          <tbody className="divide-y divide-slate-100">
            {invoices.map((invoice) => (
              <tr
                key={invoice.id}
                onClick={() =>
                  router.push(
                    `/billing/invoices/${invoice.id}`,
                  )
                }
                className="cursor-pointer hover:bg-slate-50"
              >
                <td className="px-5 py-4">
                  <p className="text-sm font-semibold text-slate-900">
                    {invoice.invoiceNumber}
                  </p>
                </td>

                <td className="px-5 py-4">
                  <p className="text-sm font-medium text-slate-900">
                    {invoice.patientName}
                  </p>

                  <p className="mt-1 text-xs text-slate-500">
                    {invoice.patientId}
                  </p>
                </td>

                <td className="px-5 py-4 text-sm text-slate-700">
                  {invoice.encounterType}
                </td>

                <td className="px-5 py-4 text-sm text-slate-700">
                  {invoice.invoiceDate}
                </td>

                <td className="px-5 py-4 text-right text-sm font-medium text-slate-900">
                  ₹{invoice.totalAmount.toLocaleString("en-IN")}
                </td>

                <td className="px-5 py-4 text-right text-sm text-emerald-700">
                  ₹{invoice.paidAmount.toLocaleString("en-IN")}
                </td>

                <td className="px-5 py-4 text-right text-sm font-semibold text-slate-900">
                  ₹{invoice.balanceAmount.toLocaleString("en-IN")}
                </td>

                <td className="px-5 py-4">
                  <span
                    className={`rounded-full px-2.5 py-1 text-xs font-medium ${statusStyles[invoice.status]}`}
                  >
                    {invoice.status.replace("_", " ")}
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