"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { NativeSelect } from "@/components/ui/native-select";
import { Textarea } from "@/components/ui/textarea";
import { apiRequest } from "@/lib/api";
import { listModuleRecords, type ModuleRecord } from "@/lib/module-records";

type BillingData = Record<string, unknown>;

export default function PaymentForm() {
  const router = useRouter();
  const [invoices, setInvoices] = useState<ModuleRecord<BillingData>[]>([]);
  const [saving, setSaving] = useState(false);

  const [form, setForm] = useState({
    invoiceRecordId: "",
    invoiceNumber: "",
    patientId: "",
    patientName: "",
    totalAmount: 0,
    paidAmount: 0,
    paymentAmount: 0,
    paymentMethod: "UPI",
    referenceNumber: "",
    notes: "",
  });

  useEffect(() => {
    let isCurrent = true;
    void listModuleRecords<BillingData>("billing")
      .then((records) => {
        const invoiceRecords = records.filter((record) => record.data.recordType === "invoice");
        if (isCurrent) setInvoices(invoiceRecords);
      })
      .catch((error: unknown) => {
        console.error("Loading payment invoices failed:", error);
      });
    return () => {
      isCurrent = false;
    };
  }, []);

  const balance =
    form.totalAmount -
    form.paidAmount;

  const remainingBalance =
    balance - form.paymentAmount;

  const updateField = (
    field: string,
    value: string | number,
  ) => {
    if (field === "invoiceNumber" && typeof value === "string") {
      const selectedInvoice = invoices.find(
        (invoice) => invoice.title === value || invoice.data.invoiceNumber === value,
      );
      if (selectedInvoice) {
        const data = selectedInvoice.data;
        setForm((prev) => ({
          ...prev,
          invoiceRecordId: selectedInvoice.id,
          invoiceNumber: typeof data.invoiceNumber === "string" ? data.invoiceNumber : selectedInvoice.title,
          patientId: typeof data.patientId === "string" ? data.patientId : "",
          patientName: typeof data.patientName === "string" ? data.patientName : "",
          totalAmount: Number(data.totalAmount ?? 0),
          paidAmount: Number(data.paidAmount ?? 0),
        }));
        return;
      }
    }
    setForm((previous) => ({ ...previous, [field]: value }));
  };

  const handleSubmit = async (
    event: React.FormEvent,
  ) => {
    event.preventDefault();

    if (
      !form.invoiceRecordId ||
      form.paymentAmount <= 0 ||
      form.paymentAmount > balance
    ) {
      alert(
        "Payment amount must be greater than zero and cannot exceed the outstanding balance.",
      );
      return;
    }

    setSaving(true);
    try {
      await apiRequest("/billing/payments", {
        method: "POST",
        body: {
          invoiceRecordId: form.invoiceRecordId,
          paymentAmount: form.paymentAmount,
          paymentMethod: form.paymentMethod,
          referenceNumber: form.referenceNumber,
          notes: form.notes,
        },
      });
      alert("Payment recorded successfully.");
      router.push("/billing");
    } catch (error) {
      alert(error instanceof Error ? error.message : "Unable to record payment.");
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
          Invoice Information
        </h2>

        <div className="mt-5 grid gap-5 md:grid-cols-2">
          <div>
            <label className="mb-2 block text-sm font-medium text-slate-700">
              Invoice Number
            </label>

            <Input
              value={form.invoiceNumber}
              list="stored-invoices"
              onChange={(e) =>
                updateField(
                  "invoiceNumber",
                  e.target.value,
                )
              }
              className="input"
            />
            <datalist id="stored-invoices">
              {invoices.map((invoice) => (
                <option key={invoice.id} value={typeof invoice.data.invoiceNumber === "string" ? invoice.data.invoiceNumber : invoice.title} />
              ))}
            </datalist>
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-slate-700">
              Patient ID
            </label>

            <Input
              value={form.patientId}
              readOnly
              className="input bg-slate-50"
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

          <div>
            <label className="mb-2 block text-sm font-medium text-slate-700">
              Outstanding Balance
            </label>

            <Input
              value={`₹${balance.toLocaleString(
                "en-IN",
              )}`}
              readOnly
              className="input bg-slate-50 font-semibold"
            />
          </div>
        </div>
      </div>

      <div className="rounded-xl border border-slate-200 bg-white p-6">
        <h2 className="text-lg font-semibold text-slate-900">
          Payment Details
        </h2>

        <div className="mt-5 grid gap-5 md:grid-cols-2">
          <div>
            <label className="mb-2 block text-sm font-medium text-slate-700">
              Payment Amount
            </label>

            <Input
              type="number"
              min={1}
              max={balance}
              value={form.paymentAmount}
              onChange={(e) =>
                updateField(
                  "paymentAmount",
                  Number(e.target.value),
                )
              }
              className="input"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-slate-700">
              Payment Method
            </label>

            <NativeSelect
              value={form.paymentMethod}
              onChange={(e) =>
                updateField(
                  "paymentMethod",
                  e.target.value,
                )
              }
              className="input"
            >
              <option>Cash</option>
              <option>UPI</option>
              <option>Bank Transfer</option>
              <option>Card</option>
              <option>Cheque</option>
              <option>Other</option>
            </NativeSelect>
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-slate-700">
              Reference Number
            </label>

            <Input
              value={form.referenceNumber}
              onChange={(e) =>
                updateField(
                  "referenceNumber",
                  e.target.value,
                )
              }
              className="input"
              placeholder="Transaction / receipt reference"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-slate-700">
              Remaining Balance
            </label>

            <Input
              value={`₹${Math.max(
                remainingBalance,
                0,
              ).toLocaleString("en-IN")}`}
              readOnly
              className="input bg-slate-50 font-semibold"
            />
          </div>
        </div>

        <div className="mt-5">
          <label className="mb-2 block text-sm font-medium text-slate-700">
            Notes
          </label>

          <Textarea
            value={form.notes}
            onChange={(e) =>
              updateField(
                "notes",
                e.target.value,
              )
            }
            rows={4}
            className="input"
            placeholder="Payment notes..."
          />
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
          {saving ? "Saving Payment..." : "Record Payment"}
        </Button>
      </div>
    </form>
  );
}