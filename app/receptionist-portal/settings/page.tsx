
"use client";

import { useState } from "react";
import {
  Settings,
  UserRound,
  Bell,
  Monitor,
  Building2,
  Clock3,
  Save,
  RotateCcw,
  CheckCircle2,
  ShieldCheck,
} from "lucide-react";

export default function ReceptionistSettingsPage() {
  const [profile, setProfile] = useState({
    name: "Reception Staff",
    employeeId: "REC-001",
    email: "reception@citycare.example",
    phone: "",
    department: "General Medicine",
    shift: "Morning",
  });

  const [preferences, setPreferences] = useState({
    appointmentReminders: true,
    queueAlerts: true,
    paymentNotifications: true,
    emailNotifications: false,
    compactTable: false,
    showWaitingTime: true,
    confirmBeforeCancel: true,
  });

  const [notice, setNotice] = useState("");

  function updateProfile(
    field: keyof typeof profile,
    value: string
  ) {
    setProfile((current) => ({ ...current, [field]: value }));
  }

  function togglePreference(field: keyof typeof preferences) {
    setPreferences((current) => ({
      ...current,
      [field]: !current[field],
    }));
  }

  function handleSave() {
    setNotice("Settings saved in this page's current session.");
  }

  function resetSettings() {
    setProfile({
      name: "Reception Staff",
      employeeId: "REC-001",
      email: "reception@citycare.example",
      phone: "",
      department: "General Medicine",
      shift: "Morning",
    });

    setPreferences({
      appointmentReminders: true,
      queueAlerts: true,
      paymentNotifications: true,
      emailNotifications: false,
      compactTable: false,
      showWaitingTime: true,
      confirmBeforeCancel: true,
    });

    setNotice("Settings reset to their demo defaults.");
  }

  return (
    <div className="mx-auto space-y-6 p-4 sm:p-6 lg:p-8">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <p className="text-sm font-medium text-teal-700">
            Receptionist Portal
          </p>
          <h1 className="mt-1 flex items-center gap-2 text-2xl font-bold tracking-tight text-slate-900">
            <Settings size={25} />
            Reception Settings
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Configure desk preferences and your receptionist profile.
          </p>
        </div>

        <span className="inline-flex w-fit items-center gap-2 rounded-full bg-amber-50 px-3 py-1.5 text-xs font-semibold text-amber-700">
          <ShieldCheck size={15} />
          Demo configuration
        </span>
      </div>

      {notice && (
        <div
          role="status"
          className="flex items-center justify-between gap-3 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800"
        >
          <span className="flex items-center gap-2">
            <CheckCircle2 size={17} />
            {notice}
          </span>
          <button
            type="button"
            onClick={() => setNotice("")}
            className="font-semibold hover:underline"
          >
            Dismiss
          </button>
        </div>
      )}

      <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <SectionHeader
          icon={<UserRound size={19} />}
          title="Staff Profile"
          description="Basic details associated with the reception desk account."
        />

        <div className="grid gap-5 p-5 sm:grid-cols-2 sm:p-6">
          <Field label="Full Name">
            <input
              value={profile.name}
              onChange={(e) => updateProfile("name", e.target.value)}
              className={inputClass}
              placeholder="Enter your name"
            />
          </Field>

          <Field label="Employee ID">
            <input
              value={profile.employeeId}
              readOnly
              className={`${inputClass} cursor-not-allowed bg-slate-50 text-slate-500`}
            />
          </Field>

          <Field label="Work Email">
            <input
              type="email"
              value={profile.email}
              onChange={(e) => updateProfile("email", e.target.value)}
              className={inputClass}
              placeholder="name@hospital.example"
            />
          </Field>

          <Field label="Contact Number">
            <input
              type="tel"
              value={profile.phone}
              onChange={(e) => updateProfile("phone", e.target.value)}
              className={inputClass}
              placeholder="Enter contact number"
            />
          </Field>

          <Field label="Default Department">
            <select
              value={profile.department}
              onChange={(e) => updateProfile("department", e.target.value)}
              className={inputClass}
            >
              {[
                "General Medicine",
                "Cardiology",
                "Dermatology",
                "Orthopedics",
                "Pediatrics",
                "All Departments",
              ].map((department) => (
                <option key={department} value={department}>
                  {department}
                </option>
              ))}
            </select>
          </Field>

          <Field label="Assigned Shift">
            <select
              value={profile.shift}
              onChange={(e) => updateProfile("shift", e.target.value)}
              className={inputClass}
            >
              <option value="Morning">Morning · 7 AM–3 PM</option>
              <option value="Evening">Evening · 3 PM–11 PM</option>
              <option value="Night">Night · 11 PM–7 AM</option>
              <option value="General">General · 9 AM–6 PM</option>
            </select>
          </Field>
        </div>
      </section>

      <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <SectionHeader
          icon={<Bell size={19} />}
          title="Notifications"
          description="Choose which desk alerts you want displayed."
        />

        <div className="divide-y divide-slate-100 px-5 sm:px-6">
          <PreferenceRow
            title="Appointment reminders"
            description="Show reminders for upcoming appointments."
            checked={preferences.appointmentReminders}
            onChange={() => togglePreference("appointmentReminders")}
          />

          <PreferenceRow
            title="Queue alerts"
            description="Notify the desk when patients are waiting."
            checked={preferences.queueAlerts}
            onChange={() => togglePreference("queueAlerts")}
          />

          <PreferenceRow
            title="Payment notifications"
            description="Display updates when payment status changes."
            checked={preferences.paymentNotifications}
            onChange={() => togglePreference("paymentNotifications")}
          />

          <PreferenceRow
            title="Email notifications"
            description="Enable email notification preference in the interface."
            checked={preferences.emailNotifications}
            onChange={() => togglePreference("emailNotifications")}
          />
        </div>
      </section>

      <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <SectionHeader
          icon={<Monitor size={19} />}
          title="Desk Display"
          description="Adjust how information appears on your workstation."
        />

        <div className="divide-y divide-slate-100 px-5 sm:px-6">
          <PreferenceRow
            title="Compact tables"
            description="Use denser rows to show more records on screen."
            checked={preferences.compactTable}
            onChange={() => togglePreference("compactTable")}
          />

          <PreferenceRow
            title="Show patient waiting time"
            description="Display elapsed waiting time on queue screens."
            checked={preferences.showWaitingTime}
            onChange={() => togglePreference("showWaitingTime")}
          />

          <PreferenceRow
            title="Confirm before cancelling"
            description="Request confirmation before a cancellation action."
            checked={preferences.confirmBeforeCancel}
            onChange={() => togglePreference("confirmBeforeCancel")}
          />
        </div>
      </section>

      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
        <div className="flex items-start gap-3">
          <div className="rounded-xl bg-teal-50 p-2.5 text-teal-700">
            <Building2 size={20} />
          </div>
          <div>
            <h2 className="font-semibold text-slate-900">
              Reception Desk Information
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Reference details for this demo workspace.
            </p>
          </div>
        </div>

        <div className="mt-5 grid gap-4 sm:grid-cols-3">
          <InfoCard label="Hospital" value="CityCare Hospital" />
          <InfoCard label="Branch" value="Main Branch" />
          <InfoCard label="Workspace" value="Reception" />
        </div>

        <div className="mt-4 flex items-start gap-2 rounded-xl bg-slate-50 p-3 text-xs leading-5 text-slate-500">
          <Clock3 size={15} className="mt-0.5 shrink-0" />
          Shift timings and branch details are illustrative. Actual assignments
          should come from the hospital&apos;s authorized configuration.
        </div>
      </section>

      <div className="flex flex-col-reverse justify-end gap-3 sm:flex-row">
        <button
          type="button"
          onClick={resetSettings}
          className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-50"
        >
          <RotateCcw size={16} />
          Reset Defaults
        </button>

        <button
          type="button"
          onClick={handleSave}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-teal-700 px-5 py-3 text-sm font-semibold text-white shadow-sm hover:bg-teal-800"
        >
          <Save size={17} />
          Save Settings
        </button>
      </div>

      <p className="text-xs text-slate-400">
        Settings are held in local page state only. They are not persisted and
        do not yet change notification delivery or other portal behavior.
      </p>
    </div>
  );
}

const inputClass =
  "h-11 w-full rounded-xl border border-slate-200 bg-white px-3.5 text-sm text-slate-800 outline-none transition focus:border-teal-600 focus:ring-2 focus:ring-teal-100";

function SectionHeader({
  icon,
  title,
  description,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
}) {
  return (
    <div className="flex items-start gap-3 border-b border-slate-100 px-5 py-4 sm:px-6">
      <div className="rounded-xl bg-teal-50 p-2.5 text-teal-700">
        {icon}
      </div>
      <div>
        <h2 className="font-semibold text-slate-900">{title}</h2>
        <p className="mt-1 text-sm text-slate-500">{description}</p>
      </div>
    </div>
  );
}

function Field({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <label className="block space-y-2">
      <span className="text-sm font-medium text-slate-700">{label}</span>
      {children}
    </label>
  );
}

function PreferenceRow({
  title,
  description,
  checked,
  onChange,
}: {
  title: string;
  description: string;
  checked: boolean;
  onChange: () => void;
}) {
  return (
    <div className="flex items-center justify-between gap-4 py-4">
      <div>
        <p className="text-sm font-medium text-slate-800">{title}</p>
        <p className="mt-1 text-sm text-slate-500">{description}</p>
      </div>

      <button
        type="button"
        role="switch"
        aria-checked={checked}
        aria-label={title}
        onClick={onChange}
        className={`relative h-6 w-11 shrink-0 rounded-full transition ${
          checked ? "bg-teal-700" : "bg-slate-300"
        }`}
      >
        <span
          className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow-sm transition-all ${
            checked ? "left-[22px]" : "left-0.5"
          }`}
        />
      </button>
    </div>
  );
}

function InfoCard({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  return (
    <div className="rounded-xl border border-slate-200 p-4">
      <p className="text-xs font-medium uppercase tracking-wide text-slate-500">
        {label}
      </p>
      <p className="mt-2 text-sm font-semibold text-slate-900">{value}</p>
    </div>
  );
}
