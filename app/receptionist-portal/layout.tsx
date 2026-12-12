
"use client";

import { useState, type ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import LogoutButton from "@/components/logout-button";
import {
  Activity,
  Bell,
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  ClipboardList,
  CreditCard,
  LayoutDashboard,
  Menu,
  Search,
  Settings,
  UserRound,
  Users,
  X,
} from "lucide-react";

const navigation = [
  {
    label: "Overview",
    href: "/receptionist-portal",
    icon: LayoutDashboard,
  },
  {
    label: "Appointments",
    href: "/receptionist-portal/appointments",
    icon: CalendarDays,
  },
  {
    label: "Patient Registration",
    href: "/receptionist-portal/patients/new",
    icon: UserRound,
  },
  {
    label: "Check-in",
    href: "/receptionist-portal/check-in",
    icon: ClipboardList,
  },
  {
    label: "Patient Queue",
    href: "/receptionist-portal/queue",
    icon: Users,
  },
  {
    label: "Billing",
    href: "/receptionist-portal/billing",
    icon: CreditCard,
  },
];

export default function ReceptionistPortalLayout({
  children,
}: {
  children: ReactNode;
}) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [collapsed, setCollapsed] = useState(false);

  function isActive(href: string) {
    if (href === "/receptionist-portal") {
      return pathname === href;
    }

    return pathname === href || pathname.startsWith(`${href}/`);
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800">
      {/* Mobile overlay */}
      {mobileOpen && (
        <button
          aria-label="Close navigation overlay"
          onClick={() => setMobileOpen(false)}
          className="fixed inset-0 z-40 bg-slate-950/40 lg:hidden"
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 flex flex-col border-r border-slate-200 bg-white transition-all duration-200 ${
          collapsed ? "lg:w-20" : "lg:w-64"
        } ${
          mobileOpen
            ? "translate-x-0"
            : "-translate-x-full lg:translate-x-0"
        } w-72`}
      >
        <div className="flex h-20 items-center justify-between border-b border-slate-100 px-5">
          <Link
            href="/receptionist-portal"
            className="flex min-w-0 items-center gap-3"
            onClick={() => setMobileOpen(false)}
          >
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#10243B] text-white">
              <Activity size={22} />
            </div>

            {!collapsed && (
              <div className="min-w-0">
                <p className="truncate text-base font-bold text-[#10243B]">
                  Hospital OS
                </p>
                <p className="truncate text-xs text-slate-500">
                  Reception Portal
                </p>
              </div>
            )}
          </Link>

          <button
            onClick={() => setMobileOpen(false)}
            aria-label="Close sidebar"
            className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 lg:hidden"
          >
            <X size={19} />
          </button>
        </div>

        <div className="border-b border-slate-100 px-5 py-4">
          {!collapsed && (
            <div className="rounded-xl bg-teal-50 p-3">
              <p className="text-xs font-medium text-teal-800">
                CURRENT WORKSPACE
              </p>
              <p className="mt-1 text-sm font-semibold text-slate-800">
                CityCare Hospital
              </p>
              <p className="mt-0.5 text-xs text-slate-500">
                Main Branch
              </p>
            </div>
          )}
        </div>

        <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-5">
          {!collapsed && (
            <p className="mb-3 px-3 text-xs font-semibold uppercase tracking-wider text-slate-400">
              Reception
            </p>
          )}

          {navigation.map((item) => {
            const Icon = item.icon;
            const active = isActive(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                title={collapsed ? item.label : undefined}
                onClick={() => setMobileOpen(false)}
                className={`group flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium transition ${
                  active
                    ? "bg-[#10243B] text-white shadow-sm"
                    : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                }`}
              >
                <Icon size={19} className="shrink-0" />
                {!collapsed && <span>{item.label}</span>}
                {!collapsed && active && (
                  <span className="ml-auto h-1.5 w-1.5 rounded-full bg-teal-300" />
                )}
              </Link>
            );
          })}
        </nav>

        <div className="border-t border-slate-100 p-3">
          <Link
            href="/receptionist-portal/settings"
            onClick={() => setMobileOpen(false)}
            className={`flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium ${
              isActive("/receptionist-portal/settings")
                ? "bg-slate-100 text-slate-900"
                : "text-slate-600 hover:bg-slate-100"
            }`}
          >
            <Settings size={19} className="shrink-0" />
            {!collapsed && "Settings"}
          </Link>

          <div className="mt-2 flex items-center gap-3 rounded-xl bg-slate-50 p-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-teal-100 text-sm font-bold text-teal-800">
              RK
            </div>

            {!collapsed && (
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-semibold text-slate-800">
                  Reception Staff
                </p>
                <p className="truncate text-xs text-slate-500">
                  Front Desk
                </p>
              </div>
            )}

          </div>
          <LogoutButton className="mt-2 flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm text-slate-600 hover:bg-red-50 hover:text-red-700">
            {!collapsed && "Sign out"}
          </LogoutButton>
        </div>

        {/* Collapse control for desktop */}
        <button
          onClick={() => setCollapsed((current) => !current)}
          aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
          className="absolute -right-3 top-24 hidden h-7 w-7 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-500 shadow-sm hover:bg-slate-50 lg:flex"
        >
          {collapsed ? <ChevronRight size={15} /> : <ChevronLeft size={15} />}
        </button>
      </aside>

      {/* Main area */}
      <div
        className={`min-h-screen transition-all duration-200 ${
          collapsed ? "lg:pl-20" : "lg:pl-64"
        }`}
      >
        {/* Header */}
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-slate-200 bg-white/95 px-4 backdrop-blur sm:px-6 lg:px-8">
          <div className="flex min-w-0 items-center gap-3">
            <button
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation"
              className="rounded-lg p-2 text-slate-600 hover:bg-slate-100 lg:hidden"
            >
              <Menu size={21} />
            </button>

            <div className="hidden items-center gap-2 text-sm text-slate-500 sm:flex">
              <span>CityCare Hospital</span>
              <ChevronRight size={15} />
              <span className="font-semibold text-slate-800">
                Reception Desk
              </span>
            </div>

            <p className="truncate text-sm font-semibold text-slate-800 sm:hidden">
              Reception Desk
            </p>
          </div>

          <div className="flex items-center gap-2 sm:gap-4">
            <div className="hidden items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 md:flex">
              <Search size={16} className="text-slate-400" />
              <input
                placeholder="Search patients..."
                aria-label="Search patients"
                className="w-36 bg-transparent text-sm outline-none placeholder:text-slate-400"
              />
              <span className="rounded border border-slate-200 bg-white px-1.5 py-0.5 text-[10px] text-slate-400">
                UI
              </span>
            </div>

            <button
              aria-label="Notifications"
              className="relative rounded-xl p-2.5 text-slate-500 transition hover:bg-slate-100"
            >
              <Bell size={19} />
              <span className="absolute right-2 top-2 h-2 w-2 rounded-full border-2 border-white bg-rose-500" />
            </button>

            <div className="hidden h-8 w-px bg-slate-200 sm:block" />

            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-teal-100 text-xs font-bold text-teal-800">
              RK
            </div>
          </div>
        </header>

        <main>{children}</main>
      </div>
    </div>
  );
}
