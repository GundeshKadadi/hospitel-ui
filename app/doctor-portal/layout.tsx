
"use client";

import type { ReactNode } from "react";
import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import LogoutButton from "@/components/logout-button";
import {
  Activity,
  CalendarDays,
  ClipboardList,
  FileText,
  HeartPulse,
  LayoutDashboard,
  Menu,
  Stethoscope,
  UserRound,
  X,
} from "lucide-react";

const navigation = [
  { label: "Dashboard", href: "/doctor-portal", icon: LayoutDashboard },
  { label: "My Schedule", href: "/doctor-portal/schedule", icon: CalendarDays },
  { label: "Patient Queue", href: "/doctor-portal/queue", icon: ClipboardList },
  { label: "Consultations", href: "/doctor-portal/consultations", icon: Stethoscope },
  { label: "Prescriptions", href: "/doctor-portal/prescriptions", icon: FileText },
  { label: "My Profile", href: "/doctor-portal/profile", icon: UserRound },
];

function getPageTitle(pathname: string) {
  if (pathname === "/doctor-portal") return "Doctor Dashboard";
  if (pathname.startsWith("/doctor-portal/schedule")) return "My Schedule";
  if (pathname.startsWith("/doctor-portal/queue")) return "Patient Queue";
  if (pathname.startsWith("/doctor-portal/consultations")) return "Consultations";
  if (pathname.startsWith("/doctor-portal/prescriptions")) return "Prescriptions";
  if (pathname.startsWith("/doctor-portal/profile")) return "My Profile";
  return "Doctor Portal";
}

export default function DoctorPortalLayout({
  children,
}: {
  children: ReactNode;
}) {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800">
      {menuOpen && (
        <button
          type="button"
          aria-label="Close navigation overlay"
          onClick={() => setMenuOpen(false)}
          className="fixed inset-0 z-40 bg-slate-950/50 lg:hidden"
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-64 flex-col bg-[#10243B] text-white transition-transform lg:translate-x-0 ${
          menuOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex h-20 items-center gap-3 border-b border-white/10 px-5">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#116B70]">
            <HeartPulse size={23} />
          </div>
          <div>
            <p className="text-lg font-bold">CityCare</p>
            <p className="text-xs text-slate-300">Doctor Portal</p>
          </div>
          <button
            type="button"
            aria-label="Close menu"
            onClick={() => setMenuOpen(false)}
            className="ml-auto rounded-lg p-2 hover:bg-white/10 lg:hidden"
          >
            <X size={20} />
          </button>
        </div>

        <p className="px-5 pb-3 pt-6 text-xs font-semibold uppercase tracking-widest text-slate-400">
          Workspace
        </p>

        <nav className="flex-1 space-y-1 overflow-y-auto px-3">
          {navigation.map((item) => {
            const Icon = item.icon;
            const active =
              item.href === "/doctor-portal"
                ? pathname === item.href
                : pathname === item.href ||
                  pathname.startsWith(`${item.href}/`);

            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className={`flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition ${
                  active
                    ? "bg-[#116B70] text-white"
                    : "text-slate-300 hover:bg-white/10 hover:text-white"
                }`}
              >
                <Icon size={19} />
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="border-t border-white/10 p-4">
          <div className="mb-3 flex items-center gap-3 rounded-xl bg-white/5 p-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-teal-100 font-semibold text-teal-800">
              PR
            </div>
            <div>
              <p className="text-sm font-semibold">Dr. Priya Rao</p>
              <p className="text-xs text-slate-400">General Medicine</p>
            </div>
          </div>
          <LogoutButton className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm text-slate-300 hover:bg-white/10 hover:text-white">
            Sign out
          </LogoutButton>
        </div>
      </aside>

      <div className="min-h-screen lg:pl-64">
        <header className="sticky top-0 z-30 flex h-20 items-center justify-between border-b border-slate-200 bg-white px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <button
              type="button"
              aria-label="Open navigation"
              onClick={() => setMenuOpen(true)}
              className="rounded-lg border border-slate-200 p-2 hover:bg-slate-50 lg:hidden"
            >
              <Menu size={21} />
            </button>
            <div>
              <h1 className="text-lg font-bold text-[#10243B] sm:text-xl">
                {getPageTitle(pathname)}
              </h1>
              <p className="hidden text-xs text-slate-500 sm:block">
                CityCare Hospital · Main Branch
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <span className="hidden items-center gap-2 rounded-full bg-emerald-50 px-3 py-2 text-xs font-medium text-emerald-700 sm:flex">
              <Activity size={15} />
              On duty
            </span>
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-teal-100 font-semibold text-teal-800">
              PR
            </div>
          </div>
        </header>

        <main className="mx-auto w-full max-w-[1600px] p-4 sm:p-6 lg:p-8">
          {children}
        </main>
      </div>
    </div>
  );
}
