"use client";

import AppShell from "@/components/layout/app-shell";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { NativeSelect } from "@/components/ui/native-select";
import {
  ArrowLeft,
  CheckCircle2,
  ClipboardList,
  Clock3,
  FileText,
  Info,
  Plus,
  ShieldCheck,
  Trash2,
  UserRound,
  Pill,
  Stethoscope,
} from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";

type MedicineRow = {
  medicine: string;
  dosage: string;
  frequency: string;
  duration: string;
  instructions: string;
};

const emptyMedicine: MedicineRow = {
  medicine: "",
  dosage: "",
  frequency: "",
  duration: "",
  instructions: "",
};

export default function NewPrescriptionPage() {
  const router = useRouter();

  const [medicines, setMedicines] = useState<MedicineRow[]>([
    { ...emptyMedicine },
  ]);

  const addMedicine = () => {
    setMedicines((current) => [...current, { ...emptyMedicine }]);
  };

  const removeMedicine = (index: number) => {
    setMedicines((current) =>
      current.length === 1
        ? current
        : current.filter((_, itemIndex) => itemIndex !== index),
    );
  };

  const updateMedicine = (
    index: number,
    field: keyof MedicineRow,
    value: string,
  ) => {
    setMedicines((current) =>
      current.map((medicine, itemIndex) =>
        itemIndex === index
          ? { ...medicine, [field]: value }
          : medicine,
      ),
    );
  };

  const submitPrescription = () => {
    const hasEmptyMedicine = medicines.some(
      (medicine) =>
        !medicine.medicine.trim() ||
        !medicine.dosage.trim() ||
        !medicine.frequency ||
        !medicine.duration.trim(),
    );

    if (hasEmptyMedicine) {
      alert("Please complete the medicine, dosage, frequency, and duration for every medicine.");
      return;
    }

    console.log({
      patientId: "HOSP-2026-000124",
      patientName: "Rajesh Kumar",
      doctor: "Dr Arjun Mehta",
      medicines,
    });

    alert("Prescription created successfully.");
    router.push("/pharmacy");
  };

  return (
    <AppShell>
      <div className="space-y-6">
        <Button
          type="button"
          onClick={() => router.push("/pharmacy")}
          variant="ghost"
          className="h-9 gap-2 px-0 text-sm font-medium text-slate-500 hover:bg-transparent hover:text-[#116B70]"
        >
          <ArrowLeft size={17} />
          Back to Pharmacy
        </Button>

        {/* Page header */}
        <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#10243B] via-[#15364B] to-[#116B70] p-6 text-white shadow-lg sm:p-8">
          <div className="pointer-events-none absolute -right-10 -top-16 h-60 w-60 rounded-full border border-white/10" />
          <div className="pointer-events-none absolute right-8 top-4 h-36 w-36 rounded-full border border-white/10" />

          <div className="relative flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-xs font-medium text-teal-50">
                <Pill size={14} />
                Pharmacy management
              </div>

              <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
                New Prescription
              </h1>

              <p className="mt-3 max-w-xl text-sm leading-6 text-slate-200 sm:text-base">
                Create and review a patient medication order with clear
                dosage, frequency, duration, and administration instructions.
              </p>
            </div>

            <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border border-white/15 bg-white/10 text-teal-100 shadow-inner">
              <ClipboardList size={30} strokeWidth={1.6} />
            </div>
          </div>

          <div className="relative mt-7 grid gap-3 border-t border-white/15 pt-5 sm:grid-cols-3">
            <HeaderDetail
              icon={<UserRound size={16} />}
              label="Patient"
              value="Rajesh Kumar"
            />
            <HeaderDetail
              icon={<Stethoscope size={16} />}
              label="Prescribing doctor"
              value="Dr Arjun Mehta"
            />
            <HeaderDetail
              icon={<Pill size={16} />}
              label="Medicine entries"
              value={`${medicines.length} ${medicines.length === 1 ? "medicine" : "medicines"}`}
            />
          </div>
        </section>

        {/* Safety information */}
        <div className="flex items-start gap-3 rounded-2xl border border-amber-200 bg-amber-50 p-4">
          <Info size={19} className="mt-0.5 shrink-0 text-amber-700" />
          <div>
            <p className="text-sm font-semibold text-amber-900">
              Prescription safety check
            </p>
            <p className="mt-1 text-sm leading-6 text-amber-800/90">
              Verify the patient&apos;s identity, allergies, current medicines,
              dose, route, frequency, and duration against the clinician&apos;s
              authorised prescription before dispensing.
            </p>
          </div>
        </div>

        {/* Patient information */}
        <section className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm sm:p-6">
          <SectionHeading
            icon={<UserRound size={19} />}
            title="Patient Information"
            description="Confirm the patient and prescribing clinician."
          />

          <div className="mt-6 grid gap-5 md:grid-cols-3">
            <div>
              <FieldLabel>Patient ID</FieldLabel>
              <Input
                readOnly
                value="HOSP-2026-000124"
                className="mt-2 h-11 rounded-xl border-slate-200 bg-slate-50 text-sm text-slate-700"
              />
            </div>

            <div>
              <FieldLabel>Patient Name</FieldLabel>
              <Input
                readOnly
                value="Rajesh Kumar"
                className="mt-2 h-11 rounded-xl border-slate-200 bg-slate-50 text-sm text-slate-700"
              />
            </div>

            <div>
              <FieldLabel>Prescribing Doctor</FieldLabel>
              <Input
                readOnly
                value="Dr Arjun Mehta"
                className="mt-2 h-11 rounded-xl border-slate-200 bg-slate-50 text-sm text-slate-700"
              />
            </div>
          </div>

          <div className="mt-5 flex items-center gap-2 rounded-xl bg-slate-50 px-4 py-3 text-xs leading-5 text-slate-500">
            <ShieldCheck size={15} className="shrink-0 text-teal-700" />
            Patient details are read-only in this demonstration.
          </div>
        </section>

        {/* Medicines */}
        <section className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm sm:p-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <SectionHeading
              icon={<Pill size={19} />}
              title="Prescription Medicines"
              description="Add each medicine with its prescribed directions."
            />

            <Button
              type="button"
              onClick={addMedicine}
              variant="outline"
              className="h-10 gap-2 self-start rounded-xl border-teal-200 px-4 font-semibold text-[#116B70] hover:bg-teal-50 sm:self-center"
            >
              <Plus size={16} />
              Add Medicine
            </Button>
          </div>

          <div className="mt-6 space-y-5">
            {medicines.map((medicine, index) => (
              <div
                key={index}
                className="overflow-hidden rounded-2xl border border-slate-200 transition-colors hover:border-teal-200"
              >
                <div className="flex items-center justify-between gap-3 border-b border-slate-100 bg-slate-50/80 px-4 py-4 sm:px-5">
                  <div className="flex items-center gap-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-teal-100 text-sm font-bold text-[#116B70]">
                      {String(index + 1).padStart(2, "0")}
                    </div>
                    <div>
                      <h3 className="text-sm font-bold text-slate-800">
                        Medicine {index + 1}
                      </h3>
                      <p className="mt-0.5 text-xs text-slate-500">
                        Medication details and directions
                      </p>
                    </div>
                  </div>

                  <Button
                    type="button"
                    onClick={() => removeMedicine(index)}
                    disabled={medicines.length === 1}
                    variant="ghost"
                    size="icon"
                    aria-label={`Remove medicine ${index + 1}`}
                    className="h-9 w-9 rounded-lg text-slate-400 hover:bg-red-50 hover:text-red-600 disabled:opacity-30"
                  >
                    <Trash2 size={17} />
                  </Button>
                </div>

                <div className="grid gap-5 p-4 sm:p-5 md:grid-cols-2 xl:grid-cols-4">
                  <div>
                    <FieldLabel>Medicine</FieldLabel>
                    <NativeSelect
                      value={medicine.medicine}
                      onChange={(event) =>
                        updateMedicine(index, "medicine", event.target.value)
                      }
                      className="mt-2 h-11 w-full rounded-xl border border-slate-200 bg-white px-3 text-sm text-slate-700 outline-none transition focus:border-teal-600 focus:ring-2 focus:ring-teal-600/10"
                    >
                      <option value="">Select medicine</option>
                      <option value="Aspirin 75 mg">Aspirin 75 mg</option>
                      <option value="Atorvastatin 20 mg">
                        Atorvastatin 20 mg
                      </option>
                      <option value="Ceftriaxone 1 g">Ceftriaxone 1 g</option>
                      <option value="Pantoprazole 40 mg">
                        Pantoprazole 40 mg
                      </option>
                      <option value="Paracetamol 500 mg">
                        Paracetamol 500 mg
                      </option>
                    </NativeSelect>
                  </div>

                  <div>
                    <FieldLabel>Dosage</FieldLabel>
                    <Input
                      value={medicine.dosage}
                      onChange={(event) =>
                        updateMedicine(index, "dosage", event.target.value)
                      }
                      placeholder="e.g. as prescribed"
                      className="mt-2 h-11 rounded-xl border-slate-200 text-sm focus-visible:border-teal-600 focus-visible:ring-teal-600/20"
                    />
                  </div>

                  <div>
                    <FieldLabel>Frequency</FieldLabel>
                    <NativeSelect
                      value={medicine.frequency}
                      onChange={(event) =>
                        updateMedicine(index, "frequency", event.target.value)
                      }
                      className="mt-2 h-11 w-full rounded-xl border border-slate-200 bg-white px-3 text-sm text-slate-700 outline-none transition focus:border-teal-600 focus:ring-2 focus:ring-teal-600/10"
                    >
                      <option value="">Select frequency</option>
                      <option value="Once daily">Once daily</option>
                      <option value="Twice daily">Twice daily</option>
                      <option value="Three times daily">
                        Three times daily
                      </option>
                      <option value="Every 6 hours">Every 6 hours</option>
                      <option value="Every 8 hours">Every 8 hours</option>
                      <option value="As needed">As needed</option>
                    </NativeSelect>
                  </div>

                  <div>
                    <FieldLabel>Duration</FieldLabel>
                    <Input
                      value={medicine.duration}
                      onChange={(event) =>
                        updateMedicine(index, "duration", event.target.value)
                      }
                      placeholder="e.g. as prescribed"
                      className="mt-2 h-11 rounded-xl border-slate-200 text-sm focus-visible:border-teal-600 focus-visible:ring-teal-600/20"
                    />
                  </div>

                  <div className="md:col-span-2 xl:col-span-4">
                    <FieldLabel>Administration Instructions</FieldLabel>
                    <Input
                      value={medicine.instructions}
                      onChange={(event) =>
                        updateMedicine(
                          index,
                          "instructions",
                          event.target.value,
                        )
                      }
                      placeholder="Enter clinician-approved instructions"
                      className="mt-2 h-11 rounded-xl border-slate-200 text-sm focus-visible:border-teal-600 focus-visible:ring-teal-600/20"
                    />
                    <p className="mt-2 text-xs text-slate-400">
                      Follow the authorised prescription and hospital protocol.
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <button
            type="button"
            onClick={addMedicine}
            className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl border border-dashed border-slate-300 px-4 py-4 text-sm font-semibold text-slate-600 transition hover:border-teal-400 hover:bg-teal-50/50 hover:text-[#116B70]"
          >
            <Plus size={17} />
            Add another medicine
          </button>
        </section>

        {/* Summary and actions */}
        <section className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm sm:p-6">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-start gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-teal-50 text-[#116B70]">
                <FileText size={19} />
              </div>
              <div>
                <h2 className="text-sm font-bold text-slate-900">
                  Prescription Summary
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                  {medicines.length} medicine{" "}
                  {medicines.length === 1 ? "entry" : "entries"} added
                </p>
                <p className="mt-1 text-xs text-slate-400">
                  Review all entries before creating the prescription.
                </p>
              </div>
            </div>

            <div className="flex flex-col-reverse gap-3 sm:flex-row">
              <Button
                type="button"
                onClick={() => router.push("/pharmacy")}
                variant="outline"
                className="h-11 rounded-xl border-slate-200 px-5 font-semibold text-slate-600"
              >
                Cancel
              </Button>

              <Button
                type="button"
                onClick={submitPrescription}
                className="h-11 gap-2 rounded-xl bg-[#116B70] px-5 font-semibold text-white shadow-sm hover:bg-[#0D565B]"
              >
                <CheckCircle2 size={17} />
                Create Prescription
              </Button>
            </div>
          </div>

          <div className="mt-5 flex items-start gap-2 border-t border-slate-100 pt-4 text-xs leading-5 text-slate-500">
            <Clock3 size={14} className="mt-0.5 shrink-0" />
            <p>
              Demo workflow: this form currently logs the prescription in the
              browser console and displays a confirmation. It does not persist
              the prescription to the hospital database.
            </p>
          </div>
        </section>
      </div>
    </AppShell>
  );
}

function SectionHeading({
  icon,
  title,
  description,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
}) {
  return (
    <div className="flex items-start gap-3">
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-teal-50 text-[#116B70]">
        {icon}
      </div>
      <div>
        <h2 className="text-base font-bold text-slate-900">{title}</h2>
        <p className="mt-1 text-sm leading-5 text-slate-500">{description}</p>
      </div>
    </div>
  );
}

function FieldLabel({ children }: { children: React.ReactNode }) {
  return (
    <label className="block text-sm font-semibold text-slate-700">
      {children}
    </label>
  );
}

function HeaderDetail({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-start gap-3">
      <div className="mt-0.5 text-teal-200">{icon}</div>
      <div>
        <p className="text-xs text-slate-300">{label}</p>
        <p className="mt-1 text-sm font-semibold text-white">{value}</p>
      </div>
    </div>
  );
}