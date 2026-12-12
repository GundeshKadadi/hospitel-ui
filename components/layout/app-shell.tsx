
import type { ReactNode } from "react";
import Sidebar from "./sidebar";
import Header from "./header";

export default function AppShell({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <div className="min-h-screen bg-[#F4F7FB] text-slate-900">
      <Sidebar />
      <Header />

      <main className="min-h-screen pt-16 lg:pl-64">
        <div className="mx-auto w-full max-w-[1800px] p-4 sm:p-5 lg:p-7">
          {children}
        </div>
      </main>
    </div>
  );
}