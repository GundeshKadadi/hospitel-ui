"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { NativeSelect } from "@/components/ui/native-select";
import { Textarea } from "@/components/ui/textarea";
import { createModuleRecord } from "@/lib/module-records";

export default function SurgeryForm() {
  const router = useRouter();

  const [form, setForm] = useState({
    patientId: "HOSP-2026-000124",
    patientName: "Rajesh Kumar",
    surgeon: "",
    department: "",
    procedure: "",
    otRoom: "",
    surgeryDate: "",
    surgeryTime: "",
    duration: "",
    priority: "NORMAL",
    anesthesiaType: "",
    clinicalNotes: "",
  });

  const [preOpChecks, setPreOpChecks] = useState({
    consent: false,
    anesthesiaClearance: false,
    labReports: false,
    imagingReports: false,
    bloodAvailability: false,
  });
  const [saving, setSaving] = useState(false);

  const updateField = (
    field: string,
    value: string,
  ) => {
    setForm((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();

    if (
      !form.patientId ||
      !form.surgeon ||
      !form.department ||
      !form.procedure ||
      !form.otRoom ||
      !form.surgeryDate ||
      !form.surgeryTime
    ) {
      alert("Please fill all required fields.");
      return;
    }

    setSaving(true);
    try {
      const surgeryNumber = `OT-${Date.now()}`;
      await createModuleRecord("ot", {
        recordType: "surgery",
        surgeryNumber,
        ...form,
        scheduledDate: form.surgeryDate,
        scheduledTime: form.surgeryTime,
        preOpChecks,
        status: "SCHEDULED",
      }, { title: surgeryNumber, status: "SCHEDULED" });
      alert("Surgery scheduled successfully.");
      router.push("/ot");
    } catch (error) {
      alert(error instanceof Error ? error.message : "Unable to schedule surgery.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-6"
    >
      <div className="rounded-xl border border-slate-200 bg-white p-6">
        <h2 className="text-lg font-semibold text-slate-900">
          Patient Information
        </h2>

        <div className="mt-5 grid gap-5 md:grid-cols-2">
          <div>
            <label className="mb-2 block text-sm font-medium text-slate-700">
              Patient ID
            </label>

            <Input
              value={form.patientId}
              onChange={(e) =>
                updateField("patientId", e.target.value)
              }
              className="input"
              placeholder="HOSP-2026-000124"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-slate-700">
              Patient Name
            </label>

            <Input
              value={form.patientName}
              readOnly
              className="input bg-slate-50"
            />
          </div>
        </div>
      </div>

      <div className="rounded-xl border border-slate-200 bg-white p-6">
        <h2 className="text-lg font-semibold text-slate-900">
          Surgery Details
        </h2>

        <div className="mt-5 grid gap-5 md:grid-cols-2">
          <div>
            <label className="mb-2 block text-sm font-medium text-slate-700">
              Surgeon
            </label>

            <NativeSelect
              value={form.surgeon}
              onChange={(e) =>
                updateField("surgeon", e.target.value)
              }
              className="input"
            >
              <option value="">Select surgeon</option>
              <option>Dr Arjun Mehta</option>
              <option>Dr Rohan Shah</option>
              <option>Dr Kavya Rao</option>
              <option>Dr Neeraj Singh</option>
            </NativeSelect>
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-slate-700">
              Department
            </label>

            <NativeSelect
              value={form.department}
              onChange={(e) =>
                updateField("department", e.target.value)
              }
              className="input"
            >
              <option value="">Select department</option>
              <option>Cardiology</option>
              <option>Orthopaedics</option>
              <option>General Surgery</option>
              <option>Neurosurgery</option>
              <option>Urology</option>
              <option>ENT</option>
            </NativeSelect>
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-slate-700">
              Procedure
            </label>

            <NativeSelect
              value={form.procedure}
              onChange={(e) =>
                updateField("procedure", e.target.value)
              }
              className="input"
            >
              <option value="">Select procedure</option>
              <option>Coronary Angioplasty</option>
              <option>Hip Replacement</option>
              <option>Knee Replacement</option>
              <option>Knee Arthroscopy</option>
              <option>Laparoscopic Cholecystectomy</option>
              <option>Appendectomy</option>
              <option>Hernia Repair</option>
              <option>Spinal Surgery</option>
            </NativeSelect>
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-slate-700">
              OT Room
            </label>

            <NativeSelect
              value={form.otRoom}
              onChange={(e) =>
                updateField("otRoom", e.target.value)
              }
              className="input"
            >
              <option value="">Select OT room</option>
              <option>OT-01</option>
              <option>OT-02</option>
              <option>OT-03</option>
              <option>OT-04</option>
            </NativeSelect>
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-slate-700">
              Surgery Date
            </label>

            <Input
              type="date"
              value={form.surgeryDate}
              onChange={(e) =>
                updateField(
                  "surgeryDate",
                  e.target.value,
                )
              }
              className="input"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-slate-700">
              Surgery Time
            </label>

            <Input
              type="time"
              value={form.surgeryTime}
              onChange={(e) =>
                updateField(
                  "surgeryTime",
                  e.target.value,
                )
              }
              className="input"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-slate-700">
              Expected Duration
            </label>

            <NativeSelect
              value={form.duration}
              onChange={(e) =>
                updateField("duration", e.target.value)
              }
              className="input"
            >
              <option value="">Select duration</option>
              <option>30 minutes</option>
              <option>1 hour</option>
              <option>1.5 hours</option>
              <option>2 hours</option>
              <option>2.5 hours</option>
              <option>3 hours</option>
              <option>4 hours</option>
              <option>More than 4 hours</option>
            </NativeSelect>
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-slate-700">
              Priority
            </label>

            <NativeSelect
              value={form.priority}
              onChange={(e) =>
                updateField("priority", e.target.value)
              }
              className="input"
            >
              <option value="NORMAL">Normal</option>
              <option value="URGENT">Urgent</option>
            </NativeSelect>
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-slate-700">
              Anesthesia Type
            </label>

            <NativeSelect
              value={form.anesthesiaType}
              onChange={(e) =>
                updateField(
                  "anesthesiaType",
                  e.target.value,
                )
              }
              className="input"
            >
              <option value="">Select anesthesia</option>
              <option>General Anesthesia</option>
              <option>Regional Anesthesia</option>
              <option>Spinal Anesthesia</option>
              <option>Local Anesthesia</option>
              <option>Sedation</option>
            </NativeSelect>
          </div>
        </div>
      </div>

      <div className="rounded-xl border border-slate-200 bg-white p-6">
        <h2 className="text-lg font-semibold text-slate-900">
          Pre-Operative Checklist
        </h2>

        <div className="mt-5 space-y-4">
          {[
            ["consent", "Patient consent completed"],
            [
              "anesthesiaClearance",
              "Anesthesia clearance completed",
            ],
            ["labReports", "Required laboratory reports available"],
            [
              "imagingReports",
              "Required imaging reports available",
            ],
            [
              "bloodAvailability",
              "Blood availability confirmed",
            ],
          ].map(([key, label]) => (
            <label
              key={key}
              className="flex cursor-pointer items-center gap-3"
            >
              <Checkbox
                checked={
                  preOpChecks[
                    key as keyof typeof preOpChecks
                  ]
                }
                onChange={(e) =>
                  setPreOpChecks((prev) => ({
                    ...prev,
                    [key]: e.target.checked,
                  }))
                }
              />

              <span className="text-sm text-slate-700">
                {label}
              </span>
            </label>
          ))}
        </div>
      </div>

      <div className="rounded-xl border border-slate-200 bg-white p-6">
        <h2 className="text-lg font-semibold text-slate-900">
          Clinical Notes
        </h2>

        <Textarea
          value={form.clinicalNotes}
          onChange={(e) =>
            updateField(
              "clinicalNotes",
              e.target.value,
            )
          }
          rows={4}
          className="input mt-4"
          placeholder="Enter relevant pre-operative notes..."
        />
      </div>

      <div className="flex justify-end gap-3">
        <Button
          type="button"
          onClick={() => router.push("/ot")}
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
          {saving ? "Saving Schedule..." : "Schedule Surgery"}
        </Button>
      </div>
    </form>
  );
}