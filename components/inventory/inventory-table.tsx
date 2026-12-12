"use client";

import { Eye } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export type InventoryItem = {
  id: string;
  itemCode: string;
  name: string;
  category: string;
  unit: string;
  currentStock: number;
  reorderLevel: number;
  supplier: string;
  location: string;
  status: "IN_STOCK" | "LOW_STOCK" | "OUT_OF_STOCK";
};

type Props = {
  items: InventoryItem[];
};

export default function InventoryTable({ items }: Props) {
  function getStatusVariant(
    status: InventoryItem["status"],
  ) {
    if (status === "OUT_OF_STOCK") {
      return "destructive";
    }

    if (status === "LOW_STOCK") {
      return "outline";
    }

    return "secondary";
  }

  return (
    <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[1000px] text-sm">
          <thead className="border-b bg-slate-50">
            <tr className="text-left text-slate-500">
              <th className="px-5 py-4 font-medium">
                Item
              </th>

              <th className="px-5 py-4 font-medium">
                Category
              </th>

              <th className="px-5 py-4 font-medium">
                Stock
              </th>

              <th className="px-5 py-4 font-medium">
                Reorder Level
              </th>

              <th className="px-5 py-4 font-medium">
                Location
              </th>

              <th className="px-5 py-4 font-medium">
                Supplier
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
            {items.map((item) => (
              <tr
                key={item.id}
                className="hover:bg-slate-50"
              >
                <td className="px-5 py-4">
                  <p className="font-medium text-slate-900">
                    {item.name}
                  </p>

                  <p className="text-xs text-slate-500">
                    {item.itemCode}
                  </p>
                </td>

                <td className="px-5 py-4 text-slate-600">
                  {item.category}
                </td>

                <td className="px-5 py-4">
                  <span className="font-semibold text-slate-900">
                    {item.currentStock}
                  </span>{" "}
                  <span className="text-slate-500">
                    {item.unit}
                  </span>
                </td>

                <td className="px-5 py-4 text-slate-600">
                  {item.reorderLevel} {item.unit}
                </td>

                <td className="px-5 py-4 text-slate-600">
                  {item.location}
                </td>

                <td className="px-5 py-4 text-slate-600">
                  {item.supplier}
                </td>

                <td className="px-5 py-4">
                  <Badge variant={getStatusVariant(item.status)}>
                    {item.status.replaceAll("_", " ")}
                  </Badge>
                </td>

                <td className="px-5 py-4">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() =>
                      alert(`Inventory item: ${item.itemCode}`)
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