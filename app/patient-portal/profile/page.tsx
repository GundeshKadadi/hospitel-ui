"use client";

import { useEffect, useState } from "react";
import {
  UserRound,
  Mail,
  Phone,
  MapPin,
  CalendarDays,
  Save,
  ShieldCheck,
} from "lucide-react";
import { toast } from "sonner";
import { apiRequest } from "@/lib/api";

type PatientProfile = {
  fullName: string;
  email: string;
  phone: string;
  dateOfBirth: string;
  gender: string;
  bloodGroup: string;
  address: string;
  emergencyContact: string;
};

export default function PatientProfilePage() {
  const [profile, setProfile] = useState<PatientProfile>({
    fullName: "",
    email: "",
    phone: "",
    dateOfBirth: "",
    gender: "",
    bloodGroup: "",
    address: "",
    emergencyContact: "",
  });
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    let active = true;
    void apiRequest<{ data: { patient: {
      firstName: string;
      lastName: string;
      email: string | null;
      phone: string | null;
      dateOfBirth: string | null;
      gender: string | null;
      bloodGroup: string | null;
      address: string | null;
      emergencyContact: string | null;
    } } }>("/portal/patient/overview")
      .then(({ data }) => {
        if (!active) return;
        const patient = data.patient;
        setProfile({
          fullName: `${patient.firstName} ${patient.lastName}`.trim(),
          email: patient.email ?? "",
          phone: patient.phone ?? "",
          dateOfBirth: patient.dateOfBirth?.slice(0, 10) ?? "",
          gender: patient.gender ?? "",
          bloodGroup: patient.bloodGroup ?? "",
          address: patient.address ?? "",
          emergencyContact: patient.emergencyContact ?? "",
        });
      })
      .catch((reason: unknown) => {
        if (active) toast.error(reason instanceof Error ? reason.message : "Unable to load your profile.");
      })
      .finally(() => {
        if (active) setLoaded(true);
      });
    return () => {
      active = false;
    };
  }, []);

  function handleChange(
    field: keyof PatientProfile,
    value: string
  ) {
    setProfile((current) => ({
      ...current,
      [field]: value,
    }));
  }

  async function handleSave() {
    try {
      await apiRequest("/portal/patient/profile", {
        method: "PATCH",
        body: {
          phone: profile.phone,
          address: profile.address,
          emergencyContact: profile.emergencyContact,
        },
      });
      toast.success("Profile updated successfully.");
    } catch (reason) {
      toast.error(reason instanceof Error ? reason.message : "Unable to save profile.");
    }
  }

  if (!loaded) {
    return (
      <div className="p-6 text-sm text-slate-500">
        Loading profile...
      </div>
    );
  }

  const fields: {
    label: string;
    key: keyof PatientProfile;
    type?: string;
  }[] = [
    { label: "Full Name", key: "fullName" },
    { label: "Email Address", key: "email", type: "email" },
    { label: "Phone Number", key: "phone", type: "tel" },
    { label: "Date of Birth", key: "dateOfBirth", type: "date" },
    { label: "Emergency Contact", key: "emergencyContact", type: "tel" },
  ];

  return (
    <div className="mx-auto space-y-6">
      <div>
        <p className="text-sm font-medium text-teal-700">
          Patient Portal
        </p>
        <h1 className="mt-1 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
          My Profile
        </h1>
        <p className="mt-2 text-sm text-slate-500">
          Manage your personal information and contact details.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-[280px_1fr]">
        <section className="h-fit rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex flex-col items-center text-center">
            <div className="flex h-24 w-24 items-center justify-center rounded-full bg-teal-50 text-teal-700">
              <UserRound size={42} />
            </div>

            <h2 className="mt-4 text-lg font-semibold text-slate-900">
              {profile.fullName || "Patient Name"}
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              Patient ID: HOSP-2026-000124
            </p>

            <span className="mt-3 inline-flex items-center gap-1 rounded-full bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-700">
              <ShieldCheck size={14} />
              Active Patient
            </span>
          </div>

          <div className="mt-6 space-y-4 border-t border-slate-100 pt-5">
            <div className="flex items-start gap-3">
              <Mail size={17} className="mt-0.5 text-slate-400" />
              <div className="min-w-0">
                <p className="text-xs text-slate-500">Email</p>
                <p className="break-all text-sm font-medium text-slate-700">
                  {profile.email}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Phone size={17} className="mt-0.5 text-slate-400" />
              <div>
                <p className="text-xs text-slate-500">Phone</p>
                <p className="text-sm font-medium text-slate-700">
                  {profile.phone}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <MapPin size={17} className="mt-0.5 text-slate-400" />
              <div>
                <p className="text-xs text-slate-500">Address</p>
                <p className="text-sm font-medium text-slate-700">
                  {profile.address || "Not provided"}
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7">
          <div className="mb-6">
            <h2 className="text-lg font-semibold text-slate-900">
              Personal Information
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Update your details below.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            {fields.map((field) => (
              <div key={field.key}>
                <label
                  htmlFor={field.key}
                  className="mb-2 block text-sm font-medium text-slate-700"
                >
                  {field.label}
                </label>

                <input
                  id={field.key}
                  type={field.type ?? "text"}
                  value={profile[field.key]}
                  readOnly={["fullName", "email", "dateOfBirth"].includes(field.key)}
                  onChange={(event) =>
                    handleChange(field.key, event.target.value)
                  }
                  className="h-11 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm text-slate-900 outline-none transition focus:border-teal-600 focus:ring-2 focus:ring-teal-100"
                />
              </div>
            ))}

            <div>
              <label
                htmlFor="gender"
                className="mb-2 block text-sm font-medium text-slate-700"
              >
                Gender
              </label>
              <select
                id="gender"
                value={profile.gender}
                disabled
                onChange={(event) =>
                  handleChange("gender", event.target.value)
                }
                className="h-11 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm outline-none focus:border-teal-600 focus:ring-2 focus:ring-teal-100"
              >
                <option value="">Select gender</option>
                <option value="Male">Male</option>
                <option value="Female">Female</option>
                <option value="Other">Other</option>
                <option value="Prefer not to say">
                  Prefer not to say
                </option>
              </select>
            </div>

            <div>
              <label
                htmlFor="bloodGroup"
                className="mb-2 block text-sm font-medium text-slate-700"
              >
                Blood Group
              </label>
              <select
                id="bloodGroup"
                value={profile.bloodGroup}
                disabled
                onChange={(event) =>
                  handleChange("bloodGroup", event.target.value)
                }
                className="h-11 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm outline-none focus:border-teal-600 focus:ring-2 focus:ring-teal-100"
              >
                <option value="">Select blood group</option>
                {["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"].map(
                  (group) => (
                    <option key={group} value={group}>
                      {group}
                    </option>
                  )
                )}
              </select>
            </div>

            <div className="sm:col-span-2">
              <label
                htmlFor="address"
                className="mb-2 block text-sm font-medium text-slate-700"
              >
                Residential Address
              </label>
              <textarea
                id="address"
                rows={3}
                value={profile.address}
                onChange={(event) =>
                  handleChange("address", event.target.value)
                }
                className="w-full rounded-lg border border-slate-200 bg-white px-3 py-3 text-sm outline-none focus:border-teal-600 focus:ring-2 focus:ring-teal-100"
              />
            </div>
          </div>

          <div className="mt-7 flex justify-end border-t border-slate-100 pt-5">
            <button
              type="button"
              onClick={handleSave}
              className="inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-[#116B70] px-5 text-sm font-semibold text-white transition hover:bg-[#0D5559] focus:outline-none focus:ring-2 focus:ring-teal-500 focus:ring-offset-2"
            >
              <Save size={17} />
              Save Changes
            </button>
          </div>
        </section>
      </div>

      <div className="flex items-start gap-3 rounded-xl border border-blue-100 bg-blue-50 p-4">
        <CalendarDays
          size={19}
          className="mt-0.5 shrink-0 text-blue-700"
        />
        <p className="text-sm leading-6 text-blue-900">Your contact changes are saved to your patient record. Identity and medical-history fields are managed by hospital staff.</p>
      </div>
    </div>
  );
}