"use client";

import { useRouter } from "next/navigation";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export type Doctor = {
  id: string;
  doctorId: string;
  name: string;
  specialization: string;
  department: string;
  qualification: string;
  experience: string;
  consultationFee: number;
  status: "AVAILABLE" | "BUSY" | "ON_LEAVE" | "OFF_DUTY";
  todayAppointments: number;
  completedAppointments: number;
};

type Props = {
  doctors: Doctor[];
};

export default function DoctorTable({ doctors }: Props) {
  const router = useRouter();

  return (
    <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[1100px] text-sm">
          <thead className="border-b bg-slate-50">
            <tr>
              <th className="px-4 py-3 text-left font-medium text-slate-500">
                Doctor
              </th>

              <th className="px-4 py-3 text-left font-medium text-slate-500">
                Specialization
              </th>

              <th className="px-4 py-3 text-left font-medium text-slate-500">
                Department
              </th>

              <th className="px-4 py-3 text-left font-medium text-slate-500">
                Experience
              </th>

              <th className="px-4 py-3 text-left font-medium text-slate-500">
                Today&apos;s Appointments
              </th>

              <th className="px-4 py-3 text-left font-medium text-slate-500">
                Completed
              </th>

              <th className="px-4 py-3 text-left font-medium text-slate-500">
                Status
              </th>

              <th className="px-4 py-3" />
            </tr>
          </thead>

          <tbody>
            {doctors.map((doctor) => (
              <tr
                key={doctor.id}
                className="border-b last:border-b-0 hover:bg-slate-50"
              >
                <td className="px-4 py-4">
                  <p className="font-medium text-slate-900">
                    {doctor.name}
                  </p>

                  <p className="text-xs text-slate-500">
                    {doctor.doctorId} · {doctor.qualification}
                  </p>
                </td>

                <td className="px-4 py-4 text-slate-700">
                  {doctor.specialization}
                </td>

                <td className="px-4 py-4 text-slate-700">
                  {doctor.department}
                </td>

                <td className="px-4 py-4 text-slate-700">
                  {doctor.experience}
                </td>

                <td className="px-4 py-4 font-medium">
                  {doctor.todayAppointments}
                </td>

                <td className="px-4 py-4 font-medium">
                  {doctor.completedAppointments}
                </td>

                <td className="px-4 py-4">
                  <Badge
                    variant={
                      doctor.status === "ON_LEAVE"
                        ? "destructive"
                        : doctor.status === "AVAILABLE"
                          ? "default"
                          : "secondary"
                    }
                  >
                    {doctor.status.replace("_", " ")}
                  </Badge>
                </td>

                <td className="px-4 py-4">
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() =>
                      router.push(`/doctors/${doctor.id}`)
                    }
                  >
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