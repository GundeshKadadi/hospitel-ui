"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { Textarea } from "@/components/ui/textarea";
import { apiUrl } from "@/lib/api";

export default function DischargeForm() {
  const router = useRouter();

  const [patientId, setPatientId] = useState("");
  const [patientName, setPatientName] = useState("");
  const [reason, setReason] = useState("");
  const [notes, setNotes] = useState("");

  const [medicalClearance, setMedicalClearance] = useState(false);
  const [dischargeSummary, setDischargeSummary] = useState(false);
  const [pharmacyClearance, setPharmacyClearance] = useState(false);
  const [billingClearance, setBillingClearance] = useState(false);
  const [insuranceClearance, setInsuranceClearance] = useState(false);
  const [nursingClearance, setNursingClearance] = useState(false);

  async function handleSubmit() {
    if (!patientId || !patientName || !reason) {
      alert("Please fill the required fields.");
      return;
    }

    try {
      const admissionsResponse = await fetch(apiUrl("/admissions"), {
        cache: "no-store",
        credentials: "include",
      });
      const admissionsResult = await admissionsResponse.json();
      if (!admissionsResponse.ok || !admissionsResult.success) {
        throw new Error(admissionsResult.message || "Unable to load active admissions.");
      }

      const admission = admissionsResult.data.find(
        (item: { status: string; patient: { patientNumber: string } }) =>
          item.patient.patientNumber.toLowerCase() === patientId.trim().toLowerCase() &&
          ["ADMITTED", "DISCHARGE_PENDING"].includes(item.status),
      );
      if (!admission) {
        throw new Error("No active admission was found for this patient ID.");
      }

      const response = await fetch(
        apiUrl(`/admissions/${encodeURIComponent(admission.id)}/status`),
        {
          method: "PATCH",
          credentials: "include",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            status: "DISCHARGE_PENDING",
            reason,
            notes,
            clearances: {
              medical: medicalClearance,
              summary: dischargeSummary,
              nursing: nursingClearance,
              pharmacy: pharmacyClearance,
              billing: billingClearance,
              insurance: insuranceClearance,
            },
          }),
        },
      );
      const result = await response.json();
      if (!response.ok || !result.success) {
        throw new Error(result.message || "Unable to start discharge.");
      }

      alert("Discharge process started successfully.");
      router.push("/discharge");
    } catch (error) {
      alert(error instanceof Error ? error.message : "Unable to start discharge.");
    }
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Patient Information</CardTitle>
        </CardHeader>

        <CardContent className="grid gap-5 md:grid-cols-2">
          <div>
            <label className="mb-2 block text-sm font-medium">
              Patient ID
            </label>

            <Input
              value={patientId}
              onChange={(e) => setPatientId(e.target.value)}
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium">
              Patient Name
            </label>

            <Input
              value={patientName}
              onChange={(e) => setPatientName(e.target.value)}
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium">
              Discharge Reason
            </label>

            <Input
              placeholder="e.g. Treatment completed"
              value={reason}
              onChange={(e) => setReason(e.target.value)}
            />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Discharge Clearance</CardTitle>
        </CardHeader>

        <CardContent className="grid gap-4 md:grid-cols-2">
          {[
            {
              label: "Medical Clearance",
              value: medicalClearance,
              setter: setMedicalClearance,
            },
            {
              label: "Discharge Summary",
              value: dischargeSummary,
              setter: setDischargeSummary,
            },
            {
              label: "Pharmacy Clearance",
              value: pharmacyClearance,
              setter: setPharmacyClearance,
            },
            {
              label: "Billing Clearance",
              value: billingClearance,
              setter: setBillingClearance,
            },
            {
              label: "Insurance Clearance",
              value: insuranceClearance,
              setter: setInsuranceClearance,
            },
            {
              label: "Nursing Clearance",
              value: nursingClearance,
              setter: setNursingClearance,
            },
          ].map((item) => (
            <label
              key={item.label}
              className="flex cursor-pointer items-center gap-3 rounded-lg border p-4 hover:bg-slate-50"
            >
              <Checkbox
                checked={item.value}
                onChange={(e) => item.setter(e.target.checked)}
              />

              <span className="text-sm font-medium text-slate-800">
                {item.label}
              </span>
            </label>
          ))}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Discharge Notes</CardTitle>
        </CardHeader>

        <CardContent>
          <Textarea
            className="min-h-32 w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm outline-none focus:border-slate-500"
            placeholder="Enter discharge instructions or operational notes..."
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
          />
        </CardContent>
      </Card>

      <div className="flex justify-end gap-3">
        <Button
          variant="outline"
          onClick={() => router.push("/discharge")}
        >
          Cancel
        </Button>

        <Button onClick={handleSubmit}>
          Start Discharge
        </Button>
      </div>
    </div>
  );
}