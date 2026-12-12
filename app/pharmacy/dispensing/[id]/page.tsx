
"use client";

import { Suspense, useEffect, useState } from "react";
import type { ReactNode } from "react";
import {
  AlertTriangle,
  ArrowLeft,
  CheckCircle2,
  ClipboardCheck,
  Clock3,
  FileText,
  PackageCheck,
  Pill,
  ShieldCheck,
  UserRound,
} from "lucide-react";
import { useParams, useRouter } from "next/navigation";

import AppShell from "@/components/layout/app-shell";
import DispensingForm from "@/components/pharmacy/dispensing-form";
import { Button } from "@/components/ui/button";
import PageHeading from "@/components/layout/page-heading";
import { listModuleRecords, type ModuleRecord } from "@/lib/module-records";

type PharmacyData = Record<string, unknown>;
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

export default function DispensingPage() {
  return (
    <Suspense fallback={<DispensingPageLoading />}>
      <DispensingPageContent />
    </Suspense>
  );
}

function DispensingPageLoading() {
  return (
    <AppShell>
      <div className="space-y-6">
        <div className="h-8 w-40 animate-pulse rounded-lg bg-slate-200" />
        <div className="h-56 animate-pulse rounded-3xl bg-slate-200" />
        <div className="h-64 animate-pulse rounded-2xl bg-white" />
      </div>
    </AppShell>
  );
}

function DispensingPageContent() {
  const router = useRouter();
  const params = useParams<{ id: string }>();
  const prescriptionId = params.id;
  const [prescription, setPrescription] = useState<ModuleRecord<PharmacyData> | null>(null);
  const [medicines, setMedicines] = useState<DispensingMedicine[]>([]);

  useEffect(() => {
    let isCurrent = true;
    void Promise.all([
      listModuleRecords<PharmacyData>("pharmacy"),
      listModuleRecords<PharmacyData>("inventory"),
    ])
      .then(([pharmacyRecords, inventoryRecords]) => {
        const currentPrescription = pharmacyRecords.find(
          (record) => record.id === prescriptionId && record.data.recordType === "prescription",
        );
        if (!currentPrescription || !isCurrent) return;
        setPrescription(currentPrescription);
        const prescribedItems = Array.isArray(currentPrescription.data.medicines)
          ? currentPrescription.data.medicines
          : [];
        const mapped = prescribedItems.flatMap((item, index) => {
          if (!item || typeof item !== "object") return [];
          const medicine = item as Record<string, unknown>;
          const name = typeof medicine.medicine === "string"
            ? medicine.medicine
            : typeof medicine.name === "string"
              ? medicine.name
              : "";
          const stockRecord = inventoryRecords.find((record) =>
            record.data.recordType === "item" &&
            typeof record.data.name === "string" &&
            record.data.name.toLowerCase() === name.toLowerCase(),
          );
          const stockData = stockRecord?.data ?? {};
          const available = Number(stockData.currentStock ?? 0);
          const prescribed = Number(medicine.quantity ?? medicine.prescribed ?? 1);
          return [{
            id: `${stockRecord?.id ?? "missing"}-${index}`,
            inventoryRecordId: stockRecord?.id ?? "",
            name: name || "Unspecified medicine",
            prescribed,
            available,
            unit: typeof stockData.unit === "string" ? stockData.unit : "Units",
            quantity: Math.min(prescribed, available),
            dosage: typeof medicine.dosage === "string" ? medicine.dosage : "As prescribed",
            frequency: typeof medicine.frequency === "string" ? medicine.frequency : "As prescribed",
          }];
        });
        setMedicines(mapped);
      })
      .catch((error: unknown) => {
        console.error("Loading prescription dispensing data failed:", error);
      });
    return () => {
      isCurrent = false;
    };
  }, [prescriptionId]);

  const lowStockCount = medicines.filter(
    (medicine) => medicine.available <= 50,
  ).length;
  const prescriptionData = prescription?.data ?? {};
  const patientName = typeof prescriptionData.patientName === "string" ? prescriptionData.patientName : "Patient not specified";
  const patientId = typeof prescriptionData.patientId === "string" ? prescriptionData.patientId : "Not linked";
  const doctor = typeof prescriptionData.doctor === "string" ? prescriptionData.doctor : "Not assigned";

  return (
    <AppShell>
      <div className="space-y-6">
        <Button
          onClick={() => router.push("/pharmacy")}
          variant="ghost"
          className="h-9 gap-2 px-0 text-sm font-medium text-slate-500 hover:bg-transparent hover:text-[#116B70]"
        >
          <ArrowLeft size={17} />
          Back to Pharmacy
        </Button>

        <PageHeading
          eyebrow={`Pharmacy / Dispensing · ${prescriptionId}`}
          title="Dispense Prescription"
          description="Review the authorised prescription, verify medicine availability, and confirm quantities before dispensing."
          icon={<Pill size={21} />}
        />

        <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#10243B] via-[#15364B] to-[#116B70] p-6 text-white shadow-lg sm:p-8">
          <div className="pointer-events-none absolute -right-12 -top-16 h-60 w-60 rounded-full border border-white/10" />
          <div className="pointer-events-none absolute right-8 top-5 h-36 w-36 rounded-full border border-white/10" />

          <div className="relative flex flex-col gap-5 xl:flex-row xl:items-center xl:justify-between">
            <div>
              <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-xs font-medium text-teal-50">
                <ClipboardCheck size={14} />
                Pharmacy dispensing
              </div>

              <p className="text-xs font-medium uppercase tracking-[0.18em] text-teal-100/80">
                Prescription reference
              </p>
              <h2 className="mt-2 break-all text-2xl font-bold tracking-tight sm:text-3xl">
                {prescriptionId}
              </h2>
              <p className="mt-3 max-w-xl text-sm leading-6 text-slate-200">
                Review all prescribed medicines and confirm the dispensing
                details against the authorised order.
              </p>
            </div>

            <div className="flex items-center gap-3 rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur-sm">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/10 text-teal-100">
                <PackageCheck size={25} />
              </div>
              <div>
                <p className="text-sm font-semibold text-white">
                  {medicines.length} medicines
                </p>
                <p className="mt-1 text-xs text-slate-300">
                  Listed for verification
                </p>
              </div>
            </div>
          </div>

          <div className="relative mt-7 grid gap-4 border-t border-white/15 pt-5 sm:grid-cols-3">
            <OverviewItem
              icon={<UserRound size={16} />}
              label="Patient"
              value={patientName}
              detail={patientId}
            />
            <OverviewItem
              icon={<FileText size={16} />}
              label="Prescribing doctor"
              value={doctor}
              detail="Verify the authorised order"
            />
            <OverviewItem
              icon={<Pill size={16} />}
              label="Medicine availability"
              value={
                lowStockCount > 0
                  ? `${lowStockCount} stock warning`
                  : "Stock review required"
              }
              detail="Check quantities before dispensing"
            />
          </div>
        </section>

        <section className="rounded-2xl border border-amber-200 bg-amber-50/80 p-4 sm:p-5">
          <div className="flex items-start gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-100 text-amber-700">
              <AlertTriangle size={20} />
            </div>
            <div>
              <h2 className="text-sm font-bold text-amber-950">
                Complete the dispensing safety checks
              </h2>
              <p className="mt-1 text-sm leading-6 text-amber-900/80">
                Confirm the patient, prescription, medicine strength, dosage,
                quantity, expiry date, batch details, and any relevant allergy
                warnings according to hospital policy. Available stock alone
                does not confirm that a medicine is appropriate to dispense.
              </p>
            </div>
          </div>
        </section>

        <section className="grid gap-4 sm:grid-cols-3">
          <WorkflowCard
            icon={<FileText size={19} />}
            step="01"
            title="Review prescription"
            description="Confirm patient and authorised order."
            state="Review"
          />
          <WorkflowCard
            icon={<PackageCheck size={19} />}
            step="02"
            title="Verify medicines"
            description="Check strength, stock, batch, and expiry."
            state="Verify"
          />
          <WorkflowCard
            icon={<CheckCircle2 size={19} />}
            step="03"
            title="Confirm dispensing"
            description="Record the final quantity and handover."
            state="Confirm"
          />
        </section>

        <section className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm">
          <div className="flex flex-col gap-3 border-b border-slate-100 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
            <div className="flex items-start gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-teal-50 text-[#116B70]">
                <ClipboardCheck size={19} />
              </div>
              <div>
                <h2 className="text-base font-bold text-slate-900">
                  Dispensing Details
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                  Review the prescribed and available quantities below.
                </p>
              </div>
            </div>

            <span className="inline-flex w-fit items-center gap-1.5 rounded-full border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-600">
              <Clock3 size={13} />
              Awaiting verification
            </span>
          </div>

          <div className="p-4 sm:p-6">
            <DispensingForm
              prescriptionRecordId={prescriptionId}
              prescriptionNumber={prescriptionId}
              patientName={patientName}
              patientId={patientId}
              doctor={doctor}
              medicines={medicines}
            />
          </div>
        </section>

        <div className="flex items-start gap-2 px-1 text-xs leading-5 text-slate-400">
          <ShieldCheck size={15} className="mt-0.5 shrink-0 text-teal-700" />
          <p>
            Dispensing uses the selected prescription and linked inventory records.
          </p>
        </div>
      </div>
    </AppShell>
  );
}

function OverviewItem({
  icon,
  label,
  value,
  detail,
}: {
  icon: ReactNode;
  label: string;
  value: string;
  detail: string;
}) {
  return (
    <div className="flex items-start gap-3">
      <div className="mt-0.5 text-teal-200">{icon}</div>
      <div className="min-w-0">
        <p className="text-xs text-slate-300">{label}</p>
        <p className="mt-1 break-words text-sm font-semibold text-white">
          {value}
        </p>
        <p className="mt-1 text-xs leading-5 text-slate-300">{detail}</p>
      </div>
    </div>
  );
}

function WorkflowCard({
  icon,
  step,
  title,
  description,
  state,
}: {
  icon: ReactNode;
  step: string;
  title: string;
  description: string;
  state: string;
}) {
  return (
    <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm transition-shadow hover:shadow-md">
      <div className="flex items-center justify-between">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-teal-50 text-[#116B70]">
          {icon}
        </div>
        <span className="text-xs font-bold tracking-widest text-slate-300">
          {step}
        </span>
      </div>

      <h3 className="mt-4 text-sm font-bold text-slate-900">{title}</h3>
      <p className="mt-1 min-h-10 text-sm leading-5 text-slate-500">
        {description}
      </p>
      <span className="mt-4 inline-flex rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-semibold text-slate-600">
        {state}
      </span>
    </div>
  );
}