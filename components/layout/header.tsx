
"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Activity,
  Bell,
  CheckCheck,
  ChevronDown,
  LogOut,
  Search,
  Settings,
  UserRound,
  X,
  ArrowRight,
  ClipboardCheck,
  FlaskConical,
  UserPlus,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const notifications = [
  {
    title: "New patient admission",
    detail: "A patient was recently admitted.",
    time: "Recently",
    color: "bg-blue-500",
    iconBg: "bg-blue-50",
    icon: UserPlus,
  },
  {
    title: "Laboratory update",
    detail: "A lab result is ready for review.",
    time: "10 min ago",
    color: "bg-teal-500",
    iconBg: "bg-teal-50",
    icon: FlaskConical,
  },
  {
    title: "Discharge pending",
    detail: "A discharge checklist needs attention.",
    time: "20 min ago",
    color: "bg-amber-500",
    iconBg: "bg-amber-50",
    icon: ClipboardCheck,
  },
];

export default function Header() {
  const [search, setSearch] = useState("");
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);

  const closeMenus = () => {
    setNotificationsOpen(false);
    setProfileOpen(false);
  };

  return (
    <header className="fixed left-0 right-0 top-0 z-40 border-b border-slate-200/80 bg-white/95 backdrop-blur-xl lg:left-64">
      <div className="flex h-16 items-center gap-3 px-4 sm:px-6">
        {/* Mobile brand */}
        <Link
          href="/dashboard"
          onClick={closeMenus}
          className="flex shrink-0 items-center gap-2.5 lg:hidden"
          aria-label="Hospital OS dashboard"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-teal-500 to-cyan-600 text-white shadow-sm shadow-teal-600/20">
            <Activity size={20} strokeWidth={2.4} />
          </span>

          <span className="text-sm font-bold tracking-tight text-[#10243B]">
            Hospital <span className="text-teal-600">OS</span>
          </span>
        </Link>

        {/* Desktop search */}
        <div className="relative hidden w-full max-w-lg sm:block">
          <Search
            size={18}
            className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
          />

          <Input
            type="search"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search patients, doctors, UHID..."
            aria-label="Search hospital records"
            className="h-10 rounded-xl border-slate-200 bg-slate-50/80 pl-10 pr-4 text-sm transition-all placeholder:text-slate-400 hover:border-slate-300 focus:border-teal-500 focus:bg-white focus:ring-4 focus:ring-teal-500/10"
          />
        </div>

        {/* Right actions */}
        <div className="ml-auto flex shrink-0 items-center gap-1.5 sm:gap-2">
          {/* Mobile search */}
          <Button
            type="button"
            variant="ghost"
            size="icon"
            aria-label={mobileSearchOpen ? "Close search" : "Open search"}
            aria-expanded={mobileSearchOpen}
            onClick={() => {
              setMobileSearchOpen((open) => !open);
              closeMenus();
            }}
            className="h-10 w-10 rounded-xl text-slate-500 hover:bg-slate-100 hover:text-slate-900 sm:hidden"
          >
            {mobileSearchOpen ? <X size={19} /> : <Search size={19} />}
          </Button>

          {/* Notifications */}
          <div className="relative">
            <Button
              type="button"
              variant="ghost"
              size="icon"
              aria-label="Notifications"
              aria-expanded={notificationsOpen}
              onClick={() => {
                setNotificationsOpen((open) => !open);
                setProfileOpen(false);
                setMobileSearchOpen(false);
              }}
              className={`relative h-10 w-10 rounded-xl transition-colors ${
                notificationsOpen
                  ? "bg-teal-50 text-teal-700"
                  : "text-slate-500 hover:bg-slate-100 hover:text-slate-900"
              }`}
            >
              <Bell size={19} strokeWidth={1.8} />

              <span className="absolute right-1.5 top-1.5 flex h-4 min-w-4 items-center justify-center rounded-full border-2 border-white bg-rose-500 px-0.5 text-[9px] font-bold text-white">
                {notifications.length}
              </span>
            </Button>

            {notificationsOpen && (
              <div
                role="dialog"
                aria-label="Notifications"
                className="absolute right-0 top-12 z-50 w-[min(360px,calc(100vw-1.5rem))] overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl shadow-slate-900/10"
              >
                <div className="flex items-center justify-between border-b border-slate-100 px-4 py-4">
                  <div>
                    <h2 className="text-sm font-bold text-slate-900">
                      Notifications
                    </h2>
                    <p className="mt-1 text-xs text-slate-500">
                      Important hospital updates
                    </p>
                  </div>

                  <span className="rounded-full bg-teal-50 px-2.5 py-1 text-[11px] font-semibold text-teal-700">
                    {notifications.length} updates
                  </span>
                </div>

                <div className="p-2">
                  {notifications.map((item) => {
                    const Icon = item.icon;

                    return (
                      <div
                        key={item.title}
                        className="flex gap-3 rounded-xl p-3 transition-colors hover:bg-slate-50"
                      >
                        <div
                          className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${item.iconBg}`}
                        >
                          <Icon size={18} className="text-slate-600" />
                          <span
                            className={`absolute hidden h-2 w-2 rounded-full ${item.color}`}
                          />
                        </div>

                        <div className="min-w-0 flex-1">
                          <p className="text-xs font-semibold text-slate-800">
                            {item.title}
                          </p>
                          <p className="mt-1 text-xs leading-5 text-slate-500">
                            {item.detail}
                          </p>
                          <p className="mt-1.5 text-[10px] text-slate-400">
                            {item.time}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>

                <Link
                  href="/alerts"
                  onClick={closeMenus}
                  className="flex items-center justify-between border-t border-slate-100 bg-slate-50/70 px-4 py-3 text-xs font-semibold text-teal-700 transition-colors hover:bg-teal-50"
                >
                  Open Alerts Center
                  <ArrowRight size={15} />
                </Link>

                <div className="flex items-center justify-center gap-2 border-t border-slate-100 px-4 py-2.5 text-[10px] text-slate-400">
                  <CheckCheck size={13} />
                  Demo notifications · Not live hospital alerts
                </div>
              </div>
            )}
          </div>

          <div className="mx-1 hidden h-8 w-px bg-slate-200 sm:block" />

          {/* Administrator profile */}
          <div className="relative">
            <button
              type="button"
              aria-label="Open administrator menu"
              aria-expanded={profileOpen}
              onClick={() => {
                setProfileOpen((open) => !open);
                setNotificationsOpen(false);
                setMobileSearchOpen(false);
              }}
              className={`flex items-center gap-2 rounded-xl p-1.5 transition-colors sm:gap-3 sm:pr-2 ${
                profileOpen ? "bg-slate-100" : "hover:bg-slate-50"
              }`}
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#16324F] to-teal-600 text-xs font-bold text-white ring-2 ring-slate-100">
                HA
              </span>

              <span className="hidden text-left sm:block">
                <span className="block text-xs font-bold text-slate-800">
                  Hospital Admin
                </span>
                <span className="mt-0.5 block text-[10px] text-slate-500">
                  Administrator
                </span>
              </span>

              <ChevronDown
                size={15}
                className={`hidden text-slate-400 transition-transform sm:block ${
                  profileOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            {profileOpen && (
              <div className="absolute right-0 top-12 z-50 w-60 overflow-hidden rounded-2xl border border-slate-200 bg-white p-2 shadow-xl shadow-slate-900/10">
                <div className="mb-1 flex items-center gap-3 rounded-xl bg-slate-50 p-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#16324F] to-teal-600 text-xs font-bold text-white">
                    HA
                  </span>

                  <div className="min-w-0">
                    <p className="truncate text-sm font-bold text-slate-900">
                      Hospital Admin
                    </p>
                    <p className="mt-0.5 text-xs text-slate-500">
                      Administrator account
                    </p>
                  </div>
                </div>

                <Link
                  href="/settings"
                  onClick={closeMenus}
                  className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-slate-600 transition-colors hover:bg-slate-50 hover:text-slate-900"
                >
                  <UserRound size={17} className="text-slate-400" />
                  Hospital profile
                </Link>

                <Link
                  href="/settings"
                  onClick={closeMenus}
                  className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-slate-600 transition-colors hover:bg-slate-50 hover:text-slate-900"
                >
                  <Settings size={17} className="text-slate-400" />
                  Settings
                </Link>

                <div className="my-1 border-t border-slate-100" />

                <button
                  type="button"
                  onClick={closeMenus}
                  className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-rose-600 transition-colors hover:bg-rose-50"
                >
                  <LogOut size={17} />
                  Logout
                  <span className="ml-auto text-[10px] text-rose-400">
                    Demo
                  </span>
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Expandable mobile search */}
      {mobileSearchOpen && (
        <div className="absolute left-0 right-0 top-16 border-b border-slate-200 bg-white p-3 shadow-lg shadow-slate-900/5 sm:hidden">
          <div className="relative">
            <Search
              size={17}
              className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
            />

            <Input
              autoFocus
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search hospital records..."
              aria-label="Search hospital records"
              className="h-11 rounded-xl border-slate-200 bg-slate-50 pl-10 focus:border-teal-500 focus:bg-white focus:ring-4 focus:ring-teal-500/10"
            />
          </div>

          <p className="mt-2 px-1 text-[10px] text-slate-400">
            Search is currently a UI placeholder.
          </p>
        </div>
      )}
    </header>
  );
}