"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import LogoutButton from "@/components/logout-button";
import {
  Bell,
  CalendarDays,
  FileText,
  HeartPulse,
  Home,
  Menu,
  Pill,
  ShieldCheck,
  Stethoscope,
  UserRound,
  Wallet,
  X,
} from "lucide-react";

const navigation = [
  { label: "Overview", href: "/patient-portal", icon: Home },
  {
    label: "Appointments",
    href: "/patient-portal/appointments",
    icon: CalendarDays,
  },
  {
    label: "Medical Records",
    href: "/patient-portal/records",
    icon: FileText,
  },
  {
    label: "Prescriptions",
    href: "/patient-portal/prescriptions",
    icon: Pill,
  },
  {
    label: "Find a Doctor",
    href: "/patient-portal/doctors",
    icon: Stethoscope,
  },
  {
    label: "My Profile",
    href: "/patient-portal/profile",
    icon: UserRound,
  },
  {
    label: "Notifications",
    href: "/patient-portal/notifications",
    icon: Bell,
  },
  {
    label: "Billing & Payments",
    href: "/patient-portal/billing",
    icon: Wallet,
  },
];

export default function PatientPortalShell({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const pageTitle =
    pathname.includes("/confirmation")
      ? "Appointment Confirmation"
      : pathname.includes("/appointments")
        ? "Appointments"
        : pathname.includes("/doctors")
          ? "Find a Doctor"
          : pathname.includes("/records")
            ? "Medical Records"
            : pathname.includes("/prescriptions")
              ? "Prescriptions"
              : pathname.includes("/profile")
                ? "My Profile"
                : pathname.includes("/notifications")
                  ? "Notifications"
                  : pathname.includes("/billing")
                    ? "Billing & Payments"
                    : "Patient Overview";

  const isActive = (href: string) =>
    href === "/patient-portal"
      ? pathname === href
      : pathname === href || pathname.startsWith(`${href}/`);

  const closeMobileMenu = () => setMobileMenuOpen(false);

  const renderNavigation = (mobile = false) =>
    navigation.map(({ label, href, icon: Icon }) => {
      const active = isActive(href);

      return (
        <Link
          key={label}
          href={href}
          onClick={mobile ? closeMobileMenu : undefined}
          aria-current={active ? "page" : undefined}
          className={`flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium transition ${
            active
              ? "bg-[#E8F4F3] text-[#116B70]"
              : "text-slate-600 hover:bg-slate-50 hover:text-[#116B70]"
          }`}
        >
          <Icon size={19} />
          <span>{label}</span>
        </Link>
      );
    });

  const brand = (
    <Link
      href="/patient-portal"
      onClick={closeMobileMenu}
      className="flex h-20 items-center gap-3 border-b border-slate-100 px-6"
    >
      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#116B70] text-white">
        <HeartPulse size={25} />
      </div>

      <div>
        <p className="text-lg font-bold text-[#10243B]">CityCare</p>
        <p className="text-xs text-slate-500">Patient Portal</p>
      </div>
    </Link>
  );

  const sidebarFooter = (
    <div className="p-5">
      <div className="rounded-2xl bg-[#10243B] p-4 text-white">
        <ShieldCheck size={23} className="mb-3 text-teal-300" />
        <p className="text-sm font-semibold">Your health, protected</p>
        <p className="mt-1 text-xs leading-5 text-slate-300">
          Manage your healthcare journey in one place.
        </p>
      </div>
      <LogoutButton className="mt-3 flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm text-slate-600 hover:bg-red-50 hover:text-red-700">
        Sign out
      </LogoutButton>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#F5F8FC] text-slate-800">
      {/* Desktop Sidebar */}
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-64 flex-col border-r border-slate-200 bg-white lg:flex">
        {brand}

        <nav className="flex-1 space-y-1 overflow-y-auto px-5 py-6">
          <p className="mb-3 px-3 text-xs font-semibold uppercase tracking-wider text-slate-400">
            Patient Menu
          </p>

          {renderNavigation()}
        </nav>

        {sidebarFooter}
      </aside>

      {/* Mobile Overlay */}
      {mobileMenuOpen && (
        <button
          type="button"
          aria-label="Close navigation menu"
          onClick={closeMobileMenu}
          className="fixed inset-0 z-40 bg-slate-950/40 lg:hidden"
        />
      )}

      {/* Mobile Sidebar */}
      <aside
        id="patient-mobile-navigation"
        aria-label="Patient navigation"
        aria-hidden={!mobileMenuOpen}
        className={`fixed inset-y-0 left-0 z-50 flex w-[min(18rem,85vw)] flex-col border-r border-slate-200 bg-white shadow-xl transition-transform duration-300 ease-in-out lg:hidden ${
          mobileMenuOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="relative">
          {brand}

          <button
            type="button"
            onClick={closeMobileMenu}
            aria-label="Close menu"
            className="absolute right-3 top-6 flex h-9 w-9 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 hover:text-[#116B70]"
          >
            <X size={21} />
          </button>
        </div>

        <nav className="flex-1 space-y-1 overflow-y-auto px-5 py-6">
          <p className="mb-3 px-3 text-xs font-semibold uppercase tracking-wider text-slate-400">
            Patient Menu
          </p>

          {renderNavigation(true)}
        </nav>

        {sidebarFooter}
      </aside>

      {/* Main Content */}
      <div className="lg:pl-64">
        {/* Responsive Header */}
        <header className="sticky top-0 z-30 flex h-20 items-center justify-between border-b border-slate-200 bg-white/95 px-4 backdrop-blur sm:px-8">
          <div className="flex min-w-0 items-center gap-3">
            {/* Hamburger: mobile only */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open navigation menu"
              aria-controls="patient-mobile-navigation"
              aria-expanded={mobileMenuOpen}
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-slate-200 text-[#10243B] transition hover:bg-slate-50 lg:hidden"
            >
              <Menu size={22} />
            </button>

            <div className="min-w-0">
              <p className="truncate text-xs text-slate-500">
                CityCare Hospital
              </p>
              <h1 className="truncate text-base font-bold text-[#10243B] sm:text-lg">
                {pageTitle}
              </h1>
            </div>
          </div>

          <div className="ml-3 flex shrink-0 items-center gap-2 sm:gap-3">
            <div className="hidden text-right sm:block">
              <p className="text-sm font-semibold text-[#10243B]">
                Priya Kumar
              </p>
              <p className="text-xs text-slate-500">
                Patient · PT-10284
              </p>
            </div>

            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#DDEFEF] text-sm font-bold text-[#116B70] sm:h-10 sm:w-10">
              PK
            </div>
          </div>
        </header>

        <main className="min-h-[calc(100vh-5rem)] p-4 sm:p-8">
          {children}
        </main>
      </div>
    </div>
  );
}
