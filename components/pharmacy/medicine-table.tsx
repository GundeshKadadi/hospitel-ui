"use client";

export type Medicine = {
  id: string;
  name: string;
  genericName: string;
  category: string;
  strength: string;
  unit: string;
  stock: number;
  reorderLevel: number;
  status: "IN_STOCK" | "LOW_STOCK" | "OUT_OF_STOCK";
};

type MedicineTableProps = {
  medicines: Medicine[];
};

export default function MedicineTable({
  medicines,
}: MedicineTableProps) {
  return (
    <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[900px] text-sm">
          <thead className="border-b border-slate-200 bg-slate-50">
            <tr>
              <th className="px-5 py-3 text-left font-medium text-slate-500">
                Medicine
              </th>
              <th className="px-5 py-3 text-left font-medium text-slate-500">
                Category
              </th>
              <th className="px-5 py-3 text-left font-medium text-slate-500">
                Strength
              </th>
              <th className="px-5 py-3 text-left font-medium text-slate-500">
                Stock
              </th>
              <th className="px-5 py-3 text-left font-medium text-slate-500">
                Reorder Level
              </th>
              <th className="px-5 py-3 text-left font-medium text-slate-500">
                Status
              </th>
            </tr>
          </thead>

          <tbody>
            {medicines.map((medicine) => (
              <tr
                key={medicine.id}
                className="border-b border-slate-100"
              >
                <td className="px-5 py-4">
                  <p className="font-medium text-slate-900">
                    {medicine.name}
                  </p>

                  <p className="text-xs text-slate-500">
                    {medicine.genericName}
                  </p>
                </td>

                <td className="px-5 py-4 text-slate-600">
                  {medicine.category}
                </td>

                <td className="px-5 py-4 text-slate-600">
                  {medicine.strength}
                </td>

                <td className="px-5 py-4 font-medium text-slate-900">
                  {medicine.stock} {medicine.unit}
                </td>

                <td className="px-5 py-4 text-slate-600">
                  {medicine.reorderLevel}
                </td>

                <td className="px-5 py-4">
                  <span
                    className={`rounded-full px-2.5 py-1 text-xs font-medium ${
                      medicine.status === "IN_STOCK"
                        ? "bg-emerald-50 text-emerald-700"
                        : medicine.status === "LOW_STOCK"
                          ? "bg-amber-50 text-amber-700"
                          : "bg-red-50 text-red-700"
                    }`}
                  >
                    {medicine.status.replaceAll("_", " ")}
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