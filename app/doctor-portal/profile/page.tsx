
"use client";

import { useState } from "react";
import {
  Activity,
  BadgeCheck,
  CalendarDays,
  CheckCircle2,
  Clock3,
  Mail,
  MapPin,
  Phone,
  Save,
  ShieldCheck,
  Stethoscope,
  UserRound,
} from "lucide-react";

const inputClass =
  "w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-teal-600 focus:ring-2 focus:ring-teal-100";

const initialProfile = {
  fullName: "Dr. Priya Rao",
  employeeId: "DOC-2026-001",
  specialization: "General Medicine",
  department: "Outpatient Department",
  qualification: "MBBS, MD",
  experience: "8",
  email: "priya.rao@example.com",
  phone: "+91 90000 00000",
  room: "Consultation Room 04",
  bio: "General Medicine doctor profile for the Hospital OS UI demonstration.",
};

const initialHours = [
  { day: "Monday", start: "09:00", end: "17:00", enabled: true },
  { day: "Tuesday", start: "09:00", end: "17:00", enabled: true },
  { day: "Wednesday", start: "09:00", end: "17:00", enabled: true },
  { day: "Thursday", start: "09:00", end: "17:00", enabled: true },
  { day: "Friday", start: "09:00", end: "17:00", enabled: true },
  { day: "Saturday", start: "09:00", end: "13:00", enabled: true },
  { day: "Sunday", start: "09:00", end: "13:00", enabled: false },
];

export default function DoctorProfilePage() {
  const [profile, setProfile] = useState(initialProfile);
  const [hours, setHours] = useState(initialHours);
  const [notice, setNotice] = useState("");

  function updateProfile(
    field: keyof typeof initialProfile,
    value: string
  ) {
    setProfile((current) => ({ ...current, [field]: value }));
    setNotice("");
  }

  function updateHours(
    index: number,
    field: "start" | "end" | "enabled",
    value: string | boolean
  ) {
    setHours((current) =>
      current.map((item, i) =>
        i === index ? { ...item, [field]: value } : item
      )
    );
    setNotice("");
  }

  function saveProfile(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setNotice(
      "Profile changes saved in this demo session. They are not stored on a server."
    );
  }

  return (
    <div className="min-h-screen bg-slate-50/70">
      <div className="mx-auto max-w-7xl space-y-6">
        {/* Page heading */}
        <div>
          <div className="mb-2 flex items-center gap-2 text-sm text-slate-500">
            <span>Doctor Portal</span>
            <span>/</span>
            <span className="text-teal-700">My Profile</span>
          </div>

          <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            My Profile
          </h1>

          <p className="mt-1 text-sm text-slate-500">
            View and update your professional profile and availability.
          </p>
        </div>

        {notice && (
          <div
            role="status"
            className="flex items-start gap-3 rounded-xl border border-teal-200 bg-teal-50 p-4 text-sm text-teal-800"
          >
            <CheckCircle2 size={19} className="mt-0.5 shrink-0" />
            <span>{notice}</span>
          </div>
        )}

        {/* Profile hero */}
        <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="h-28 bg-gradient-to-r from-[#10243B] via-[#154A5A] to-[#116B70] sm:h-36" />

          <div className="px-5 pb-6 sm:px-7">
            <div className="-mt-12 flex flex-col gap-4 sm:-mt-14 sm:flex-row sm:items-end sm:justify-between">
              <div className="flex items-end gap-4">
                <div className="flex h-24 w-24 shrink-0 items-center justify-center rounded-2xl border-4 border-white bg-teal-50 text-3xl font-bold text-teal-800 shadow-sm sm:h-28 sm:w-28">
                  PR
                </div>

                <div className="pb-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <h2 className="text-xl font-bold text-slate-900 sm:text-2xl">
                      {profile.fullName}
                    </h2>
                    <BadgeCheck size={20} className="text-teal-700" />
                  </div>
                  <p className="mt-1 text-sm text-slate-500">
                    {profile.specialization}
                  </p>
                  <p className="mt-1 text-xs font-medium text-slate-400">
                    Employee ID: {profile.employeeId}
                  </p>
                </div>
              </div>

              <span className="inline-flex w-fit items-center gap-2 rounded-full bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-700 ring-1 ring-emerald-200">
                <span className="h-2 w-2 rounded-full bg-emerald-500" />
                Active profile · Demo
              </span>
            </div>

            <div className="mt-6 grid gap-4 border-t border-slate-100 pt-5 sm:grid-cols-2 xl:grid-cols-4">
              <div className="flex items-start gap-3">
                <div className="rounded-xl bg-blue-50 p-2.5 text-blue-700">
                  <Stethoscope size={19} />
                </div>
                <div>
                  <p className="text-xs text-slate-500">Department</p>
                  <p className="mt-1 text-sm font-semibold text-slate-800">
                    {profile.department}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="rounded-xl bg-violet-50 p-2.5 text-violet-700">
                  <ShieldCheck size={19} />
                </div>
                <div>
                  <p className="text-xs text-slate-500">Qualification</p>
                  <p className="mt-1 text-sm font-semibold text-slate-800">
                    {profile.qualification}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="rounded-xl bg-amber-50 p-2.5 text-amber-700">
                  <Activity size={19} />
                </div>
                <div>
                  <p className="text-xs text-slate-500">Experience</p>
                  <p className="mt-1 text-sm font-semibold text-slate-800">
                    {profile.experience || "0"} years
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="rounded-xl bg-teal-50 p-2.5 text-teal-700">
                  <MapPin size={19} />
                </div>
                <div>
                  <p className="text-xs text-slate-500">Consultation room</p>
                  <p className="mt-1 text-sm font-semibold text-slate-800">
                    {profile.room}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <form onSubmit={saveProfile} className="space-y-6">
          {/* Personal and professional information */}
          <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
            <div className="mb-6 flex items-center gap-3">
              <div className="rounded-xl bg-teal-50 p-2.5 text-teal-700">
                <UserRound size={20} />
              </div>
              <div>
                <h2 className="font-bold text-slate-900">
                  Professional information
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                  Basic identity and professional details.
                </p>
              </div>
            </div>

            <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
              <label className="space-y-1.5">
                <span className="text-sm font-medium text-slate-700">
                  Full name
                </span>
                <input
                  required
                  value={profile.fullName}
                  onChange={(e) => updateProfile("fullName", e.target.value)}
                  className={inputClass}
                />
              </label>

              <label className="space-y-1.5">
                <span className="text-sm font-medium text-slate-700">
                  Employee ID
                </span>
                <input
                  value={profile.employeeId}
                  readOnly
                  className={`${inputClass} cursor-not-allowed bg-slate-50 text-slate-500`}
                />
              </label>

              <label className="space-y-1.5">
                <span className="text-sm font-medium text-slate-700">
                  Specialization
                </span>
                <input
                  required
                  value={profile.specialization}
                  onChange={(e) =>
                    updateProfile("specialization", e.target.value)
                  }
                  className={inputClass}
                />
              </label>

              <label className="space-y-1.5">
                <span className="text-sm font-medium text-slate-700">
                  Department
                </span>
                <input
                  required
                  value={profile.department}
                  onChange={(e) => updateProfile("department", e.target.value)}
                  className={inputClass}
                />
              </label>

              <label className="space-y-1.5">
                <span className="text-sm font-medium text-slate-700">
                  Qualifications
                </span>
                <input
                  required
                  value={profile.qualification}
                  onChange={(e) =>
                    updateProfile("qualification", e.target.value)
                  }
                  className={inputClass}
                />
              </label>

              <label className="space-y-1.5">
                <span className="text-sm font-medium text-slate-700">
                  Years of experience
                </span>
                <input
                  type="number"
                  min="0"
                  max="70"
                  value={profile.experience}
                  onChange={(e) => updateProfile("experience", e.target.value)}
                  className={inputClass}
                />
              </label>

              <label className="space-y-1.5 xl:col-span-3">
                <span className="text-sm font-medium text-slate-700">
                  About
                </span>
                <textarea
                  rows={3}
                  value={profile.bio}
                  onChange={(e) => updateProfile("bio", e.target.value)}
                  className={inputClass}
                />
              </label>
            </div>
          </section>

          {/* Contact information */}
          <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
            <div className="mb-6 flex items-center gap-3">
              <div className="rounded-xl bg-blue-50 p-2.5 text-blue-700">
                <Mail size={20} />
              </div>
              <div>
                <h2 className="font-bold text-slate-900">
                  Contact information
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                  Contact details shown here are fictional demo data.
                </p>
              </div>
            </div>

            <div className="grid gap-5 md:grid-cols-2">
              <label className="space-y-1.5">
                <span className="flex items-center gap-2 text-sm font-medium text-slate-700">
                  <Mail size={15} className="text-slate-400" />
                  Email address
                </span>
                <input
                  type="email"
                  required
                  value={profile.email}
                  onChange={(e) => updateProfile("email", e.target.value)}
                  className={inputClass}
                />
              </label>

              <label className="space-y-1.5">
                <span className="flex items-center gap-2 text-sm font-medium text-slate-700">
                  <Phone size={15} className="text-slate-400" />
                  Phone number
                </span>
                <input
                  type="tel"
                  value={profile.phone}
                  onChange={(e) => updateProfile("phone", e.target.value)}
                  className={inputClass}
                />
              </label>

              <label className="space-y-1.5 md:col-span-2">
                <span className="flex items-center gap-2 text-sm font-medium text-slate-700">
                  <MapPin size={15} className="text-slate-400" />
                  Consultation location
                </span>
                <input
                  value={profile.room}
                  onChange={(e) => updateProfile("room", e.target.value)}
                  className={inputClass}
                />
              </label>
            </div>
          </section>

          {/* Working hours */}
          <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
            <div className="mb-6 flex items-center gap-3">
              <div className="rounded-xl bg-amber-50 p-2.5 text-amber-700">
                <CalendarDays size={20} />
              </div>
              <div>
                <h2 className="font-bold text-slate-900">
                  Working hours
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                  Configure demo availability for each day.
                </p>
              </div>
            </div>

            <div className="space-y-3">
              {hours.map((item, index) => (
                <div
                  key={item.day}
                  className={`grid items-center gap-3 rounded-xl border p-3 sm:grid-cols-[1fr_1fr_1fr] ${
                    item.enabled
                      ? "border-slate-200 bg-white"
                      : "border-slate-100 bg-slate-50"
                  }`}
                >
                  <label className="flex items-center gap-3">
                    <input
                      type="checkbox"
                      checked={item.enabled}
                      onChange={(e) =>
                        updateHours(index, "enabled", e.target.checked)
                      }
                      className="h-4 w-4 accent-teal-700"
                    />
                    <span
                      className={`text-sm font-semibold ${
                        item.enabled ? "text-slate-800" : "text-slate-400"
                      }`}
                    >
                      {item.day}
                    </span>
                  </label>

                  <label className="space-y-1">
                    <span className="text-xs text-slate-500">Start time</span>
                    <input
                      type="time"
                      disabled={!item.enabled}
                      value={item.start}
                      onChange={(e) =>
                        updateHours(index, "start", e.target.value)
                      }
                      className={`${inputClass} disabled:cursor-not-allowed disabled:bg-slate-100 disabled:text-slate-400`}
                    />
                  </label>

                  <label className="space-y-1">
                    <span className="text-xs text-slate-500">End time</span>
                    <input
                      type="time"
                      disabled={!item.enabled}
                      value={item.end}
                      onChange={(e) =>
                        updateHours(index, "end", e.target.value)
                      }
                      className={`${inputClass} disabled:cursor-not-allowed disabled:bg-slate-100 disabled:text-slate-400`}
                    />
                  </label>
                </div>
              ))}
            </div>

            <div className="mt-4 flex items-center gap-2 text-xs text-slate-500">
              <Clock3 size={15} />
              These hours are local demo settings and do not update the booking
              calendar.
            </div>
          </section>

          {/* Save */}
          <div className="flex flex-col-reverse justify-end gap-3 sm:flex-row">
            <button
              type="button"
              onClick={() => {
                setProfile(initialProfile);
                setHours(initialHours);
                setNotice("");
              }}
              className="rounded-xl border border-slate-200 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50"
            >
              Reset changes
            </button>

            <button
              type="submit"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#116B70] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#0d5559]"
            >
              <Save size={17} />
              Save profile
            </button>
          </div>
        </form>

        <p className="text-center text-xs text-slate-400">
          Hospital OS · Doctor Portal · UI demonstration only
        </p>
      </div>
    </div>
  );
}
