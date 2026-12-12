
"use client";

import {
  useState,
  useSyncExternalStore,
  type FormEvent,
} from "react";
import {
  ArrowLeft,
  UserRound,
  Phone,
  MapPin,
  HeartPulse,
  ClipboardCheck,
  CheckCircle2,
  RotateCcw,
} from "lucide-react";
import Link from "next/link";

function getLocalDateSnapshot() {
  const now = new Date();
  return [
    now.getFullYear(),
    String(now.getMonth() + 1).padStart(2, "0"),
    String(now.getDate()).padStart(2, "0"),
  ].join("-");
}

function subscribeToLocalDateChange(onStoreChange: () => void) {
  const now = new Date();
  const nextMidnight = new Date(
    now.getFullYear(),
    now.getMonth(),
    now.getDate() + 1,
  ).getTime();
  const timeout = setTimeout(
    onStoreChange,
    Math.max(nextMidnight - now.getTime(), 1),
  );

  return () => clearTimeout(timeout);
}

export default function NewPatientRegistrationPage() {
  const [registered, setRegistered] = useState(false);
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    dob: "",
    gender: "",
    bloodGroup: "",
    phone: "",
    email: "",
    address: "",
    city: "",
    state: "",
    postalCode: "",
    emergencyName: "",
    emergencyRelationship: "",
    emergencyPhone: "",
    notes: "",
  });
  const today = useSyncExternalStore(
    subscribeToLocalDateChange,
    getLocalDateSnapshot,
    () => "",
  );

  function updateField(
    field: keyof typeof form,
    value: string
  ) {
    setForm((current) => ({ ...current, [field]: value }));
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setRegistered(true);
  }

  function resetForm() {
    setForm({
      firstName: "",
      lastName: "",
      dob: "",
      gender: "",
      bloodGroup: "",
      phone: "",
      email: "",
      address: "",
      city: "",
      state: "",
      postalCode: "",
      emergencyName: "",
      emergencyRelationship: "",
      emergencyPhone: "",
      notes: "",
    });
    setRegistered(false);
  }

  return (
    <div className="mx-auto p-4 sm:p-6 lg:p-8 space-y-6">
      <div>
        <Link
          href="/receptionist-portal"
          className="inline-flex items-center gap-2 text-sm font-medium text-slate-500 transition hover:text-teal-700"
        >
          <ArrowLeft size={16} />
          Back to Reception
        </Link>

        <div className="mt-4">
          <p className="text-sm font-medium text-teal-700">
            Receptionist Portal / Patients
          </p>
          <h1 className="mt-1 text-2xl font-bold tracking-tight text-slate-900">
            Patient Registration
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Register a new patient and capture their essential details.
          </p>
        </div>
      </div>

      {registered ? (
        <div className="rounded-2xl border border-emerald-200 bg-white p-8 text-center shadow-sm sm:p-12">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
            <CheckCircle2 size={34} />
          </div>

          <h2 className="mt-5 text-xl font-bold text-slate-900">
            Registration form completed
          </h2>

          <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-slate-500">
            The demo registration for{" "}
            <strong className="text-slate-800">
              {form.firstName} {form.lastName}
            </strong>{" "}
            has been completed locally. No patient record has been saved to a
            database or assigned a permanent UHID.
          </p>

          <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
            <button
              type="button"
              onClick={resetForm}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-teal-700 px-5 py-3 text-sm font-semibold text-white hover:bg-teal-800"
            >
              <UserRound size={17} />
              Register Another Patient
            </button>

            <Link
              href="/receptionist-portal"
              className="inline-flex items-center justify-center rounded-xl border border-slate-200 px-5 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-50"
            >
              Back to Dashboard
            </Link>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-6">
          <Section
            icon={<UserRound size={19} />}
            title="Personal Information"
            description="Enter the patient's basic demographic details."
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <Field label="First Name" required>
                <input
                  required
                  value={form.firstName}
                  onChange={(e) => updateField("firstName", e.target.value)}
                  placeholder="Enter first name"
                  autoComplete="given-name"
                  className={inputClass}
                />
              </Field>

              <Field label="Last Name" required>
                <input
                  required
                  value={form.lastName}
                  onChange={(e) => updateField("lastName", e.target.value)}
                  placeholder="Enter last name"
                  autoComplete="family-name"
                  className={inputClass}
                />
              </Field>

              <Field label="Date of Birth" required>
                <input
                  required
                  type="date"
                  max={today || undefined}
                  value={form.dob}
                  onChange={(e) => updateField("dob", e.target.value)}
                  className={inputClass}
                />
              </Field>

              <Field label="Gender" required>
                <select
                  required
                  value={form.gender}
                  onChange={(e) => updateField("gender", e.target.value)}
                  className={inputClass}
                >
                  <option value="">Select gender</option>
                  <option value="Female">Female</option>
                  <option value="Male">Male</option>
                  <option value="Other">Other</option>
                  <option value="Undisclosed">Prefer not to say</option>
                </select>
              </Field>

              <Field label="Blood Group">
                <select
                  value={form.bloodGroup}
                  onChange={(e) => updateField("bloodGroup", e.target.value)}
                  className={inputClass}
                >
                  <option value="">Select blood group</option>
                  {["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"].map(
                    (group) => (
                      <option key={group} value={group}>
                        {group}
                      </option>
                    )
                  )}
                  <option value="Unknown">Unknown</option>
                </select>
              </Field>
            </div>
          </Section>

          <Section
            icon={<Phone size={19} />}
            title="Contact Information"
            description="Add contact details for appointment communication."
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <Field label="Mobile Number" required>
                <input
                  required
                  type="tel"
                  pattern="[0-9+\-() ]{10,18}"
                  value={form.phone}
                  onChange={(e) => updateField("phone", e.target.value)}
                  placeholder="Enter mobile number"
                  autoComplete="tel"
                  className={inputClass}
                />
              </Field>

              <Field label="Email Address">
                <input
                  type="email"
                  value={form.email}
                  onChange={(e) => updateField("email", e.target.value)}
                  placeholder="patient@example.com"
                  autoComplete="email"
                  className={inputClass}
                />
              </Field>
            </div>
          </Section>

          <Section
            icon={<MapPin size={19} />}
            title="Residential Address"
            description="Capture the patient's current address."
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <Field label="Street Address" required>
                  <textarea
                    required
                    rows={2}
                    value={form.address}
                    onChange={(e) => updateField("address", e.target.value)}
                    placeholder="House number, street, area"
                    autoComplete="street-address"
                    className={`${inputClass} min-h-20 resize-y py-3`}
                  />
                </Field>
              </div>

              <Field label="City" required>
                <input
                  required
                  value={form.city}
                  onChange={(e) => updateField("city", e.target.value)}
                  placeholder="Enter city"
                  autoComplete="address-level2"
                  className={inputClass}
                />
              </Field>

              <Field label="State" required>
                <input
                  required
                  value={form.state}
                  onChange={(e) => updateField("state", e.target.value)}
                  placeholder="Enter state"
                  autoComplete="address-level1"
                  className={inputClass}
                />
              </Field>

              <Field label="Postal Code" required>
                <input
                  required
                  inputMode="numeric"
                  pattern="[0-9]{6}"
                  maxLength={6}
                  value={form.postalCode}
                  onChange={(e) =>
                    updateField(
                      "postalCode",
                      e.target.value.replace(/\D/g, "").slice(0, 6)
                    )
                  }
                  placeholder="6-digit PIN code"
                  autoComplete="postal-code"
                  className={inputClass}
                />
              </Field>
            </div>
          </Section>

          <Section
            icon={<HeartPulse size={19} />}
            title="Emergency Contact"
            description="Provide someone to contact in an emergency."
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <Field label="Contact Person" required>
                <input
                  required
                  value={form.emergencyName}
                  onChange={(e) =>
                    updateField("emergencyName", e.target.value)
                  }
                  placeholder="Full name"
                  className={inputClass}
                />
              </Field>

              <Field label="Relationship" required>
                <select
                  required
                  value={form.emergencyRelationship}
                  onChange={(e) =>
                    updateField("emergencyRelationship", e.target.value)
                  }
                  className={inputClass}
                >
                  <option value="">Select relationship</option>
                  {[
                    "Spouse",
                    "Parent",
                    "Child",
                    "Sibling",
                    "Relative",
                    "Friend",
                    "Other",
                  ].map((relationship) => (
                    <option key={relationship} value={relationship}>
                      {relationship}
                    </option>
                  ))}
                </select>
              </Field>

              <div className="sm:col-span-2">
                <Field label="Emergency Contact Number" required>
                  <input
                    required
                    type="tel"
                    pattern="[0-9+\-() ]{10,18}"
                    value={form.emergencyPhone}
                    onChange={(e) =>
                      updateField("emergencyPhone", e.target.value)
                    }
                    placeholder="Enter emergency contact number"
                    className={inputClass}
                  />
                </Field>
              </div>
            </div>
          </Section>

          <Section
            icon={<ClipboardCheck size={19} />}
            title="Additional Information"
            description="Optional notes for the registration desk."
          >
            <Field label="Registration Notes">
              <textarea
                rows={3}
                value={form.notes}
                onChange={(e) => updateField("notes", e.target.value)}
                placeholder="Enter relevant administrative notes..."
                className={`${inputClass} min-h-24 resize-y py-3`}
              />
            </Field>
          </Section>

          <div className="flex flex-col-reverse justify-end gap-3 sm:flex-row">
            <button
              type="button"
              onClick={resetForm}
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 px-5 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
            >
              <RotateCcw size={16} />
              Reset Form
            </button>

            <button
              type="submit"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-teal-700 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-teal-800"
            >
              <ClipboardCheck size={17} />
              Complete Registration
            </button>
          </div>
        </form>
      )}
    </div>
  );
}

const inputClass =
  "w-full rounded-xl border border-slate-200 bg-white px-3.5 py-3 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-teal-600 focus:ring-2 focus:ring-teal-100";

function Section({
  icon,
  title,
  description,
  children,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
  children: React.ReactNode;
}) {
  return (
    <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
      <div className="flex items-start gap-3 border-b border-slate-100 px-5 py-4 sm:px-6">
        <div className="rounded-xl bg-teal-50 p-2.5 text-teal-700">
          {icon}
        </div>
        <div>
          <h2 className="font-semibold text-slate-900">{title}</h2>
          <p className="mt-1 text-sm text-slate-500">{description}</p>
        </div>
      </div>

      <div className="p-5 sm:p-6">{children}</div>
    </section>
  );
}

function Field({
  label,
  required = false,
  children,
}: {
  label: string;
  required?: boolean;
  children: React.ReactNode;
}) {
  return (
    <label className="block space-y-2">
      <span className="block text-sm font-medium text-slate-700">
        {label}
        {required && <span className="ml-1 text-rose-500">*</span>}
      </span>
      {children}
    </label>
  );
}
