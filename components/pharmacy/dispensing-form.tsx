"use client";

import { CheckCircle2, PackageCheck } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { apiRequest } from "@/lib/api";
import { updateModuleRecord } from "@/lib/module-records";

type DispensingMedicine = {
  id: string;
  inventoryRecordId: string;
  name: string;
  prescribed: number;
  available: number;
  unit: string;
  quantity: number;
  dosage: string;
  frequency: string;
};

type DispensingFormProps = {
  prescriptionRecordId: string;
  prescriptionNumber: string;
  patientName: string;
  patientId: string;
  doctor: string;
  medicines: DispensingMedicine[];
};

export default function DispensingForm({
  prescriptionRecordId,
  prescriptionNumber,
  patientName,
  patientId,
  doctor,
  medicines: initialMedicines,
}: DispensingFormProps) {
  const [medicines, setMedicines] = useState(initialMedicines);
  const [verified, setVerified] = useState(false);
  const [saving, setSaving] = useState(false);

  const updateQuantity = (id: string, quantity: number) => {
    setMedicines((current) =>
      current.map((medicine) =>
        medicine.id === id
          ? {
              ...medicine,
              quantity: Math.max(
                0,
                Math.min(quantity, medicine.available),
              ),
            }
          : medicine,
      ),
    );
  };

  const verifyPrescription = async () => {
    try {
      await updateModuleRecord("pharmacy", prescriptionRecordId, {
        status: "VERIFIED",
        data: { status: "VERIFIED", verifiedAt: new Date().toISOString() },
      });
      setVerified(true);
    } catch (error) {
      alert(error instanceof Error ? error.message : "Unable to verify prescription.");
    }
  };

  const dispenseMedicines = async () => {
    const invalidMedicine = medicines.find(
      (medicine) =>
        medicine.quantity <= 0 ||
        medicine.quantity > medicine.available,
    );

    if (invalidMedicine) {
      alert(
        `Please check quantity for ${invalidMedicine.name}.`,
      );
      return;
    }

    setSaving(true);
    try {
      await apiRequest("/pharmacy/dispense", {
        method: "POST",
        body: {
          prescriptionRecordId,
          medicines: medicines.map((medicine) => ({
            inventoryRecordId: medicine.inventoryRecordId,
            quantity: medicine.quantity,
          })),
        },
      });
      alert("Medicines dispensed and inventory stock updated.");
    } catch (error) {
      alert(error instanceof Error ? error.message : "Unable to dispense prescription.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Prescription summary */}
      <div className="rounded-xl border border-slate-200 bg-white p-6">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-xs font-medium uppercase tracking-wide text-slate-400">
              Prescription
            </p>

            <h2 className="mt-1 text-xl font-bold text-slate-900">
              {prescriptionNumber}
            </h2>
          </div>

          <span
            className={`rounded-full px-3 py-1.5 text-xs font-medium ${
              verified
                ? "bg-emerald-50 text-emerald-700"
                : "bg-amber-50 text-amber-700"
            }`}
          >
            {verified ? "VERIFIED" : "VERIFICATION PENDING"}
          </span>
        </div>

        <div className="mt-6 grid gap-4 border-t border-slate-100 pt-5 sm:grid-cols-3">
          <div>
            <p className="text-xs text-slate-500">Patient</p>
            <p className="mt-1 font-medium text-slate-900">
              {patientName}
            </p>
            <p className="text-xs text-slate-500">{patientId}</p>
          </div>

          <div>
            <p className="text-xs text-slate-500">Doctor</p>
            <p className="mt-1 font-medium text-slate-900">
              {doctor}
            </p>
          </div>

          <div>
            <p className="text-xs text-slate-500">Prescription Type</p>
            <p className="mt-1 font-medium text-slate-900">
              Inpatient
            </p>
          </div>
        </div>
      </div>

      {/* Verification */}
      <div className="rounded-xl border border-slate-200 bg-white p-6">
        <div className="flex items-start gap-3">
          <div className="rounded-lg bg-slate-100 p-2">
            <CheckCircle2 size={20} className="text-slate-700" />
          </div>

          <div className="flex-1">
            <h3 className="font-semibold text-slate-900">
              Prescription Verification
            </h3>

            <p className="mt-1 text-sm text-slate-500">
              Verify patient, medicines, dosage, and stock before
              dispensing.
            </p>

            <Button
              onClick={verifyPrescription}
              disabled={verified || saving}
              className="mt-4 h-10 px-4 text-sm font-medium"
            >
              {verified ? "Prescription Verified" : "Verify Prescription"}
            </Button>
          </div>
        </div>
      </div>

      {/* Medicines */}
      <div className="rounded-xl border border-slate-200 bg-white">
        <div className="border-b border-slate-200 p-6">
          <h3 className="font-semibold text-slate-900">
            Medicines to Dispense
          </h3>

          <p className="mt-1 text-sm text-slate-500">
            Confirm available stock and dispensing quantity.
          </p>
        </div>

        <div className="divide-y divide-slate-100">
          {medicines.map((medicine) => {
            const insufficientStock =
              medicine.available < medicine.prescribed;

            return (
              <div key={medicine.id} className="p-6">
                <div className="grid gap-5 lg:grid-cols-[1fr_auto] lg:items-center">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h4 className="font-semibold text-slate-900">
                        {medicine.name}
                      </h4>

                      {insufficientStock && (
                        <span className="rounded-full bg-red-50 px-2.5 py-1 text-xs font-medium text-red-700">
                          Insufficient Stock
                        </span>
                      )}
                    </div>

                    <div className="mt-2 grid gap-2 text-sm text-slate-500 sm:grid-cols-3">
                      <p>
                        Prescribed:{" "}
                        <span className="font-medium text-slate-700">
                          {medicine.prescribed} {medicine.unit}
                        </span>
                      </p>

                      <p>
                        Available:{" "}
                        <span
                          className={`font-medium ${
                            insufficientStock
                              ? "text-red-600"
                              : "text-slate-700"
                          }`}
                        >
                          {medicine.available} {medicine.unit}
                        </span>
                      </p>

                      <p>
                        Dosage:{" "}
                        <span className="font-medium text-slate-700">
                          {medicine.dosage}
                        </span>
                      </p>
                    </div>

                    <p className="mt-2 text-xs text-slate-500">
                      Frequency: {medicine.frequency}
                    </p>
                  </div>

                  <div className="w-full lg:w-40">
                    <label className="mb-1.5 block text-xs font-medium text-slate-600">
                      Dispense Quantity
                    </label>

                    <Input
                      type="number"
                      min={0}
                      max={medicine.available}
                      value={medicine.quantity}
                      onChange={(e) =>
                        updateQuantity(
                          medicine.id,
                          Number(e.target.value),
                        )
                      }
                      className="input"
                    />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Dispense */}
      <div className="flex flex-col gap-4 rounded-xl border border-slate-200 bg-white p-6 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-start gap-3">
          <div className="rounded-lg bg-emerald-50 p-2">
            <PackageCheck
              size={20}
              className="text-emerald-600"
            />
          </div>

          <div>
            <p className="font-medium text-slate-900">
              Ready to dispense
            </p>

            <p className="mt-1 text-sm text-slate-500">
              Dispensing will create a stock-out transaction.
            </p>
          </div>
        </div>

        <Button
          onClick={dispenseMedicines}
          disabled={!verified || saving}
          className="h-10 px-5 text-sm font-medium"
        >
          {saving ? "Dispensing..." : "Dispense Medicines"}
        </Button>
      </div>
    </div>
  );
}