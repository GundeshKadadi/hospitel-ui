
"use client";

import Link from "next/link";
import { useState } from "react";
import {
  ArrowDownToLine,
  CalendarDays,
  ChevronRight,
  ClipboardList,
  FileText,
  FlaskConical,
  HeartPulse,
  Search,
  ShieldCheck,
} from "lucide-react";

type RecordCategory = "All Records" | "Lab Reports" | "Consultations" | "Prescriptions";

type MedicalRecord = {
  id: string;
  title: string;
  category: Exclude<RecordCategory, "All Records">;
  date: string;
  doctor: string;
  description: string;
  status: string;
};

const records: MedicalRecord[] = [
  {
    id: "MR-1001",
    title: "Complete Blood Count",
    category: "Lab Reports",
    date: "Oct 05, 2026",
    doctor: "Laboratory Department",
    description: "Blood test report",
    status: "Completed",
  },
  {
    id: "MR-1002",
    title: "General Consultation",
    category: "Consultations",
    date: "Sep 28, 2026",
    doctor: "Dr. Priya Rao",
    description: "Consultation summary",
    status: "Completed",
  },
  {
    id: "MR-1003",
    title: "Medication Prescription",
    category: "Prescriptions",
    date: "Sep 28, 2026",
    doctor: "Dr. Priya Rao",
    description: "Prescribed medications",
    status: "Active",
  },
  {
    id: "MR-1004",
    title: "Lipid Profile",
    category: "Lab Reports",
    date: "Aug 16, 2026",
    doctor: "Laboratory Department",
    description: "Cholesterol and lipid test",
    status: "Completed",
  },
  {
    id: "MR-1005",
    title: "Cardiology Follow-up",
    category: "Consultations",
    date: "Jul 22, 2026",
    doctor: "Dr. Arjun Mehta",
    description: "Follow-up consultation summary",
    status: "Completed",
  },
];

const categories: RecordCategory[] = [
  "All Records",
  "Lab Reports",
  "Consultations",
  "Prescriptions",
];

function getRecordIcon(category: MedicalRecord["category"]) {
  if (category === "Lab Reports") return FlaskConical;
  if (category === "Prescriptions") return HeartPulse;
  return ClipboardList;
}

export default function MedicalRecordsPage() {
  const [activeCategory, setActiveCategory] =
    useState<RecordCategory>("All Records");
  const [search, setSearch] = useState("");

  const filteredRecords = records.filter((record) => {
    const matchesCategory =
      activeCategory === "All Records" ||
      record.category === activeCategory;

    const query = search.trim().toLowerCase();
    const matchesSearch =
      !query ||
      record.title.toLowerCase().includes(query) ||
      record.doctor.toLowerCase().includes(query) ||
      record.id.toLowerCase().includes(query);

    return matchesCategory && matchesSearch;
  });

  return (
    <div className="mx-auto max-w-7xl space-y-7">
      <section className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <div className="mb-2 flex items-center gap-2 text-sm text-slate-500">
            <Link href="/patient-portal" className="hover:text-teal-700">
              Dashboard
            </Link>
            <ChevronRight size={15} />
            <span>Medical Records</span>
          </div>

          <h2 className="text-2xl font-bold text-[#10243B] sm:text-3xl">
            My Medical Records
          </h2>
          <p className="mt-2 text-sm leading-6 text-slate-500">
            Review your reports, consultation summaries, and prescriptions.
          </p>
        </div>

        <div className="flex items-center gap-2 self-start rounded-xl border border-teal-100 bg-teal-50 px-4 py-3 text-sm text-teal-800 sm:self-auto">
          <ShieldCheck size={19} />
          <span>Private health information</span>
        </div>
      </section>

      <section className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        {[
          {
            label: "Total Records",
            value: records.length,
            icon: FileText,
            color: "bg-blue-50 text-blue-700",
          },
          {
            label: "Lab Reports",
            value: records.filter((r) => r.category === "Lab Reports").length,
            icon: FlaskConical,
            color: "bg-violet-50 text-violet-700",
          },
          {
            label: "Consultations",
            value: records.filter((r) => r.category === "Consultations").length,
            icon: ClipboardList,
            color: "bg-teal-50 text-teal-700",
          },
        ].map(({ label, value, icon: Icon, color }) => (
          <div
            key={label}
            className="rounded-2xl border border-slate-200 bg-white p-5"
          >
            <div className="flex items-center justify-between">
              <p className="text-sm text-slate-500">{label}</p>
              <div className={`rounded-xl p-3 ${color}`}>
                <Icon size={20} />
              </div>
            </div>
            <p className="mt-3 text-3xl font-bold text-[#10243B]">{value}</p>
          </div>
        ))}
      </section>

      <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
        <div className="border-b border-slate-100 p-5 sm:p-6">
          <h3 className="font-bold text-[#10243B]">Record History</h3>
          <p className="mt-1 text-sm text-slate-500">
            Search and filter your available health documents.
          </p>

          <div className="mt-5 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="relative w-full lg:max-w-sm">
              <Search
                size={18}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
              />
              <input
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search records or doctor..."
                aria-label="Search medical records"
                className="w-full rounded-xl border border-slate-200 py-3 pl-10 pr-4 text-sm outline-none transition focus:border-teal-600 focus:ring-2 focus:ring-teal-100"
              />
            </div>

            <div className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  className={`rounded-xl px-3 py-2 text-sm font-medium transition ${
                    activeCategory === category
                      ? "bg-[#116B70] text-white"
                      : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="divide-y divide-slate-100">
          {filteredRecords.map((record) => {
            const Icon = getRecordIcon(record.category);

            return (
              <div
                key={record.id}
                className="flex flex-col gap-4 p-5 transition hover:bg-slate-50/70 sm:flex-row sm:items-center sm:justify-between sm:p-6"
              >
                <div className="flex items-start gap-4">
                  <div className="rounded-2xl bg-slate-100 p-3 text-slate-600">
                    <Icon size={22} />
                  </div>

                  <div>
                    <h4 className="font-semibold text-[#10243B]">
                      {record.title}
                    </h4>
                    <p className="mt-1 text-sm text-slate-500">
                      {record.description}
                    </p>
                    <p className="mt-2 text-xs text-slate-500">
                      {record.doctor}
                    </p>

                    <div className="mt-3 flex flex-wrap items-center gap-3">
                      <span className="inline-flex items-center gap-1.5 text-xs text-slate-500">
                        <CalendarDays size={14} />
                        {record.date}
                      </span>
                      <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs text-slate-600">
                        {record.category}
                      </span>
                      <span
                        className={`rounded-full px-2.5 py-1 text-xs font-medium ${
                          record.status === "Active"
                            ? "bg-emerald-50 text-emerald-700"
                            : "bg-blue-50 text-blue-700"
                        }`}
                      >
                        {record.status}
                      </span>
                    </div>
                  </div>
                </div>

                <button
                  type="button"
                  disabled
                  title="Document downloads will be enabled after backend integration"
                  className="inline-flex shrink-0 cursor-not-allowed items-center justify-center gap-2 rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-medium text-slate-400"
                >
                  <ArrowDownToLine size={17} />
                  Download
                </button>
              </div>
            );
          })}

          {filteredRecords.length === 0 && (
            <div className="px-6 py-14 text-center">
              <FileText className="mx-auto text-slate-300" size={36} />
              <h4 className="mt-4 font-semibold text-[#10243B]">
                No records found
              </h4>
              <p className="mt-1 text-sm text-slate-500">
                Try another search term or category.
              </p>
            </div>
          )}
        </div>

        <div className="border-t border-slate-100 bg-slate-50/70 px-5 py-4 text-xs text-slate-500">
          Showing {filteredRecords.length} of {records.length} sample records
        </div>
      </section>

      <section className="rounded-2xl border border-teal-100 bg-teal-50/70 p-5 sm:p-6">
        <div className="flex items-start gap-3">
          <div className="rounded-xl bg-white p-3 text-teal-700">
            <ShieldCheck size={21} />
          </div>
          <div>
            <h3 className="font-semibold text-[#10243B]">
              Keep your health information secure
            </h3>
            <p className="mt-1 text-sm leading-6 text-slate-600">
              These entries are demonstration data. Real medical records,
              access permissions, and secure document downloads will be
              connected to the hospital API later.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
