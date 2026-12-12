
"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { NativeSelect } from "@/components/ui/native-select";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { createModuleRecord, listModuleRecords, updateModuleRecord } from "@/lib/module-records";

const initialSettings = {
  hospitalName: "CityCare Multispeciality Hospital",
  registrationNumber: "HOSP-REG-2026-001",
  email: "admin@citycare.example",
  phone: "9876543210",
  address: "MG Road",
  city: "Bengaluru",
  state: "Karnataka",
  pincode: "560001",
  timezone: "Asia/Kolkata",
  currency: "INR",
  dateFormat: "DD/MM/YYYY",
  appointmentDuration: "15",
  appointmentPrefix: "APT",
  patientPrefix: "UHID",
  workingDays: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
  emergencyEnabled: true,
  pharmacyEnabled: true,
  laboratoryEnabled: true,
  insuranceEnabled: true,
};

const weekdays = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday",
];

export function HospitalSettingsForm() {
  const [settings, setSettings] = useState(initialSettings);
  const [savedMessage, setSavedMessage] = useState("");
  const [recordId, setRecordId] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    let isCurrent = true;
    void listModuleRecords<Record<string, unknown>>("settings")
      .then((records) => {
        const record = records.find((item) => item.data.recordType === "hospitalSettings");
        if (record && isCurrent) {
          setRecordId(record.id);
          setSettings((current) => ({ ...current, ...record.data } as typeof current));
        }
      })
      .catch((error: unknown) => {
        console.error("Loading hospital settings failed:", error);
      });
    return () => {
      isCurrent = false;
    };
  }, []);

  function updateField(
    field: keyof typeof initialSettings,
    value: string | boolean | string[]
  ) {
    setSettings((current) => ({ ...current, [field]: value }));
    setSavedMessage("");
  }

  function toggleDay(day: string) {
    const updated = settings.workingDays.includes(day)
      ? settings.workingDays.filter((item) => item !== day)
      : [...settings.workingDays, day];

    updateField("workingDays", updated);
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (
      !settings.hospitalName.trim() ||
      !settings.email.trim() ||
      !settings.phone.trim()
    ) {
      setSavedMessage("Hospital name, email, and phone are required.");
      return;
    }

    setSaving(true);
    try {
      const data = { ...settings, recordType: "hospitalSettings" };
      const saved = recordId
        ? await updateModuleRecord("settings", recordId, { data })
        : await createModuleRecord("settings", data, {
            title: "Hospital configuration",
            status: "ACTIVE",
          });
      setRecordId(saved.id);
      setSavedMessage("Hospital settings saved.");
    } catch (error) {
      setSavedMessage(error instanceof Error ? error.message : "Unable to save settings.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Hospital Profile</CardTitle>
          <CardDescription>
            Basic identity and contact information.
          </CardDescription>
        </CardHeader>

        <CardContent className="grid gap-4 sm:grid-cols-2">
          <Field label="Hospital Name *">
            <Input
              value={settings.hospitalName}
              onChange={(e) => updateField("hospitalName", e.target.value)}
              required
            />
          </Field>

          <Field label="Registration Number">
            <Input
              value={settings.registrationNumber}
              onChange={(e) => updateField("registrationNumber", e.target.value)}
            />
          </Field>

          <Field label="Official Email *">
            <Input
              type="email"
              value={settings.email}
              onChange={(e) => updateField("email", e.target.value)}
              required
            />
          </Field>

          <Field label="Contact Number *">
            <Input
              type="tel"
              value={settings.phone}
              onChange={(e) => updateField("phone", e.target.value)}
              required
            />
          </Field>

          <Field label="Address">
            <Input
              value={settings.address}
              onChange={(e) => updateField("address", e.target.value)}
            />
          </Field>

          <Field label="City">
            <Input
              value={settings.city}
              onChange={(e) => updateField("city", e.target.value)}
            />
          </Field>

          <Field label="State">
            <Input
              value={settings.state}
              onChange={(e) => updateField("state", e.target.value)}
            />
          </Field>

          <Field label="PIN Code">
            <Input
              value={settings.pincode}
              onChange={(e) => updateField("pincode", e.target.value)}
            />
          </Field>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Regional Preferences</CardTitle>
          <CardDescription>
            Set how dates, currency, and time are displayed.
          </CardDescription>
        </CardHeader>

        <CardContent className="grid gap-4 sm:grid-cols-2">
          <Field label="Timezone">
            <NativeSelect
              className="h-10 w-full rounded-md border border-input bg-background px-3 text-sm"
              value={settings.timezone}
              onChange={(e) => updateField("timezone", e.target.value)}
            >
              <option value="Asia/Kolkata">India Standard Time</option>
              <option value="Asia/Dubai">Gulf Standard Time</option>
              <option value="UTC">UTC</option>
              <option value="America/New_York">Eastern Time</option>
            </NativeSelect>
          </Field>

          <Field label="Currency">
            <NativeSelect
              className="h-10 w-full rounded-md border border-input bg-background px-3 text-sm"
              value={settings.currency}
              onChange={(e) => updateField("currency", e.target.value)}
            >
              <option value="INR">INR — Indian Rupee</option>
              <option value="USD">USD — US Dollar</option>
              <option value="AED">AED — UAE Dirham</option>
            </NativeSelect>
          </Field>

          <Field label="Date Format">
            <NativeSelect
              className="h-10 w-full rounded-md border border-input bg-background px-3 text-sm"
              value={settings.dateFormat}
              onChange={(e) => updateField("dateFormat", e.target.value)}
            >
              <option value="DD/MM/YYYY">DD/MM/YYYY</option>
              <option value="MM/DD/YYYY">MM/DD/YYYY</option>
              <option value="YYYY-MM-DD">YYYY-MM-DD</option>
            </NativeSelect>
          </Field>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Operational Preferences</CardTitle>
          <CardDescription>
            Configure appointment defaults and identifier prefixes.
          </CardDescription>
        </CardHeader>

        <CardContent className="grid gap-4 sm:grid-cols-2">
          <Field label="Default Appointment Duration (minutes)">
            <Input
              type="number"
              min="5"
              max="240"
              value={settings.appointmentDuration}
              onChange={(e) =>
                updateField("appointmentDuration", e.target.value)
              }
            />
          </Field>

          <Field label="Appointment Number Prefix">
            <Input
              value={settings.appointmentPrefix}
              onChange={(e) =>
                updateField("appointmentPrefix", e.target.value.toUpperCase())
              }
            />
          </Field>

          <Field label="Patient ID Prefix">
            <Input
              value={settings.patientPrefix}
              onChange={(e) =>
                updateField("patientPrefix", e.target.value.toUpperCase())
              }
            />
          </Field>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Working Days</CardTitle>
          <CardDescription>
            Select the standard administrative working days. Clinical and
            emergency services may operate outside this schedule.
          </CardDescription>
        </CardHeader>

        <CardContent className="flex flex-wrap gap-3">
          {weekdays.map((day) => (
            <label
              key={day}
              className="flex items-center gap-2 rounded-md border px-3 py-2 text-sm"
            >
              <Checkbox
                checked={settings.workingDays.includes(day)}
                onChange={() => toggleDay(day)}
              />
              {day}
            </label>
          ))}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Module Availability</CardTitle>
          <CardDescription>
            Stored configuration flags. API authorization remains enforced server-side.
          </CardDescription>
        </CardHeader>

        <CardContent className="space-y-4">
          <ToggleRow
            label="Emergency Department"
            checked={settings.emergencyEnabled}
            onChange={(checked) => updateField("emergencyEnabled", checked)}
          />
          <ToggleRow
            label="Pharmacy"
            checked={settings.pharmacyEnabled}
            onChange={(checked) => updateField("pharmacyEnabled", checked)}
          />
          <ToggleRow
            label="Laboratory"
            checked={settings.laboratoryEnabled}
            onChange={(checked) => updateField("laboratoryEnabled", checked)}
          />
          <ToggleRow
            label="Insurance & TPA"
            checked={settings.insuranceEnabled}
            onChange={(checked) => updateField("insuranceEnabled", checked)}
          />
        </CardContent>
      </Card>

      {savedMessage && (
        <p role="status" className="text-sm text-muted-foreground">
          {savedMessage}
        </p>
      )}

      <div className="flex justify-end">
        <Button type="submit" disabled={saving}>
          {saving ? "Saving..." : "Save Settings"}
        </Button>
      </div>
    </form>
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
    <div className="space-y-2">
      <label className="text-sm font-medium">{label}</label>
      {children}
    </div>
  );
}

function ToggleRow({
  label,
  checked,
  onChange,
}: {
  label: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
}) {
  return (
    <label className="flex cursor-pointer items-center justify-between gap-4">
      <span className="text-sm font-medium">{label}</span>
      <Checkbox
        checked={checked}
        onChange={(event) => onChange(event.target.checked)}
      />
    </label>
  );
}