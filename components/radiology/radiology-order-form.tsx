"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { NativeSelect } from "@/components/ui/native-select";
import { Textarea } from "@/components/ui/textarea";
import { createModuleRecord } from "@/lib/module-records";

const studies = [
  "Chest X-Ray",
  "X-Ray Knee",
  "X-Ray Hip",
  "CT Chest",
  "CT Head",
  "CT Abdomen",
  "MRI Brain",
  "MRI Spine",
  "MRI Hip",
  "Ultrasound Abdomen",
  "Ultrasound Pelvis",
  "Echocardiogram",
];

const modalities = [
  "X-Ray",
  "CT",
  "MRI",
  "Ultrasound",
  "Mammography",
  "Echocardiography",
];

export default function RadiologyOrderForm() {
  const router = useRouter();

  const [patientId, setPatientId] = useState(
    "HOSP-2026-000124",
  );

  const [patientName, setPatientName] = useState(
    "Rajesh Kumar",
  );

  const [study, setStudy] = useState("Chest X-Ray");

  const [modality, setModality] = useState("X-Ray");

  const [priority, setPriority] = useState("NORMAL");

  const [clinicalNotes, setClinicalNotes] = useState("");
  const [doctor, setDoctor] = useState("Dr Arjun Mehta");
  const [requestedDate, setRequestedDate] = useState("");
  const [saving, setSaving] = useState(false);

  const submitOrder = async () => {
    if (!patientId.trim() || !patientName.trim()) {
      alert("Patient ID and name are required.");
      return;
    }
    setSaving(true);
    try {
      const orderNumber = `RAD-${Date.now()}`;
      await createModuleRecord("radiology", {
        recordType: "radiologyOrder",
        orderNumber,
        patientId: patientId.trim(),
        patientName: patientName.trim(),
        doctor,
        study,
        modality,
        priority,
        requestedDate,
        clinicalNotes: clinicalNotes.trim(),
        orderedAt: new Date().toISOString(),
        status: "ORDERED",
      }, { title: orderNumber, status: "ORDERED" });
      alert("Radiology order created successfully.");
      router.push("/radiology");
    } catch (error) {
      alert(error instanceof Error ? error.message : "Unable to create radiology order.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="rounded-xl border border-slate-200 bg-white p-6">
        <h2 className="text-lg font-semibold text-slate-900">
          Patient Information
        </h2>

        <div className="mt-5 grid gap-4 md:grid-cols-3">
          <div>
            <label className="mb-1.5 block text-sm font-medium text-slate-700">
              Patient ID
            </label>

            <Input
              className="input"
              value={patientId}
              onChange={(e) => setPatientId(e.target.value)}
            />
          </div>

          <div>
            <label className="mb-1.5 block text-sm font-medium text-slate-700">
              Patient Name
            </label>

            <Input
              className="input"
              value={patientName}
              onChange={(e) => setPatientName(e.target.value)}
            />
          </div>

          <div>
            <label className="mb-1.5 block text-sm font-medium text-slate-700">
              Doctor
            </label>

            <Input
              className="input"
              value={doctor}
              onChange={(event) => setDoctor(event.target.value)}
            />
          </div>
        </div>
      </div>

      <div className="rounded-xl border border-slate-200 bg-white p-6">
        <h2 className="text-lg font-semibold text-slate-900">
          Imaging Request
        </h2>

        <div className="mt-5 grid gap-4 md:grid-cols-2">
          <div>
            <label className="mb-1.5 block text-sm font-medium text-slate-700">
              Study
            </label>

            <NativeSelect
              className="input"
              value={study}
              onChange={(e) => setStudy(e.target.value)}
            >
              {studies.map((item) => (
                <option key={item}>{item}</option>
              ))}
            </NativeSelect>
          </div>

          <div>
            <label className="mb-1.5 block text-sm font-medium text-slate-700">
              Modality
            </label>

            <NativeSelect
              className="input"
              value={modality}
              onChange={(e) => setModality(e.target.value)}
            >
              {modalities.map((item) => (
                <option key={item}>{item}</option>
              ))}
            </NativeSelect>
          </div>

          <div>
            <label className="mb-1.5 block text-sm font-medium text-slate-700">
              Priority
            </label>

            <NativeSelect
              className="input"
              value={priority}
              onChange={(e) => setPriority(e.target.value)}
            >
              <option value="NORMAL">Normal</option>
              <option value="URGENT">Urgent</option>
            </NativeSelect>
          </div>

          <div>
            <label className="mb-1.5 block text-sm font-medium text-slate-700">
              Requested Date
            </label>

            <Input
              type="date"
              className="input"
              value={requestedDate}
              onChange={(event) => setRequestedDate(event.target.value)}
            />
          </div>
        </div>

        <div className="mt-4">
          <label className="mb-1.5 block text-sm font-medium text-slate-700">
            Clinical Notes
          </label>

          <Textarea
            className="input min-h-28 resize-none"
            value={clinicalNotes}
            onChange={(e) => setClinicalNotes(e.target.value)}
            placeholder="Enter clinical indication or relevant history..."
          />
        </div>
      </div>

      <div className="flex justify-end gap-3">
        <Button
          onClick={() => router.push("/radiology")}
          variant="outline"
          className="h-10 px-5 text-sm font-medium"
        >
          Cancel
        </Button>

        <Button
          disabled={saving}
          onClick={submitOrder}
          className="h-10 px-5 text-sm font-medium"
        >
          {saving ? "Saving Order..." : "Create Radiology Order"}
        </Button>
      </div>
    </div>
  );
}