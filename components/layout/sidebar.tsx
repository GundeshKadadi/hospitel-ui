
"use client";

import { Suspense } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ElementType, ReactNode } from "react";
import {
  Activity,
  Ambulance,
  ArrowUpRight,
  BarChart3,
  BedDouble,
  BellRing,
  Bot,
  Building2,
  CalendarDays,
  ChartNoAxesCombined,
  ChevronRight,
  ClipboardList,
  CreditCard,
  FileText,
  FlaskConical,
  LayoutDashboard,
  Pill,
  Scissors,
  Settings,
  ShieldCheck,
  Stethoscope,
  Users,
  Warehouse,
} from "lucide-react";

import LogoutButton from "@/components/logout-button";

type NavItemProps = {
  href: string;
  label: string;
  icon: ElementType;
};

function NavItemFallback({ label, icon: Icon }: NavItemProps) {
  return (
    <div className="flex min-h-10 items-center gap-3 rounded-xl px-3 py-2 text-[13px] font-medium text-slate-300">
      <Icon size={17} strokeWidth={1.8} className="shrink-0 text-slate-400" />
      <span className="min-w-0 flex-1 truncate">{label}</span>
    </div>
  );
}

function NavItemLink({ href, label, icon: Icon }: NavItemProps) {
  const pathname = usePathname();

  const active =
    href === "/dashboard"
      ? pathname === href
      : pathname === href || pathname.startsWith(`${href}/`);

  return (
    <Link
      href={href}
      aria-current={active ? "page" : undefined}
      className={`group relative flex min-h-10 items-center gap-3 overflow-hidden rounded-xl px-3 py-2 text-[13px] transition-all duration-200 ${
        active
          ? "bg-gradient-to-r from-teal-500/20 to-cyan-500/[0.08] font-semibold text-white ring-1 ring-inset ring-teal-400/20"
          : "font-medium text-slate-300 hover:bg-white/[0.06] hover:text-white"
      }`}
    >
      {active && (
        <span className="absolute bottom-2 left-0 top-2 w-[3px] rounded-r-full bg-teal-400" />
      )}

      <Icon
        size={17}
        strokeWidth={active ? 2.2 : 1.8}
        className={`shrink-0 transition-colors ${
          active
            ? "text-teal-300"
            : "text-slate-400 group-hover:text-teal-300"
        }`}
      />

      <span className="min-w-0 flex-1 truncate">{label}</span>

      {active && (
        <ChevronRight size={15} className="shrink-0 text-teal-300" />
      )}
    </Link>
  );
}

function NavItem({ href, label, icon }: NavItemProps) {
  return (
    <Suspense fallback={<NavItemFallback href={href} label={label} icon={icon} />}>
      <NavItemLink href={href} label={label} icon={icon} />
    </Suspense>
  );
}

function Section({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <section className="mt-6">
      <p className="mb-2.5 px-3 text-[10px] font-bold uppercase tracking-[0.18em] text-slate-500">
        {title}
      </p>
      <div className="space-y-1">{children}</div>
    </section>
  );
}

export default function Sidebar() {
  return (
    <aside className="fixed inset-y-0 left-0 z-40 hidden w-64 border-r border-white/[0.06] bg-[#10243B] text-white lg:block">
      <div className="flex h-full flex-col">
        {/* Brand */}
        <Link
          href="/dashboard"
          className="group flex h-[76px] shrink-0 items-center gap-3 border-b border-white/[0.08] px-5 transition-colors hover:bg-white/[0.02]"
        >
          <div className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-teal-400 to-cyan-500 shadow-lg shadow-teal-950/30">
            <Activity size={23} strokeWidth={2.4} className="text-white" />
            <span className="absolute -bottom-1 -right-1 h-3 w-3 rounded-full border-2 border-[#10243B] bg-emerald-400" />
          </div>

          <div className="min-w-0 flex-1">
            <p className="text-[17px] font-bold tracking-tight text-white">
              Hospital OS
            </p>
            <p className="mt-0.5 text-[9px] font-semibold tracking-[0.15em] text-slate-400">
              HOSPITAL MANAGEMENT
            </p>
          </div>

          <ArrowUpRight
            size={15}
            className="text-slate-600 transition-colors group-hover:text-teal-300"
          />
        </Link>

        {/* Navigation */}
        <nav
          aria-label="Main navigation"
          className="flex-1 overflow-y-auto px-3 pb-5 pt-4 [scrollbar-color:#334155_transparent] [scrollbar-width:thin]"
        >
          <p className="mb-2 px-3 text-[10px] font-bold uppercase tracking-[0.18em] text-slate-500">
            Workspace
          </p>

          <NavItem href="/dashboard" label="Dashboard" icon={LayoutDashboard} />
          <NavItem href="/ai-copilot" label="AI Copilot" icon={Bot} />

          <Section title="Patient Care">
            <NavItem href="/patients" label="Patients" icon={Users} />
            <NavItem href="/opd" label="OPD" icon={Stethoscope} />
            <NavItem href="/admissions" label="IPD / Admissions" icon={ClipboardList} />
            <NavItem href="/emergency" label="Emergency" icon={Ambulance} />
            <NavItem href="/appointments" label="Appointments" icon={CalendarDays} />
          </Section>

          <Section title="Clinical Services">
            <NavItem href="/doctors" label="Doctors" icon={Stethoscope} />
            <NavItem href="/nursing" label="Nursing" icon={Activity} />
            <NavItem href="/laboratory" label="Laboratory" icon={FlaskConical} />
            <NavItem href="/pharmacy" label="Pharmacy" icon={Pill} />
            <NavItem href="/radiology" label="Radiology" icon={FileText} />
            <NavItem href="/ot" label="Operation Theatre" icon={Scissors} />
          </Section>

          <Section title="Hospital Operations">
            <NavItem href="/wards" label="Beds & Wards" icon={BedDouble} />
            <NavItem href="/billing" label="Billing" icon={CreditCard} />
            <NavItem href="/insurance" label="Insurance / TPA" icon={ShieldCheck} />
            <NavItem href="/inventory" label="Inventory" icon={Warehouse} />
            <NavItem href="/discharge" label="Discharge Management" icon={ClipboardList} />
          </Section>

          <Section title="Intelligence">
            <NavItem href="/capacity" label="Capacity Management" icon={BarChart3} />
            <NavItem href="/reports" label="Reports & Analytics" icon={ChartNoAxesCombined} />
            <NavItem href="/alerts" label="Alerts Center" icon={BellRing} />
          </Section>

          <Section title="Administration">
            <NavItem href="/staff" label="Staff" icon={Users} />
            <NavItem href="/departments" label="Departments" icon={Building2} />
            <NavItem href="/roles" label="Roles & Permissions" icon={ShieldCheck} />
            <NavItem href="/settings" label="Hospital Settings" icon={Settings} />
            <NavItem href="/audit-logs" label="Audit Logs" icon={FileText} />
          </Section>
        </nav>

        {/* Administrator footer */}
        <div className="shrink-0 border-t border-white/[0.08] bg-[#0D2035]/70 p-3">
          <div className="mb-3 flex items-center gap-3 rounded-xl border border-white/[0.06] bg-white/[0.035] p-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-teal-500/25 to-cyan-500/10 text-sm font-bold text-teal-300 ring-1 ring-inset ring-teal-400/15">
              AD
            </div>

            <div className="min-w-0 flex-1">
              <p className="truncate text-xs font-semibold text-white">
                Hospital Administrator
              </p>
              <p className="mt-1 truncate text-[10px] text-slate-400">
                Management Portal
              </p>
            </div>

            <span
              className="h-2 w-2 shrink-0 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.45)]"
              aria-label="Online"
              title="Online"
            />
          </div>

          <LogoutButton className="flex h-10 w-full items-center justify-start gap-3 rounded-xl border border-white/[0.07] px-3 text-xs font-medium text-slate-300 transition-colors hover:border-red-400/20 hover:bg-red-500/10 hover:text-red-300">
            Logout
          </LogoutButton>

          <p className="mt-3 text-center text-[9px] tracking-wide text-slate-600">
            HOSPITAL OS · MANAGEMENT SYSTEM
          </p>
        </div>
      </div>
    </aside>
  );
}