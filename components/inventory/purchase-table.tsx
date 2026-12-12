"use client";

import { useRouter } from "next/navigation";
import { Eye } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export type PurchaseOrder = {
  id: string;
  purchaseNumber: string;
  supplier: string;
  orderDate: string;
  expectedDate: string;
  items: number;
  totalAmount: number;
  status:
    | "DRAFT"
    | "ORDERED"
    | "PARTIALLY_RECEIVED"
    | "RECEIVED"
    | "CANCELLED";
};

type Props = {
  purchases: PurchaseOrder[];
};

export default function PurchaseTable({ purchases }: Props) {
  const router = useRouter();

  function getStatusVariant(
    status: PurchaseOrder["status"],
  ) {
    if (status === "CANCELLED") {
      return "destructive";
    }

    if (status === "RECEIVED") {
      return "secondary";
    }

    return "outline";
  }

  return (
    <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[1000px] text-sm">
          <thead className="border-b bg-slate-50">
            <tr className="text-left text-slate-500">
              <th className="px-5 py-4 font-medium">
                Purchase Order
              </th>

              <th className="px-5 py-4 font-medium">
                Supplier
              </th>

              <th className="px-5 py-4 font-medium">
                Order Date
              </th>

              <th className="px-5 py-4 font-medium">
                Expected
              </th>

              <th className="px-5 py-4 font-medium">
                Items
              </th>

              <th className="px-5 py-4 font-medium">
                Amount
              </th>

              <th className="px-5 py-4 font-medium">
                Status
              </th>

              <th className="px-5 py-4 font-medium">
                Action
              </th>
            </tr>
          </thead>

          <tbody className="divide-y">
            {purchases.map((purchase) => (
              <tr
                key={purchase.id}
                className="hover:bg-slate-50"
              >
                <td className="px-5 py-4">
                  <p className="font-medium text-slate-900">
                    {purchase.purchaseNumber}
                  </p>

                  <p className="text-xs text-slate-500">
                    {purchase.id}
                  </p>
                </td>

                <td className="px-5 py-4 text-slate-700">
                  {purchase.supplier}
                </td>

                <td className="px-5 py-4 text-slate-600">
                  {purchase.orderDate}
                </td>

                <td className="px-5 py-4 text-slate-600">
                  {purchase.expectedDate}
                </td>

                <td className="px-5 py-4">
                  {purchase.items}
                </td>

                <td className="px-5 py-4 font-medium">
                  ₹{purchase.totalAmount.toLocaleString("en-IN")}
                </td>

                <td className="px-5 py-4">
                  <Badge
                    variant={getStatusVariant(purchase.status)}
                  >
                    {purchase.status.replaceAll("_", " ")}
                  </Badge>
                </td>

                <td className="px-5 py-4">
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() =>
                      router.push(
                        `/inventory/purchases/${purchase.id}`,
                      )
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