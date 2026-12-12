
import { Suspense, type ReactNode } from "react";
import PatientPortalShell from "./patient-portal-shell";

export default function PatientPortalLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#F5F8FC]">
          <div className="h-16 border-b border-slate-200 bg-white" />
        </div>
      }
    >
      <PatientPortalShell>{children}</PatientPortalShell>
    </Suspense>
  );
}
