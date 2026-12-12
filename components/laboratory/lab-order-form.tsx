"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { TestTube } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { NativeSelect } from "@/components/ui/native-select";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "../ui/checkbox";
import { createModuleRecord } from "@/lib/module-records";

type LabOrderFormValues = {
  patientId: string;
  doctor: string;
  department: string;
  priority: string;
  clinicalNotes: string;
  tests: string[];
};

const testCatalog = [
  "Complete Blood Count (CBC)",
  "Blood Glucose",
  "HbA1c",
  "Lipid Profile",
  "Liver Function Test",
  "Kidney Function Test",
  "CRP",
  "Troponin-I",
  "Thyroid Profile",
  "Urine Routine",
];

export default function LabOrderForm() {
  const router = useRouter();
  const [saving, setSaving] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LabOrderFormValues>({
    defaultValues: {
      patientId: "HOSP-2026-000124",
      priority: "NORMAL",
      tests: [],
    },
  });

  async function onSubmit(data: LabOrderFormValues) {
    setSaving(true);
    try {
      // This callback runs only after the user submits the form.
      // eslint-disable-next-line react-hooks/purity -- not called during render
      const orderNumber = `LAB-${Date.now()}`;
      await createModuleRecord("laboratory", {
        recordType: "labOrder",
        orderNumber,
        patientId: data.patientId.trim(),
        doctor: data.doctor,
        department: data.department,
        priority: data.priority,
        clinicalNotes: data.clinicalNotes,
        tests: data.tests,
        orderedAt: new Date().toISOString(),
        status: "ORDERED",
      }, { title: orderNumber, status: "ORDERED" });
      alert("Laboratory order created successfully.");
      router.push("/laboratory");
    } catch (error) {
      alert(error instanceof Error ? error.message : "Unable to create laboratory order.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      {/* Patient */}
      <section className="rounded-xl border border-slate-200 bg-white p-6">
        <h2 className="text-lg font-semibold text-slate-900">
          Patient & Ordering Doctor
        </h2>

        <div className="mt-5 grid gap-5 md:grid-cols-2">
          <Field
            label="Patient UHID"
            error={errors.patientId?.message}
          >
            <Input
              {...register("patientId", {
                required: "Patient UHID is required",
              })}
              className="input"
              placeholder="HOSP-2026-000124"
            />
          </Field>

          <Field label="Ordering Doctor">
            <NativeSelect {...register("doctor")} className="input">
              <option value="">Select Doctor</option>
              <option>Dr. Arjun Mehta</option>
              <option>Dr. Priya Rao</option>
              <option>Dr. Rohan Shah</option>
              <option>Dr. Kavya Menon</option>
            </NativeSelect>
          </Field>

          <Field label="Department">
            <NativeSelect {...register("department")} className="input">
              <option value="">Select Department</option>
              <option>Cardiology</option>
              <option>General Medicine</option>
              <option>Orthopaedics</option>
              <option>Emergency</option>
            </NativeSelect>
          </Field>

          <Field label="Priority">
            <NativeSelect {...register("priority")} className="input">
              <option value="NORMAL">Normal</option>
              <option value="URGENT">Urgent</option>
            </NativeSelect>
          </Field>
        </div>
      </section>

      {/* Tests */}
      <section className="rounded-xl border border-slate-200 bg-white p-6">
        <div className="flex items-center gap-2">
          <TestTube size={19} className="text-slate-600" />

          <h2 className="text-lg font-semibold text-slate-900">
            Select Investigations
          </h2>
        </div>

        <div className="mt-5 grid gap-3 sm:grid-cols-2">
          {testCatalog.map((test) => (
            <label
              key={test}
              className="flex cursor-pointer items-center gap-3 rounded-lg border border-slate-200 p-4 hover:bg-slate-50"
            >
              <Checkbox
                type="checkbox"
                value={test}
                {...register("tests", {
                  required: "Select at least one test",
                })}
                className="h-4 w-4"
              />

              <span className="text-sm text-slate-700">
                {test}
              </span>
            </label>
          ))}
        </div>

        {errors.tests && (
          <p className="mt-3 text-xs text-red-600">
            {errors.tests.message}
          </p>
        )}
      </section>

      {/* Notes */}
      <section className="rounded-xl border border-slate-200 bg-white p-6">
        <h2 className="text-lg font-semibold text-slate-900">
          Clinical Notes
        </h2>

        <Textarea
          {...register("clinicalNotes")}
          className="input mt-4 min-h-32"
          placeholder="Enter relevant clinical information..."
        />
      </section>

      <div className="flex justify-end gap-3">
        <Button
          type="button"
          onClick={() => router.push("/laboratory")}
          variant="outline"
          className="h-10 px-5 text-sm font-medium"
        >
          Cancel
        </Button>

        <Button
          type="submit"
          disabled={saving}
          className="h-10 px-5 text-sm font-medium"
        >
          {saving ? "Saving Order..." : "Create Lab Order"}
        </Button>
      </div>
    </form>
  );
}

function Field({
  label,
  error,
  children,
}: {
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label className="text-sm font-medium text-slate-700">
        {label}
      </label>

      <div className="mt-2">{children}</div>

      {error && (
        <p className="mt-1 text-xs text-red-600">{error}</p>
      )}
    </div>
  );
}