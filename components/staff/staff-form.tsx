"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createModuleRecord } from "@/lib/module-records";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { NativeSelect } from "@/components/ui/native-select";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export default function StaffForm() {
  const router = useRouter();

  const [form, setForm] = useState({
    name: "",
    employeeId: "",
    role: "Staff Nurse",
    department: "Nursing",
    phone: "",
    email: "",
    joiningDate: "",
    shift: "Morning",
    employmentType: "Full-time",
    status: "ACTIVE",
  });
  const [saving, setSaving] = useState(false);

  function updateField(
    field: keyof typeof form,
    value: string,
  ) {
    setForm((current) => ({ ...current, [field]: value }));
  }

  async function handleSubmit() {
    if (
      !form.name.trim() ||
      !form.employeeId.trim() ||
      !form.phone.trim() ||
      !form.joiningDate
    ) {
      alert("Please fill in all required fields.");
      return;
    }

    if (!/^[6-9]\d{9}$/.test(form.phone)) {
      alert("Enter a valid 10-digit Indian mobile number.");
      return;
    }

    setSaving(true);
    try {
      await createModuleRecord("staff", {
        recordType: "staff",
        ...form,
      }, { title: form.name.trim(), status: form.status });
      alert("Staff member saved successfully.");
      router.push("/staff");
    } catch (error) {
      alert(error instanceof Error ? error.message : "Unable to save staff member.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Employee Information</CardTitle>
        </CardHeader>

        <CardContent className="grid gap-5 md:grid-cols-2">
          <Field label="Full Name *">
            <Input
              value={form.name}
              onChange={(e) => updateField("name", e.target.value)}
              placeholder="Enter employee name"
            />
          </Field>

          <Field label="Employee ID *">
            <Input
              value={form.employeeId}
              onChange={(e) =>
                updateField("employeeId", e.target.value)
              }
              placeholder="e.g. EMP-2026-007"
            />
          </Field>

          <Field label="Job Role *">
            <NativeSelect
              className="h-10 w-full rounded-md border border-slate-300 bg-white px-3 text-sm"
              value={form.role}
              onChange={(e) => updateField("role", e.target.value)}
            >
              <option>Staff Nurse</option>
              <option>Pharmacist</option>
              <option>Lab Technician</option>
              <option>Radiology Technician</option>
              <option>Receptionist</option>
              <option>Ward Assistant</option>
              <option>Store Officer</option>
              <option>Billing Executive</option>
              <option>Hospital Administrator</option>
              <option>Doctor</option>
              <option>Other</option>
            </NativeSelect>
          </Field>

          <Field label="Department *">
            <NativeSelect
              className="h-10 w-full rounded-md border border-slate-300 bg-white px-3 text-sm"
              value={form.department}
              onChange={(e) =>
                updateField("department", e.target.value)
              }
            >
              <option>Nursing</option>
              <option>Laboratory</option>
              <option>Pharmacy</option>
              <option>Radiology</option>
              <option>Front Office</option>
              <option>Patient Care</option>
              <option>Inventory</option>
              <option>Billing</option>
              <option>Administration</option>
              <option>Clinical Services</option>
              <option>Other</option>
            </NativeSelect>
          </Field>

          <Field label="Phone Number *">
            <Input
              type="tel"
              maxLength={10}
              value={form.phone}
              onChange={(e) => updateField("phone", e.target.value)}
              placeholder="10-digit mobile number"
            />
          </Field>

          <Field label="Email Address">
            <Input
              type="email"
              value={form.email}
              onChange={(e) => updateField("email", e.target.value)}
              placeholder="employee@hospital.com"
            />
          </Field>

          <Field label="Joining Date *">
            <Input
              type="date"
              value={form.joiningDate}
              onChange={(e) =>
                updateField("joiningDate", e.target.value)
              }
            />
          </Field>

          <Field label="Employment Type">
            <NativeSelect
              className="h-10 w-full rounded-md border border-slate-300 bg-white px-3 text-sm"
              value={form.employmentType}
              onChange={(e) =>
                updateField("employmentType", e.target.value)
              }
            >
              <option>Full-time</option>
              <option>Part-time</option>
              <option>Contract</option>
              <option>Temporary</option>
            </NativeSelect>
          </Field>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Shift & Employment Status</CardTitle>
        </CardHeader>

        <CardContent className="grid gap-5 md:grid-cols-2">
          <Field label="Assigned Shift">
            <NativeSelect
              className="h-10 w-full rounded-md border border-slate-300 bg-white px-3 text-sm"
              value={form.shift}
              onChange={(e) => updateField("shift", e.target.value)}
            >
              <option>Morning</option>
              <option>Evening</option>
              <option>Night</option>
              <option>General</option>
              <option>Rotational</option>
            </NativeSelect>
          </Field>

          <Field label="Employment Status">
            <NativeSelect
              className="h-10 w-full rounded-md border border-slate-300 bg-white px-3 text-sm"
              value={form.status}
              onChange={(e) => updateField("status", e.target.value)}
            >
              <option value="ACTIVE">Active</option>
              <option value="ON_LEAVE">On leave</option>
              <option value="INACTIVE">Inactive</option>
            </NativeSelect>
          </Field>
        </CardContent>
      </Card>

      <div className="flex justify-end gap-3">
        <Button
          variant="outline"
          onClick={() => router.push("/staff")}
        >
          Cancel
        </Button>

        <Button disabled={saving} onClick={handleSubmit}>
          {saving ? "Saving..." : "Save Staff Member"}
        </Button>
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
    <div className="space-y-2">
      <label className="block text-sm font-medium text-slate-700">
        {label}
      </label>
      {children}
    </div>
  );
}