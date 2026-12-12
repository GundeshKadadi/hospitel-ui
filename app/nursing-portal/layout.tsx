
"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import LogoutButton from "@/components/logout-button";
import { useState } from "react";
import {
  Activity,
  Bell,
  ClipboardList,
  FileText,
  HeartPulse,
  LayoutDashboard,
  Menu,
  Pill,
  Settings,
  Stethoscope,
  Users,
  X,
  Clock,
} from "lucide-react";

const navigation = [
  {
    label: "Overview",
    href: "/nursing-portal",
    icon: LayoutDashboard,
  },
  {
    label: "Patient Assignments",
    href: "/nursing-portal/patients",
    icon: Users,
  },
  {
    label: "Vitals & Observations",
    href: "/nursing-portal/vitals",
    icon: HeartPulse,
  },
  {
    label: "Medication Administration",
    href: "/nursing-portal/medications",
    icon: Pill,
  },
  {
    label: "Nursing Tasks",
    href: "/nursing-portal/tasks",
    icon: ClipboardList,
  },
  {
    label: "Shift Handover",
    href: "/nursing-portal/handover",
    icon: FileText,
  },
  {
    label: "Settings",
    href: "/nursing-portal/settings",
    icon: Settings,
  },
];

export default function NursingPortalLayout({
  children,
}: {
  children: ReactNode;
}) {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  function isActive(href: string) {
    if (href === "/nursing-portal") {
      return pathname === href;
    }

    return pathname === href || pathname.startsWith(`${href}/`);
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800">
      {mobileMenuOpen && (
        <button
          type="button"
          aria-label="Close navigation menu"
          onClick={() => setMobileMenuOpen(false)}
          className="fixed inset-0 z-40 bg-slate-950/40 lg:hidden"
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-72 flex-col border-r border-slate-200 bg-white transition-transform duration-200 lg:translate-x-0 ${
          mobileMenuOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex h-20 items-center justify-between border-b border-slate-100 px-6">
          <Link
            href="/nursing-portal"
            onClick={() => setMobileMenuOpen(false)}
            className="flex items-center gap-3"
          >
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#10243B] text-white">
              <Activity size={23} />
            </div>

            <div>
              <p className="text-lg font-bold tracking-tight text-[#10243B]">
                CityCare
              </p>
              <p className="text-xs text-slate-500">Nursing Portal</p>
            </div>
          </Link>
          <button
            type="button"
            onClick={() => setMobileMenuOpen(false)}
            className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 lg:hidden"
            aria-label="Close sidebar"
          >
            <X size={20} />
          </button>
        </div>

        <div className="border-b border-slate-100 px-5 py-4">
          <div className="flex items-center gap-3 rounded-xl bg-slate-50 p-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-teal-100 text-sm font-bold text-teal-800">
              NS
            </div>

            <div className="min-w-0">
              <p className="truncate text-sm font-semibold text-slate-800">
                Nursing Staff
              </p>
              <p className="mt-0.5 text-xs text-slate-500">
                General Ward · Day Shift
              </p>
            </div>
          </div>
        </div>

        <nav className="flex-1 space-y-1 overflow-y-auto px-4 py-5">
          <p className="mb-3 px-3 text-[11px] font-bold uppercase tracking-[0.14em] text-slate-400">
            Nursing Workspace
          </p>

          {navigation.map((item) => {
            const active = isActive(item.href);
            const Icon = item.icon;

            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium transition ${
                  active
                    ? "bg-[#10243B] text-white shadow-sm"
                    : "text-slate-600 hover:bg-slate-100 hover:text-[#10243B]"
                }`}
              >
                <Icon size={19} strokeWidth={1.8} />
                <span className="leading-5">{item.label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="border-t border-slate-100 p-4">
          <div className="rounded-xl bg-teal-50 p-4">
            <div className="flex items-center gap-2 text-sm font-semibold text-teal-900">
              <Stethoscope size={17} />
              Patient-first care
            </div>
            <p className="mt-2 text-xs leading-5 text-teal-800">
              Review patient information carefully and follow hospital
              clinical protocols.
            </p>
          </div>

          <LogoutButton className="mt-3 flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm text-slate-500 hover:bg-slate-100 hover:text-slate-800">
            Sign out
          </LogoutButton>
        </div>
      </aside>

      <div className="min-h-screen lg:pl-72">
        <header className="sticky top-0 z-30 flex h-20 items-center justify-between border-b border-slate-200 bg-white/95 px-4 backdrop-blur sm:px-6 lg:px-8">
          <div className="flex min-w-0 items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open navigation menu"
              className="rounded-xl border border-slate-200 p-2 text-slate-600 hover:bg-slate-50 lg:hidden"
            >
              <Menu size={21} />
            </button>

            <div className="min-w-0">
              <h1 className="truncate text-base font-bold text-[#10243B] sm:text-lg">
                Nursing Workspace
              </h1>
              <p className="hidden text-xs text-slate-500 sm:block">
                CityCare Hospital · Main Branch
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 sm:gap-5">
            <div className="hidden items-center gap-2 rounded-lg bg-slate-50 px-3 py-2 text-xs text-slate-600 md:flex">
              <Clock size={15} />
              <span>Day Shift</span>
            </div>

            <button
              type="button"
              aria-label="Notifications"
              className="relative rounded-xl border border-slate-200 p-2.5 text-slate-600 hover:bg-slate-50"
            >
              <Bell size={19} />
              <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-rose-500 ring-2 ring-white" />
            </button>

            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-teal-100 text-sm font-bold text-teal-800">
              NS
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
