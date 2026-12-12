"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { createModuleRecord } from "@/lib/module-records";

export default function ClaimForm() {
  const router = useRouter();

  const [patientId, setPatientId] = useState("HOSP-2026-000124");
  const [patientName, setPatientName] = useState("Rajesh Kumar");
  const [insurer, setInsurer] = useState("");
  const [policyNumber, setPolicyNumber] = useState("");
  const [claimAmount, setClaimAmount] = useState("");
  const [authorizationNumber, setAuthorizationNumber] = useState("");
  const [notes, setNotes] = useState("");
  const [saving, setSaving] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    if (!patientId || !patientName || !insurer || !policyNumber) {
      alert("Please fill all required fields.");
      return;
    }

    setSaving(true);
    try {
      const claimNumber = `CLM-${Date.now()}`;
      await createModuleRecord("insurance", {
        recordType: "claim",
        claimNumber,
        patientId: patientId.trim(),
        patientName: patientName.trim(),
        insurer: insurer.trim(),
        policyNumber: policyNumber.trim(),
        claimAmount: Number(claimAmount || 0),
        approvedAmount: 0,
        authorizationNumber: authorizationNumber.trim(),
        admissionDate: new Date().toISOString(),
        notes: notes.trim(),
        status: "SUBMITTED",
      }, { title: claimNumber, status: "SUBMITTED" });
      alert("Insurance claim created successfully.");
      router.push("/insurance");
    } catch (error) {
      alert(error instanceof Error ? error.message : "Unable to create insurance claim.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Patient Information</CardTitle>
        </CardHeader>

        <CardContent className="grid gap-4 md:grid-cols-2">
          <div className="space-y-2">
            <label className="text-sm font-medium">
              Patient ID
            </label>

            <Input
              value={patientId}
              onChange={(e) => setPatientId(e.target.value)}
              placeholder="HOSP-2026-000124"
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium">
              Patient Name
            </label>

            <Input
              value={patientName}
              onChange={(e) => setPatientName(e.target.value)}
              placeholder="Patient name"
            />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Insurance Details</CardTitle>
        </CardHeader>

        <CardContent className="grid gap-4 md:grid-cols-2">
          <div className="space-y-2">
            <label className="text-sm font-medium">
              Insurance / TPA
            </label>

            <Input
              value={insurer}
              onChange={(e) => setInsurer(e.target.value)}
              placeholder="e.g. Star Health"
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium">
              Policy Number
            </label>

            <Input
              value={policyNumber}
              onChange={(e) => setPolicyNumber(e.target.value)}
              placeholder="Policy number"
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium">
              Claim Amount
            </label>

            <Input
              type="number"
              value={claimAmount}
              onChange={(e) => setClaimAmount(e.target.value)}
              placeholder="0"
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium">
              Pre-Authorization Number
            </label>

            <Input
              value={authorizationNumber}
              onChange={(e) =>
                setAuthorizationNumber(e.target.value)
              }
              placeholder="Authorization number"
            />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Notes</CardTitle>
        </CardHeader>

        <CardContent>
          <Textarea
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="Additional claim notes..."
            className="min-h-32 w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 outline-none placeholder:text-slate-400 focus:ring-2 focus:ring-slate-400"
          />
        </CardContent>
      </Card>

      <div className="flex justify-end gap-3">
        <Button
          type="button"
          variant="outline"
          onClick={() => router.push("/insurance")}
        >
          Cancel
        </Button>

        <Button type="submit" disabled={saving}>
          {saving ? "Saving Claim..." : "Create Claim"}
        </Button>
      </div>
    </form>
  );
}