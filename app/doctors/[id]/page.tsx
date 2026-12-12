import { Suspense } from "react";
import AppShell from "@/components/layout/app-shell";
import { Card, CardContent } from "@/components/ui/card";
import DoctorDetailsClient from "@/components/doctors/doctor-details-client";

export default function DoctorDetailsPage() {
  return (
    <Suspense
      fallback={
        <AppShell>
          <div className="mx-auto max-w-7xl p-6">
            <Card>
              <CardContent className="p-6 text-sm text-slate-500">
                Loading doctor details...
              </CardContent>
            </Card>
          </div>
        </AppShell>
      }
    >
      <DoctorDetailsClient />
    </Suspense>
  );
}