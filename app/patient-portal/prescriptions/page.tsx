
"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import {
  ArrowRight,
  CalendarDays,
  CheckCircle2,
  ChevronRight,
  Clock3,
  Download,
  FileText,
  Info,
  Pill,
  Search,
  ShieldCheck,
} from "lucide-react";

type Prescription = {
  id: string;
  medicine: string;
  dosage: string;
  frequency: string;
  duration: string;
  instructions: string;
};

type PrescriptionOrder = {
  id: string;
  doctor: string;
  specialty: string;
  date: string;
  status: "Active" | "Completed";
  medicines: Prescription[];
};

const prescriptionOrders: PrescriptionOrder[] = [
  {
    id: "RX-2026-001",
    doctor: "Dr. Priya Rao",
    specialty: "General Medicine",
    date: "Sep 28, 2026",
    status: "Active",
    medicines: [
      {
        id: "MED-001",
        medicine: "Paracetamol",
        dosage: "500 mg",
        frequency: "As prescribed",
        duration: "3 days",
        instructions: "Follow the prescribing doctor's directions.",
      },
      {
        id: "MED-002",
        medicine: "Vitamin D3",
        dosage: "As prescribed",
        frequency: "Once daily",
        duration: "30 days",
        instructions: "Take only according to the prescription label.",
      },
    ],
  },
  {
    id: "RX-2026-002",
    doctor: "Dr. Arjun Mehta",
    specialty: "Cardiology",
    date: "Aug 16, 2026",
    status: "Completed",
    medicines: [
      {
        id: "MED-003",
        medicine: "Cardiology medication",
        dosage: "As prescribed",
        frequency: "As directed",
        duration: "As prescribed",
        instructions: "Refer to the original prescription for instructions.",
      },
    ],
  },
];

export default function PrescriptionsPage() {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<"All" | "Active" | "Completed">("All");

  const filteredOrders = useMemo(() => {
    const query = search.trim().toLowerCase();

    return prescriptionOrders.filter((order) => {
      const matchesStatus = filter === "All" || order.status === filter;
      const matchesSearch =
        !query ||
        order.id.toLowerCase().includes(query) ||
        order.doctor.toLowerCase().includes(query) ||
        order.medicines.some((medicine) =>
          medicine.medicine.toLowerCase().includes(query),
        );

      return matchesStatus && matchesSearch;
    });
  }, [search, filter]);

  const activeCount = prescriptionOrders.filter(
    (order) => order.status === "Active",
  ).length;

  const medicineCount = prescriptionOrders.reduce(
    (total, order) => total + order.medicines.length,
    0,
  );

  return (
    <div className="mx-auto max-w-7xl space-y-7">
      <section className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <div className="mb-2 flex items-center gap-2 text-sm text-slate-500">
            <Link href="/patient-portal" className="hover:text-teal-700">
              Dashboard
            </Link>
            <ChevronRight size={15} />
            <span>Prescriptions</span>
          </div>

          <h2 className="text-2xl font-bold text-[#10243B] sm:text-3xl">
            My Prescriptions
          </h2>
          <p className="mt-2 text-sm leading-6 text-slate-500">
            Review prescription history and medication instructions provided
            by your healthcare team.
          </p>
        </div>

        <div className="inline-flex items-center gap-2 self-start rounded-xl border border-teal-100 bg-teal-50 px-4 py-3 text-sm text-teal-800 sm:self-auto">
          <ShieldCheck size={19} />
          Private health information
        </div>
      </section>

      <section className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <div className="flex items-center justify-between">
            <p className="text-sm text-slate-500">Prescription Orders</p>
            <div className="rounded-xl bg-blue-50 p-3 text-blue-700">
              <FileText size={20} />
            </div>
          </div>
          <p className="mt-3 text-3xl font-bold text-[#10243B]">
            {prescriptionOrders.length}
          </p>
          <p className="mt-1 text-xs text-slate-500">Sample records</p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <div className="flex items-center justify-between">
            <p className="text-sm text-slate-500">Active Orders</p>
            <div className="rounded-xl bg-emerald-50 p-3 text-emerald-700">
              <CheckCircle2 size={20} />
            </div>
          </div>
          <p className="mt-3 text-3xl font-bold text-[#10243B]">
            {activeCount}
          </p>
          <p className="mt-1 text-xs text-slate-500">
            Check the actual prescription label
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <div className="flex items-center justify-between">
            <p className="text-sm text-slate-500">Listed Medicines</p>
            <div className="rounded-xl bg-violet-50 p-3 text-violet-700">
              <Pill size={20} />
            </div>
          </div>
          <p className="mt-3 text-3xl font-bold text-[#10243B]">
            {medicineCount}
          </p>
          <p className="mt-1 text-xs text-slate-500">Across sample orders</p>
        </div>
      </section>

      <section className="rounded-2xl border border-slate-200 bg-white">
        <div className="border-b border-slate-100 p-5 sm:p-6">
          <h3 className="font-bold text-[#10243B]">Prescription History</h3>
          <p className="mt-1 text-sm text-slate-500">
            Search by medicine, doctor, or prescription number.
          </p>

          <div className="mt-5 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="relative w-full sm:max-w-sm">
              <Search
                size={18}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
              />
              <input
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search prescriptions..."
                aria-label="Search prescriptions"
                className="w-full rounded-xl border border-slate-200 py-3 pl-10 pr-4 text-sm outline-none focus:border-teal-600 focus:ring-2 focus:ring-teal-100"
              />
            </div>

            <div className="flex flex-wrap gap-2">
              {(["All", "Active", "Completed"] as const).map((status) => (
                <button
                  key={status}
                  type="button"
                  onClick={() => setFilter(status)}
                  className={`rounded-xl px-4 py-2.5 text-sm font-medium transition ${
                    filter === status
                      ? "bg-[#116B70] text-white"
                      : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                  }`}
                >
                  {status}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="space-y-5 p-4 sm:p-6">
          {filteredOrders.map((order) => (
            <article
              key={order.id}
              className="overflow-hidden rounded-2xl border border-slate-200"
            >
              <div className="flex flex-col gap-4 border-b border-slate-100 bg-slate-50/70 p-5 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-lg bg-white px-2.5 py-1 text-xs font-semibold text-slate-700 ring-1 ring-slate-200">
                      {order.id}
                    </span>
                    <span
                      className={`rounded-full px-2.5 py-1 text-xs font-medium ${
                        order.status === "Active"
                          ? "bg-emerald-50 text-emerald-700"
                          : "bg-slate-200 text-slate-600"
                      }`}
                    >
                      {order.status}
                    </span>
                  </div>
                  <h4 className="mt-3 font-semibold text-[#10243B]">
                    {order.doctor}
                  </h4>
                  <p className="mt-1 text-sm text-slate-500">
                    {order.specialty}
                  </p>
                </div>

                <div className="flex items-center gap-2 text-sm text-slate-500">
                  <CalendarDays size={17} />
                  {order.date}
                </div>
              </div>

              <div className="divide-y divide-slate-100">
                {order.medicines.map((medicine) => (
                  <div key={medicine.id} className="p-5">
                    <div className="flex items-start gap-3">
                      <div className="rounded-xl bg-teal-50 p-3 text-teal-700">
                        <Pill size={21} />
                      </div>

                      <div className="min-w-0 flex-1">
                        <h5 className="font-semibold text-[#10243B]">
                          {medicine.medicine}
                        </h5>
                        <p className="mt-1 text-sm text-slate-500">
                          {medicine.dosage}
                        </p>

                        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
                          <div>
                            <p className="text-xs text-slate-400">Frequency</p>
                            <p className="mt-1 text-sm font-medium text-slate-700">
                              {medicine.frequency}
                            </p>
                          </div>
                          <div>
                            <p className="text-xs text-slate-400">Duration</p>
                            <p className="mt-1 text-sm font-medium text-slate-700">
                              {medicine.duration}
                            </p>
                          </div>
                          <div>
                            <p className="text-xs text-slate-400">Instructions</p>
                            <p className="mt-1 text-sm text-slate-700">
                              {medicine.instructions}
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex items-center gap-2 border-t border-slate-100 bg-white px-5 py-3 text-xs text-slate-500">
                <Info size={15} />
                Refer to your original prescription for medical instructions.
              </div>
            </article>
          ))}

          {filteredOrders.length === 0 && (
            <div className="py-14 text-center">
              <Pill className="mx-auto text-slate-300" size={38} />
              <h4 className="mt-4 font-semibold text-[#10243B]">
                No prescriptions found
              </h4>
              <p className="mt-1 text-sm text-slate-500">
                Try a different search term or status.
              </p>
            </div>
          )}
        </div>

        <div className="border-t border-slate-100 bg-slate-50/70 px-5 py-4 text-xs text-slate-500">
          Demonstration data only · Prescription downloads and pharmacy
          integration will be added when the backend is connected.
        </div>
      </section>

      <section className="flex flex-col gap-4 rounded-2xl border border-amber-200 bg-amber-50 p-5 sm:flex-row sm:items-start sm:p-6">
        <div className="rounded-xl bg-white p-3 text-amber-700">
          <Clock3 size={21} />
        </div>
        <div>
          <h3 className="font-semibold text-[#10243B]">
            Medication safety reminder
          </h3>
          <p className="mt-1 text-sm leading-6 text-slate-600">
            This page contains sample information, not a valid prescription.
            Always follow the instructions from your treating clinician and
            the actual medication label. Do not start, stop, or change
            medication based on this demonstration page.
          </p>
        </div>
      </section>

      <div className="flex flex-wrap gap-3">
        <Link
          href="/patient-portal/records"
          className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-50"
        >
          View Medical Records
          <ArrowRight size={16} />
        </Link>
        <button
          type="button"
          disabled
          title="Download will be available after API integration"
          className="inline-flex cursor-not-allowed items-center gap-2 rounded-xl bg-slate-100 px-4 py-3 text-sm font-semibold text-slate-400"
        >
          <Download size={16} />
          Download Prescription
        </button>
      </div>
    </div>
  );
}
