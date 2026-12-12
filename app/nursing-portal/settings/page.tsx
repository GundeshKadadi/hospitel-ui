
"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Bell,
  Check,
  ChevronRight,
  Clock3,
  Monitor,
  Save,
  ShieldCheck,
  UserRound,
  Users,
} from "lucide-react";

export default function NursingSettingsPage() {
  const [name, setName] = useState("Nurse Staff");
  const [employeeId, setEmployeeId] = useState("NUR-0018");
  const [department, setDepartment] = useState("General Ward");
  const [shift, setShift] = useState("Day Shift");
  const [language, setLanguage] = useState("English");
  const [density, setDensity] = useState("Comfortable");
  const [notifications, setNotifications] = useState({
    assignedPatients: true,
    pendingTasks: true,
    shiftHandover: true,
    wardAnnouncements: false,
  });
  const [message, setMessage] = useState("");

  function saveSettings() {
    setMessage(
      "Settings saved in the current page state. Connect an API to persist them."
    );
  }

  function resetSettings() {
    setName("Nurse Staff");
    setEmployeeId("NUR-0018");
    setDepartment("General Ward");
    setShift("Day Shift");
    setLanguage("English");
    setDensity("Comfortable");
    setNotifications({
      assignedPatients: true,
      pendingTasks: true,
      shiftHandover: true,
      wardAnnouncements: false,
    });
    setMessage("Settings restored to the demo defaults.");
  }

  return (
    <div className="space-y-7">
      <section>
        <div className="mb-2 flex items-center gap-2 text-sm text-slate-500">
          <Link href="/nursing-portal" className="hover:text-teal-700">
            Nursing Portal
          </Link>
          <ChevronRight size={15} />
          <span className="text-teal-700">Settings</span>
        </div>

        <h1 className="text-2xl font-bold tracking-tight text-[#10243B] sm:text-3xl">
          Nursing Settings
        </h1>
        <p className="mt-2 text-sm text-slate-500">
          Manage your demo profile, shift preferences, and portal notifications.
        </p>
      </section>

      <div className="flex items-start gap-3 rounded-xl border border-blue-100 bg-blue-50 p-4">
        <ShieldCheck size={20} className="mt-0.5 shrink-0 text-blue-700" />
        <p className="text-sm leading-5 text-blue-800">
          <strong>Prototype mode:</strong> these settings are stored only in
          the current page state. They are not saved to a database or used to
          change real staff permissions.
        </p>
      </div>

      {message && (
        <div className="flex items-start gap-3 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-800">
          <Check size={18} className="mt-0.5 shrink-0" />
          <span>{message}</span>
          <button
            type="button"
            onClick={() => setMessage("")}
            className="ml-auto shrink-0 font-semibold underline"
          >
            Dismiss
          </button>
        </div>
      )}

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-[1fr_1fr]">
        <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="flex items-center gap-3 border-b border-slate-100 p-5 sm:p-6">
            <div className="rounded-xl bg-teal-50 p-3 text-teal-700">
              <UserRound size={21} />
            </div>
            <div>
              <h2 className="font-bold text-[#10243B]">Staff Profile</h2>
              <p className="mt-1 text-xs text-slate-500">
                Basic profile details for this demo.
              </p>
            </div>
          </div>

          <div className="space-y-5 p-5 sm:p-6">
            <label className="block space-y-2 text-sm font-medium text-slate-700">
              Display Name
              <input
                value={name}
                onChange={(event) => setName(event.target.value)}
                placeholder="Enter display name"
                className="w-full rounded-xl border border-slate-200 px-3 py-2.5 font-normal outline-none focus:border-teal-600"
              />
            </label>

            <label className="block space-y-2 text-sm font-medium text-slate-700">
              Employee ID
              <input
                value={employeeId}
                onChange={(event) => setEmployeeId(event.target.value)}
                placeholder="Enter employee ID"
                className="w-full rounded-xl border border-slate-200 px-3 py-2.5 font-normal outline-none focus:border-teal-600"
              />
            </label>

            <label className="block space-y-2 text-sm font-medium text-slate-700">
              Department
              <select
                value={department}
                onChange={(event) => setDepartment(event.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 font-normal outline-none focus:border-teal-600"
              >
                <option>General Ward</option>
                <option>Cardiology</option>
                <option>Emergency</option>
                <option>Intensive Care Unit</option>
                <option>Pediatrics</option>
                <option>Post-operative Care</option>
              </select>
            </label>

            <div className="rounded-xl bg-slate-50 p-4">
              <div className="flex items-center gap-2 text-sm font-semibold text-[#10243B]">
                <Users size={17} className="text-teal-700" />
                Portal Role
              </div>
              <p className="mt-2 text-sm text-slate-600">Nursing Staff</p>
              <p className="mt-1 text-xs text-slate-500">
                Role changes must be managed by an authorized administrator
                in a production system.
              </p>
            </div>
          </div>
        </section>

        <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="flex items-center gap-3 border-b border-slate-100 p-5 sm:p-6">
            <div className="rounded-xl bg-violet-50 p-3 text-violet-700">
              <Clock3 size={21} />
            </div>
            <div>
              <h2 className="font-bold text-[#10243B]">Shift Preferences</h2>
              <p className="mt-1 text-xs text-slate-500">
                Choose your preferred shift display.
              </p>
            </div>
          </div>

          <div className="space-y-5 p-5 sm:p-6">
            <label className="block space-y-2 text-sm font-medium text-slate-700">
              Default Shift
              <select
                value={shift}
                onChange={(event) => setShift(event.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 font-normal outline-none focus:border-teal-600"
              >
                <option>Day Shift</option>
                <option>Evening Shift</option>
                <option>Night Shift</option>
                <option>Rotating Shift</option>
              </select>
            </label>

            <label className="block space-y-2 text-sm font-medium text-slate-700">
              Display Language
              <select
                value={language}
                onChange={(event) => setLanguage(event.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 font-normal outline-none focus:border-teal-600"
              >
                <option>English</option>
                <option>Hindi</option>
                <option>Kannada</option>
                <option>Telugu</option>
              </select>
              <span className="block text-xs font-normal text-slate-500">
                This preference is illustrative; translations are not yet
                connected.
              </span>
            </label>

            <div>
              <p className="mb-3 text-sm font-medium text-slate-700">
                Page Density
              </p>
              <div className="grid grid-cols-2 gap-3">
                {["Comfortable", "Compact"].map((option) => (
                  <button
                    type="button"
                    key={option}
                    onClick={() => setDensity(option)}
                    className={`rounded-xl border p-4 text-left transition ${
                      density === option
                        ? "border-teal-600 bg-teal-50 text-teal-800"
                        : "border-slate-200 text-slate-600 hover:bg-slate-50"
                    }`}
                  >
                    <Monitor size={19} className="mb-3" />
                    <p className="text-sm font-semibold">{option}</p>
                    <p className="mt-1 text-xs opacity-75">
                      {option === "Compact"
                        ? "Less spacing"
                        : "More breathing room"}
                    </p>
                  </button>
                ))}
              </div>
              <p className="mt-2 text-xs text-slate-500">
                Density selection is a saved preference preview; it does not
                currently change the portal layout.
              </p>
            </div>
          </div>
        </section>
      </div>

      <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="flex items-center gap-3 border-b border-slate-100 p-5 sm:p-6">
          <div className="rounded-xl bg-amber-50 p-3 text-amber-700">
            <Bell size={21} />
          </div>
          <div>
            <h2 className="font-bold text-[#10243B]">Notification Preferences</h2>
            <p className="mt-1 text-xs text-slate-500">
              Choose which demo alerts you want enabled.
            </p>
          </div>
        </div>

        <div className="divide-y divide-slate-100">
          {[
            {
              key: "assignedPatients" as const,
              title: "Patient assignment updates",
              description: "Changes to your assigned patient list.",
            },
            {
              key: "pendingTasks" as const,
              title: "Pending nursing tasks",
              description: "Reminders for outstanding task items.",
            },
            {
              key: "shiftHandover" as const,
              title: "Shift handover reminders",
              description: "Reminders to review handover information.",
            },
            {
              key: "wardAnnouncements" as const,
              title: "Ward announcements",
              description: "General ward updates and notices.",
            },
          ].map((item) => (
            <div
              key={item.key}
              className="flex items-center justify-between gap-4 p-5 sm:px-6"
            >
              <div>
                <p className="text-sm font-semibold text-[#10243B]">
                  {item.title}
                </p>
                <p className="mt-1 text-xs leading-5 text-slate-500">
                  {item.description}
                </p>
              </div>

              <button
                type="button"
                role="switch"
                aria-checked={notifications[item.key]}
                aria-label={item.title}
                onClick={() => {
                  setNotifications((current) => ({
                    ...current,
                    [item.key]: !current[item.key],
                  }));
                  setMessage("");
                }}
                className={`relative h-6 w-11 shrink-0 rounded-full transition ${
                  notifications[item.key] ? "bg-teal-700" : "bg-slate-300"
                }`}
              >
                <span
                  className={`absolute top-1 size-4 rounded-full bg-white shadow-sm transition-all ${
                    notifications[item.key] ? "left-6" : "left-1"
                  }`}
                />
              </button>
            </div>
          ))}
        </div>
      </section>

      <div className="flex flex-col-reverse justify-between gap-3 sm:flex-row sm:items-center">
        <button
          type="button"
          onClick={resetSettings}
          className="rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-600 hover:bg-slate-50"
        >
          Reset to Defaults
        </button>

        <button
          type="button"
          onClick={saveSettings}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#116B70] px-5 py-3 text-sm font-semibold text-white hover:bg-[#0d5559]"
        >
          <Save size={17} />
          Save Preferences
        </button>
      </div>

      <div className="flex items-start gap-3 rounded-xl border border-slate-200 bg-white p-4">
        <ShieldCheck size={19} className="mt-0.5 shrink-0 text-slate-500" />
        <div>
          <p className="text-sm font-semibold text-[#10243B]">
            Account security
          </p>
          <p className="mt-1 text-xs leading-5 text-slate-500">
            Authentication, session management, access controls, and audit
            logging will be implemented with the backend and role-based access
            system.
          </p>
        </div>
      </div>
    </div>
  );
}
