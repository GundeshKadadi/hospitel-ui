"use client";

import { useRouter } from "next/navigation";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export type Appointment = {
  id: string;
  appointmentNumber: string;
  patientId: string;
  patientName: string;
  doctor: string;
  department: string;
  date: string;
  time: string;
  type: "OPD" | "FOLLOW_UP" | "EMERGENCY";
  status:
    | "SCHEDULED"
    | "CONFIRMED"
    | "CHECKED_IN"
    | "IN_CONSULTATION"
    | "COMPLETED"
    | "CANCELLED"
    | "NO_SHOW";
};

type Props = {
  appointments: Appointment[];
};

export default function AppointmentTable({ appointments }: Props) {
  const router = useRouter();

  return (
    <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[1050px] text-sm">
          <thead className="border-b bg-slate-50">
            <tr>
              <th className="px-4 py-3 text-left font-medium text-slate-500">
                Appointment
              </th>
              <th className="px-4 py-3 text-left font-medium text-slate-500">
                Patient
              </th>
              <th className="px-4 py-3 text-left font-medium text-slate-500">
                Doctor
              </th>
              <th className="px-4 py-3 text-left font-medium text-slate-500">
                Department
              </th>
              <th className="px-4 py-3 text-left font-medium text-slate-500">
                Date / Time
              </th>
              <th className="px-4 py-3 text-left font-medium text-slate-500">
                Type
              </th>
              <th className="px-4 py-3 text-left font-medium text-slate-500">
                Status
              </th>
              <th className="px-4 py-3" />
            </tr>
          </thead>

          <tbody>
            {appointments.map((appointment) => (
              <tr
                key={appointment.id}
                className="border-b last:border-b-0 hover:bg-slate-50"
              >
                <td className="px-4 py-4">
                  <p className="font-medium text-slate-900">
                    {appointment.appointmentNumber}
                  </p>
                </td>

                <td className="px-4 py-4">
                  <p className="font-medium text-slate-900">
                    {appointment.patientName}
                  </p>
                  <p className="text-xs text-slate-500">
                    {appointment.patientId}
                  </p>
                </td>

                <td className="px-4 py-4 text-slate-700">
                  {appointment.doctor}
                </td>

                <td className="px-4 py-4 text-slate-700">
                  {appointment.department}
                </td>

                <td className="px-4 py-4">
                  <p className="text-slate-900">{appointment.date}</p>
                  <p className="text-xs text-slate-500">
                    {appointment.time}
                  </p>
                </td>

                <td className="px-4 py-4">
                  <Badge variant="outline">
                    {appointment.type.replace("_", " ")}
                  </Badge>
                </td>

                <td className="px-4 py-4">
                  <Badge
                    variant={
                      appointment.status === "CANCELLED" ||
                      appointment.status === "NO_SHOW"
                        ? "destructive"
                        : appointment.status === "COMPLETED"
                          ? "default"
                          : "secondary"
                    }
                  >
                    {appointment.status.replace("_", " ")}
                  </Badge>
                </td>

                <td className="px-4 py-4">
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() =>
                      router.push(
                        `/appointments/${appointment.id}`,
                      )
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