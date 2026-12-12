
"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Bell,
  CalendarDays,
  CheckCheck,
  ClipboardList,
  FileText,
  Pill,
  ShieldCheck,
  Stethoscope,
  Trash2,
} from "lucide-react";

type NotificationCategory =
  | "Appointment"
  | "Prescription"
  | "Medical Records"
  | "Hospital";

type NotificationItem = {
  id: number;
  title: string;
  message: string;
  category: NotificationCategory;
  date: string;
  unread: boolean;
  icon: typeof Bell;
  href: string;
};

const initialNotifications: NotificationItem[] = [
  {
    id: 1,
    title: "Upcoming appointment",
    message:
      "Your appointment with Dr. Ananya Sharma is scheduled for tomorrow at 10:00 AM.",
    category: "Appointment",
    date: "Today · 9:30 AM",
    unread: true,
    icon: CalendarDays,
    href: "/patient-portal/appointments",
  },
  {
    id: 2,
    title: "Prescription updated",
    message:
      "Your prescription information is available in the patient portal.",
    category: "Prescription",
    date: "Today · 8:15 AM",
    unread: true,
    icon: Pill,
    href: "/patient-portal/prescriptions",
  },
  {
    id: 3,
    title: "Medical records",
    message:
      "Visit your medical records section to review your available reports.",
    category: "Medical Records",
    date: "Yesterday",
    unread: false,
    icon: FileText,
    href: "/patient-portal/records",
  },
  {
    id: 4,
    title: "Appointment reminder",
    message:
      "Please arrive 15 minutes before your scheduled appointment for registration.",
    category: "Appointment",
    date: "Yesterday",
    unread: false,
    icon: Stethoscope,
    href: "/patient-portal/appointments",
  },
  {
    id: 5,
    title: "Patient portal notice",
    message:
      "Keep your contact and emergency details up to date in your profile.",
    category: "Hospital",
    date: "Oct 8, 2026",
    unread: false,
    icon: ShieldCheck,
    href: "/patient-portal/profile",
  },
  {
    id: 6,
    title: "Report availability",
    message:
      "Check the medical records section for reports that have been added to your account.",
    category: "Medical Records",
    date: "Oct 7, 2026",
    unread: false,
    icon: ClipboardList,
    href: "/patient-portal/records",
  },
];

const filters = [
  "All",
  "Unread",
  "Appointment",
  "Prescription",
  "Medical Records",
  "Hospital",
] as const;

type Filter = (typeof filters)[number];

export default function PatientNotificationsPage() {
  const [notifications, setNotifications] =
    useState<NotificationItem[]>(initialNotifications);
  const [filter, setFilter] = useState<Filter>("All");

  const unreadCount = notifications.filter(
    (notification) => notification.unread
  ).length;

  const visibleNotifications = notifications.filter((notification) => {
    if (filter === "Unread") return notification.unread;
    if (filter === "All") return true;
    return notification.category === filter;
  });

  function markAsRead(id: number) {
    setNotifications((current) =>
      current.map((notification) =>
        notification.id === id
          ? { ...notification, unread: false }
          : notification
      )
    );
  }

  function markAllAsRead() {
    setNotifications((current) =>
      current.map((notification) => ({
        ...notification,
        unread: false,
      }))
    );
  }

  function clearAll() {
    setNotifications([]);
  }

  return (
    <div className="mx-auto space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <p className="text-sm font-semibold text-teal-700">
            PATIENT PORTAL
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#10243B]">
            Notifications
          </h2>
          <p className="mt-2 text-sm text-slate-500">
            Keep up with your appointments and healthcare updates.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={markAllAsRead}
            disabled={unreadCount === 0}
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <CheckCheck size={17} />
            Mark all read
          </button>

          <button
            type="button"
            onClick={clearAll}
            disabled={notifications.length === 0}
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-red-200 bg-white px-4 py-2.5 text-sm font-semibold text-red-600 hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <Trash2 size={17} />
            Clear all
          </button>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <div className="flex items-center justify-between">
            <p className="text-sm text-slate-500">Total notifications</p>
            <Bell className="text-teal-700" size={20} />
          </div>
          <p className="mt-3 text-3xl font-bold text-[#10243B]">
            {notifications.length}
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <p className="text-sm text-slate-500">Unread notifications</p>
          <p className="mt-3 text-3xl font-bold text-amber-600">
            {unreadCount}
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <p className="text-sm text-slate-500">Read notifications</p>
          <p className="mt-3 text-3xl font-bold text-emerald-700">
            {notifications.length - unreadCount}
          </p>
        </div>
      </div>

      <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
        <div className="border-b border-slate-100 p-4 sm:p-5">
          <div className="flex flex-wrap gap-2">
            {filters.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setFilter(item)}
                className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                  filter === item
                    ? "bg-[#116B70] text-white"
                    : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                }`}
              >
                {item}
                {item === "Unread" && unreadCount > 0
                  ? ` (${unreadCount})`
                  : ""}
              </button>
            ))}
          </div>
        </div>

        <div className="divide-y divide-slate-100">
          {visibleNotifications.map((notification) => {
            const Icon = notification.icon;

            return (
              <div
                key={notification.id}
                className={`flex gap-3 p-4 transition sm:gap-4 sm:p-5 ${
                  notification.unread ? "bg-teal-50/50" : "bg-white"
                }`}
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#E8F4F3] text-[#116B70]">
                  <Icon size={21} />
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="text-sm font-semibold text-[#10243B]">
                      {notification.title}
                    </h3>
                    {notification.unread && (
                      <span className="h-2 w-2 rounded-full bg-teal-600" />
                    )}
                  </div>

                  <p className="mt-1 text-sm leading-6 text-slate-600">
                    {notification.message}
                  </p>

                  <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-2">
                    <span className="text-xs text-slate-400">
                      {notification.date}
                    </span>
                    <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs text-slate-600">
                      {notification.category}
                    </span>
                    <Link
                      href={notification.href}
                      onClick={() => markAsRead(notification.id)}
                      className="text-xs font-semibold text-teal-700 hover:text-teal-900"
                    >
                      View details
                    </Link>
                  </div>
                </div>

                {notification.unread && (
                  <button
                    type="button"
                    onClick={() => markAsRead(notification.id)}
                    aria-label={`Mark ${notification.title} as read`}
                    title="Mark as read"
                    className="h-9 shrink-0 rounded-lg px-2 text-xs font-medium text-slate-500 hover:bg-white hover:text-teal-700"
                  >
                    Mark read
                  </button>
                )}
              </div>
            );
          })}

          {visibleNotifications.length === 0 && (
            <div className="px-5 py-16 text-center">
              <Bell className="mx-auto text-slate-300" size={36} />
              <h3 className="mt-4 font-semibold text-[#10243B]">
                No notifications
              </h3>
              <p className="mt-2 text-sm text-slate-500">
                {notifications.length === 0
                  ? "Your notification list is empty."
                  : "There are no notifications in this category."}
              </p>
            </div>
          )}
        </div>
      </section>

      <p className="text-xs leading-5 text-slate-500">
        Demo notifications only. These messages are sample data and are not
        generated by a live hospital system.
      </p>
    </div>
  );
}
