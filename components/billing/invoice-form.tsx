"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { NativeSelect } from "@/components/ui/native-select";
import { apiRequest } from "@/lib/api";
import { createModuleRecord } from "@/lib/module-records";

type Charge = {
  id: number;
  description: string;
  category: string;
  quantity: number;
  rate: number;
};

type Patient = {
  id: string;
  patientNumber: string;
  firstName: string;
  lastName: string;
};

const initialCharges: Charge[] = [
  {
    id: 1,
    description: "Room Charges",
    category: "Room",
    quantity: 3,
    rate: 5000,
  },
  {
    id: 2,
    description: "Doctor Consultation",
    category: "Professional",
    quantity: 2,
    rate: 1500,
  },
  {
    id: 3,
    description: "Laboratory Investigation",
    category: "Laboratory",
    quantity: 1,
    rate: 4500,
  },
];

export default function InvoiceForm() {
  const router = useRouter();
  const [patients, setPatients] = useState<Patient[]>([]);
  const [patientId, setPatientId] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    let isCurrent = true;
    void apiRequest<{ success: boolean; data: Patient[] }>("/patients")
      .then((response) => {
        if (isCurrent) setPatients(response.data);
      })
      .catch((error: unknown) => {
        console.error("Loading invoice patients failed:", error);
      });
    return () => {
      isCurrent = false;
    };
  }, []);

  const selectedPatient = patients.find(
    (patient) => patient.patientNumber.toLowerCase() === patientId.trim().toLowerCase(),
  );
  const patientName = selectedPatient
    ? `${selectedPatient.firstName} ${selectedPatient.lastName}`.trim()
    : "";

  const [charges, setCharges] =
    useState<Charge[]>(initialCharges);

  const [discount, setDiscount] = useState(0);

  const subtotal = charges.reduce(
    (sum, charge) =>
      sum + charge.quantity * charge.rate,
    0,
  );

  const tax = 0;

  const total = subtotal + tax - discount;

  const addCharge = () => {
    setCharges((prev) => [
      ...prev,
      {
        id: Date.now(),
        description: "",
        category: "Other",
        quantity: 1,
        rate: 0,
      },
    ]);
  };

  const removeCharge = (id: number) => {
    setCharges((prev) =>
      prev.filter((charge) => charge.id !== id),
    );
  };

  const updateCharge = (
    id: number,
    field: keyof Charge,
    value: string | number,
  ) => {
    setCharges((prev) =>
      prev.map((charge) =>
        charge.id === id
          ? {
              ...charge,
              [field]: value,
            }
          : charge,
      ),
    );
  };

  const handleSubmit = async (
    event: React.FormEvent,
  ) => {
    event.preventDefault();

    if (!selectedPatient || charges.length === 0 || total <= 0) {
      alert("Select a registered patient and provide valid charges.");
      return;
    }

    setSaving(true);
    try {
      const invoiceNumber = `INV-${Date.now()}`;
      await createModuleRecord("billing", {
        recordType: "invoice",
        invoiceNumber,
        patientRecordId: selectedPatient.id,
        patientId: selectedPatient.patientNumber,
        patientName,
        encounterType: "IPD",
        invoiceDate: new Date().toISOString(),
        charges,
        subtotal,
        tax,
        discount,
        totalAmount: total,
        paidAmount: 0,
        balanceAmount: total,
      }, { title: invoiceNumber, status: "ISSUED" });
      alert("Invoice created successfully.");
      router.push("/billing");
    } catch (error) {
      alert(error instanceof Error ? error.message : "Unable to create invoice.");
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
              value={patientId}
              onChange={(e) =>
                setPatientId(e.target.value)
              }
              className="input"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-slate-700">
              Patient Name
            </label>

            <Input
              value={patientName}
              readOnly
              className="input bg-slate-50"
            />
          </div>
        </div>
      </div>

      <div className="rounded-xl border border-slate-200 bg-white p-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-semibold text-slate-900">
              Charges
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              Add services and hospital charges.
            </p>
          </div>

          <Button
            type="button"
            onClick={addCharge}
            variant="outline"
            className="h-9 px-4 text-sm font-medium"
          >
            + Add Charge
          </Button>
        </div>

        <div className="mt-5 space-y-4">
          {charges.map((charge) => (
            <div
              key={charge.id}
              className="grid gap-3 rounded-lg border border-slate-200 p-4 md:grid-cols-[2fr_1fr_100px_140px_40px]"
            >
              <Input
                value={charge.description}
                onChange={(e) =>
                  updateCharge(
                    charge.id,
                    "description",
                    e.target.value,
                  )
                }
                className="input"
                placeholder="Charge description"
              />

              <NativeSelect
                value={charge.category}
                onChange={(e) =>
                  updateCharge(
                    charge.id,
                    "category",
                    e.target.value,
                  )
                }
                className="input"
              >
                <option>Room</option>
                <option>Professional</option>
                <option>Laboratory</option>
                <option>Radiology</option>
                <option>Pharmacy</option>
                <option>Procedure</option>
                <option>Other</option>
              </NativeSelect>

              <Input
                type="number"
                min={1}
                value={charge.quantity}
                onChange={(e) =>
                  updateCharge(
                    charge.id,
                    "quantity",
                    Number(e.target.value),
                  )
                }
                className="input"
                placeholder="Qty"
              />

              <Input
                type="number"
                min={0}
                value={charge.rate}
                onChange={(e) =>
                  updateCharge(
                    charge.id,
                    "rate",
                    Number(e.target.value),
                  )
                }
                className="input"
                placeholder="Rate"
              />

              <Button
                type="button"
                onClick={() =>
                  removeCharge(charge.id)
                }
                variant="ghost"
                size="icon"
                aria-label="Remove charge"
                className="text-red-600 hover:bg-red-50"
              >
                ×
              </Button>
            </div>
          ))}
        </div>
      </div>

      <div className="rounded-xl border border-slate-200 bg-white p-6">
        <h2 className="text-lg font-semibold text-slate-900">
          Invoice Summary
        </h2>

        <div className="mt-5 ml-auto max-w-sm space-y-3">
          <SummaryRow
            label="Subtotal"
            value={subtotal}
          />

          <SummaryRow
            label="Tax"
            value={tax}
          />

          <div>
            <label className="mb-2 block text-sm font-medium text-slate-700">
              Discount
            </label>

            <Input
              type="number"
              min={0}
              value={discount}
              onChange={(e) =>
                setDiscount(
                  Number(e.target.value),
                )
              }
              className="input"
            />
          </div>

          <div className="border-t border-slate-200 pt-3">
            <SummaryRow
              label="Total Amount"
              value={total}
              bold
            />
          </div>
        </div>
      </div>

      <div className="flex justify-end gap-3">
        <Button
          type="button"
          onClick={() => router.push("/billing")}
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
          {saving ? "Saving Invoice..." : "Create Invoice"}
        </Button>
      </div>
    </form>
  );
}

function SummaryRow({
  label,
  value,
  bold = false,
}: {
  label: string;
  value: number;
  bold?: boolean;
}) {
  return (
    <div className="flex items-center justify-between">
      <span
        className={`text-sm ${
          bold
            ? "font-semibold text-slate-900"
            : "text-slate-500"
        }`}
      >
        {label}
      </span>

      <span
        className={`text-sm ${
          bold
            ? "text-lg font-bold text-slate-900"
            : "font-medium text-slate-700"
        }`}
      >
        ₹{value.toLocaleString("en-IN")}
      </span>
    </div>
  );
}