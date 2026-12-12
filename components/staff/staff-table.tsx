"use client";

import { useRouter } from "next/navigation";
import { Eye } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export type StaffMember = {
  id: string;
  employeeId: string;
  name: string;
  role: string;
  department: string;
  phone: string;
  shift: string;
  joiningDate: string;
  status: "ACTIVE" | "ON_LEAVE" | "INACTIVE";
};

type Props = {
  staff: StaffMember[];
};

export default function StaffTable({ staff }: Props) {
  const router = useRouter();

  return (
    <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[1000px] text-sm">
          <thead className="border-b bg-slate-50">
            <tr className="text-left text-slate-500">
              <th className="px-5 py-4 font-medium">Employee</th>
              <th className="px-5 py-4 font-medium">Role</th>
              <th className="px-5 py-4 font-medium">Department</th>
              <th className="px-5 py-4 font-medium">Phone</th>
              <th className="px-5 py-4 font-medium">Shift</th>
              <th className="px-5 py-4 font-medium">Status</th>
              <th className="px-5 py-4 font-medium">Action</th>
            </tr>
          </thead>

          <tbody className="divide-y">
            {staff.map((member) => (
              <tr key={member.id} className="hover:bg-slate-50">
                <td className="px-5 py-4">
                  <p className="font-medium text-slate-900">
                    {member.name}
                  </p>
                  <p className="text-xs text-slate-500">
                    {member.employeeId}
                  </p>
                </td>

                <td className="px-5 py-4 text-slate-700">
                  {member.role}
                </td>

                <td className="px-5 py-4 text-slate-700">
                  {member.department}
                </td>

                <td className="px-5 py-4 text-slate-600">
                  {member.phone}
                </td>

                <td className="px-5 py-4 text-slate-600">
                  {member.shift}
                </td>

                <td className="px-5 py-4">
                  <Badge
                    variant={
                      member.status === "ACTIVE"
                        ? "secondary"
                        : member.status === "INACTIVE"
                          ? "destructive"
                          : "outline"
                    }
                  >
                    {member.status.replace("_", " ")}
                  </Badge>
                </td>

                <td className="px-5 py-4">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => router.push(`/staff/${member.id}`)}
                  >
                    <Eye size={15} />
                    View
                  </Button>
                </td>
              </tr>
            ))}

            {staff.length === 0 && (
              <tr>
                <td
                  colSpan={7}
                  className="px-5 py-10 text-center text-slate-500"
                >
                  No staff members found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}