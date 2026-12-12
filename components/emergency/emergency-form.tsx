"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { NativeSelect } from "@/components/ui/native-select";
import { Textarea } from "@/components/ui/textarea";
import { createModuleRecord } from "@/lib/module-records";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export default function EmergencyForm() {
  const router = useRouter();

  const [patientName, setPatientName] = useState("");
  const [patientId, setPatientId] = useState("");
  const [age, setAge] = useState("");
  const [phone, setPhone] = useState("");
  const [complaint, setComplaint] = useState("");
  const [triage, setTriage] = useState("URGENT");
  const [arrivalMode, setArrivalMode] = useState("WALK_IN");
  const [notes, setNotes] = useState("");
  const [saving, setSaving] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    if (!patientName || !age || !complaint) {
      alert("Please fill all required fields.");
      return;
    }

    setSaving(true);
    try {
      await createModuleRecord("emergency", {
        recordType: "emergencyVisit",
        patientName: patientName.trim(),
        patientId: patientId.trim(),
        age: Number(age),
        phone: phone.trim(),
        chiefComplaint: complaint.trim(),
        triageLevel: triage,
        arrivalMode,
        arrivalTime: new Date().toISOString(),
        doctor: "Not assigned",
        status: "TRIAGE",
        notes: notes.trim(),
      }, { title: patientName.trim(), status: "TRIAGE" });
      alert("Emergency patient registered successfully.");
      router.push("/emergency");
    } catch (error) {
      alert(error instanceof Error ? error.message : "Unable to register emergency patient.");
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
              Patient Name *
            </label>

            <Input
              value={patientName}
              onChange={(e) => setPatientName(e.target.value)}
              placeholder="Enter patient name"
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium">
              Existing UHID
            </label>

            <Input
              value={patientId}
              onChange={(e) => setPatientId(e.target.value)}
              placeholder="HOSP-2026-000xxx"
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium">
              Age *
            </label>

            <Input
              type="number"
              value={age}
              onChange={(e) => setAge(e.target.value)}
              placeholder="Age"
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium">
              Phone
            </label>

            <Input
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="10 digit mobile number"
            />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Emergency Assessment</CardTitle>
        </CardHeader>

        <CardContent className="space-y-4">
          <div className="space-y-2">
            <label className="text-sm font-medium">
              Chief Complaint *
            </label>

            <Input
              value={complaint}
              onChange={(e) => setComplaint(e.target.value)}
              placeholder="Reason for emergency visit"
            />
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <div className="space-y-2">
              <label className="text-sm font-medium">
                Triage Level
              </label>

              <NativeSelect
                value={triage}
                onChange={(e) => setTriage(e.target.value)}
                className="h-10 w-full rounded-md border border-slate-300 bg-white px-3 text-sm text-slate-900 outline-none focus:ring-2 focus:ring-slate-400"
              >
                <option value="CRITICAL">Critical</option>
                <option value="URGENT">Urgent</option>
                <option value="NON_URGENT">Non Urgent</option>
              </NativeSelect>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">
                Arrival Mode
              </label>

              <NativeSelect
                value={arrivalMode}
                onChange={(e) => setArrivalMode(e.target.value)}
                className="h-10 w-full rounded-md border border-slate-300 bg-white px-3 text-sm text-slate-900 outline-none focus:ring-2 focus:ring-slate-400"
              >
                <option value="WALK_IN">Walk In</option>
                <option value="AMBULANCE">Ambulance</option>
                <option value="TRANSFER">Hospital Transfer</option>
                <option value="POLICE">Police</option>
              </NativeSelect>
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium">
              Clinical Notes
            </label>

            <Textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Initial emergency notes..."
              className="min-h-32 w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 outline-none placeholder:text-slate-400 focus:ring-2 focus:ring-slate-400"
            />
          </div>
        </CardContent>
      </Card>

      <div className="flex justify-end gap-3">
        <Button
          type="button"
          variant="outline"
          onClick={() => router.push("/emergency")}
        >
          Cancel
        </Button>

        <Button type="submit" disabled={saving}>
          {saving ? "Registering..." : "Register Emergency Patient"}
        </Button>
      </div>
    </form>
  );
}