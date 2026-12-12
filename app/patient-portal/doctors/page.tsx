
"use client";

import {
  ArrowLeft,
  ArrowRight,
  CalendarDays,
  CheckCircle2,
  Clock3,
  Search,
  SlidersHorizontal,
  Star,
  Stethoscope,
  Video,
} from "lucide-react";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { apiRequest } from "@/lib/api";

type Doctor = {
  id: string;
  name: string;
  specialty: string;
  qualification: string;
  experience: number;
  fee: number;
  rating: number;
  reviews: number;
  availability: string;
  initials: string;
  color: string;
  availableToday: boolean;
};

export default function PatientDoctorsPage() {
  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [loading, setLoading] = useState(true);
  const [apiError, setApiError] = useState("");
  const [search, setSearch] = useState("");
  const [specialty, setSpecialty] = useState("All Specialties");
  const [todayOnly, setTodayOnly] = useState(false);
  const [sortBy, setSortBy] = useState("recommended");

  useEffect(() => {
    let active = true;
    void apiRequest<{ data: Array<{
      id: string;
      firstName: string;
      lastName: string;
      specialization: string;
      department: string;
      qualification: string | null;
      yearsOfExperience: number | null;
      consultationFee: number | string | null;
      availability: string;
    }> }>("/portal/patient/doctors")
      .then((response) => {
        if (!active) return;
        setDoctors(response.data.map((doctor, index) => {
          const firstName = doctor.firstName || "";
          const lastName = doctor.lastName || "";
          return {
            id: doctor.id,
            name: `Dr. ${firstName} ${lastName}`.trim(),
            specialty: doctor.specialization || doctor.department,
            qualification: doctor.qualification || "Qualification not listed",
            experience: doctor.yearsOfExperience ?? 0,
            fee: Number(doctor.consultationFee ?? 0),
            rating: 0,
            reviews: 0,
            availability: doctor.availability.replaceAll("_", " "),
            initials: `${firstName[0] ?? ""}${lastName[0] ?? ""}`,
            color: ["bg-teal-50 text-teal-700", "bg-blue-50 text-blue-700", "bg-rose-50 text-rose-700"][index % 3],
            availableToday: doctor.availability === "AVAILABLE",
          };
        }));
      })
      .catch((reason: unknown) => {
        if (active) setApiError(reason instanceof Error ? reason.message : "Unable to load doctors.");
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const specialties = ["All Specialties", ...Array.from(new Set(doctors.map((doctor) => doctor.specialty)))];

  const filteredDoctors = useMemo(() => {
    let result = doctors.filter((doctor) => {
      const query = search.trim().toLowerCase();

      const matchesSearch =
        !query ||
        doctor.name.toLowerCase().includes(query) ||
        doctor.specialty.toLowerCase().includes(query) ||
        doctor.qualification.toLowerCase().includes(query);

      const matchesSpecialty =
        specialty === "All Specialties" ||
        doctor.specialty === specialty;

      const matchesAvailability =
        !todayOnly || doctor.availableToday;

      return (
        matchesSearch &&
        matchesSpecialty &&
        matchesAvailability
      );
    });

    if (sortBy === "rating") {
      result = [...result].sort((a, b) => b.rating - a.rating);
    } else if (sortBy === "experience") {
      result = [...result].sort(
        (a, b) => b.experience - a.experience
      );
    } else if (sortBy === "fee") {
      result = [...result].sort((a, b) => a.fee - b.fee);
    }

    return result;
  }, [doctors, search, specialty, todayOnly, sortBy]);

  return (
    <main className="min-h-screen bg-[#F5F8FC] text-slate-800">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex h-[76px] max-w-[1440px] items-center justify-between px-4 sm:px-7 lg:px-10">
          <Link
            href="/patient-portal"
            className="flex items-center gap-2 text-sm font-semibold text-slate-600 transition hover:text-[#116B70]"
          >
            <ArrowLeft size={18} />
            <span className="hidden sm:inline">
              Patient Dashboard
            </span>
            <span className="sm:hidden">Dashboard</span>
          </Link>

          <Link
            href="/patient-portal"
            className="flex items-center gap-2.5"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#10243B] to-[#116B70] text-white">
              <Stethoscope size={21} />
            </div>
            <div>
              <p className="font-bold text-[#10243B]">
                Hospital OS
              </p>
              <p className="text-[11px] text-slate-500">
                Patient Portal
              </p>
            </div>
          </Link>
        </div>
      </header>

      <div className="space-y-7 py-7">
        <section className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-[#10243B] via-[#153D54] to-[#116B70] p-6 text-white sm:p-9">
          <div className="pointer-events-none absolute -right-8 -top-20 h-60 w-60 rounded-full border-[35px] border-white/[0.06]" />

          <div className="relative ">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-xs font-medium">
              <Stethoscope size={14} />
              Specialist care, made simple
            </span>

            <h1 className="mt-5 text-3xl font-bold tracking-tight sm:text-4xl">
              Find your doctor
            </h1>

            <p className="mt-3 max-w-xl text-sm leading-6 text-blue-50/80 sm:text-base">
              Discover experienced specialists, compare
              consultation fees, and find a doctor who fits
              your healthcare needs.
            </p>

            <div className="mt-6 flex flex-wrap gap-5 text-xs text-white/85 sm:text-sm">
              <span className="flex items-center gap-2">
                <CheckCircle2 size={16} />
                Active hospital profiles
              </span>
              <span className="flex items-center gap-2">
                <CalendarDays size={16} />
                Appointment preview
              </span>
              <span className="flex items-center gap-2">
                <Video size={16} />
                Consultation options
              </span>
            </div>
          </div>
        </section>

        <section className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <SummaryCard
            label="Listed specialists"
            value={String(doctors.length)}
            note="Across multiple specialties"
            icon={Stethoscope}
          />
          <SummaryCard
            label="Available today"
            value={String(
              doctors.filter((doctor) => doctor.availableToday).length
            )}
            note="Hospital availability status"
            icon={CalendarDays}
          />
          <SummaryCard
            label="Consultation fees"
            value={`₹${Math.min(
              ...doctors.map((doctor) => doctor.fee)
            )}+`}
            note="Starting consultation fee"
            icon={CheckCircle2}
          />
        </section>

        <section className="rounded-3xl border border-slate-200/80 bg-white p-4 shadow-sm sm:p-6">
          <div className="flex items-center gap-2">
            <SlidersHorizontal
              size={19}
              className="text-[#116B70]"
            />
            <h2 className="font-bold text-[#10243B]">
              Find the right specialist
            </h2>
          </div>

          <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-[1fr_1fr_180px]">
            <div className="relative">
              <Search
                size={18}
                className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
              />
              <input
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search doctor, specialty..."
                aria-label="Search doctors"
                className="h-12 w-full rounded-xl border border-slate-200 bg-slate-50/70 pl-10 pr-4 text-sm outline-none transition placeholder:text-slate-400 focus:border-[#116B70] focus:bg-white focus:ring-4 focus:ring-teal-50"
              />
            </div>

            <select
              value={specialty}
              onChange={(event) => setSpecialty(event.target.value)}
              aria-label="Filter by specialty"
              className="h-12 rounded-xl border border-slate-200 bg-slate-50/70 px-3 text-sm outline-none transition focus:border-[#116B70] focus:ring-4 focus:ring-teal-50"
            >
              {specialties.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>

            <select
              value={sortBy}
              onChange={(event) => setSortBy(event.target.value)}
              aria-label="Sort doctors"
              className="h-12 rounded-xl border border-slate-200 bg-slate-50/70 px-3 text-sm outline-none transition focus:border-[#116B70] focus:ring-4 focus:ring-teal-50"
            >
              <option value="recommended">Recommended</option>
              <option value="rating">Highest rated</option>
              <option value="experience">Most experienced</option>
              <option value="fee">Lowest fee</option>
            </select>
          </div>

          <label className="mt-4 inline-flex cursor-pointer items-center gap-2.5 text-sm text-slate-600">
            <input
              type="checkbox"
              checked={todayOnly}
              onChange={(event) =>
                setTodayOnly(event.target.checked)
              }
              className="h-4 w-4 accent-[#116B70]"
            />
            Available today only
          </label>
        </section>

        <section>
          <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#116B70]">
                Meet your care team
              </p>
              <h2 className="mt-1 text-xl font-bold text-[#10243B]">
                Our specialists
              </h2>
            </div>
            <p className="text-sm text-slate-500">
              {filteredDoctors.length}{" "}
              {filteredDoctors.length === 1 ? "doctor" : "doctors"} found
            </p>
          </div>

          {apiError ? (
            <p role="alert" className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">{apiError}</p>
          ) : loading ? (
            <p className="p-8 text-center text-sm text-slate-500">Loading doctors...</p>
          ) : filteredDoctors.length > 0 ? (
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
              {filteredDoctors.map((doctor) => (
                <DoctorCard key={doctor.id} doctor={doctor} />
              ))}
            </div>
          ) : (
            <div className="rounded-3xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-100 text-slate-500">
                <Search size={24} />
              </div>
              <h3 className="mt-4 font-bold text-[#10243B]">
                No doctors found
              </h3>
              <p className="mt-2 text-sm text-slate-500">
                Try changing your search or specialty filters.
              </p>
              <button
                onClick={() => {
                  setSearch("");
                  setSpecialty("All Specialties");
                  setTodayOnly(false);
                  setSortBy("recommended");
                }}
                className="mt-5 rounded-xl bg-[#10243B] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#163D55]"
              >
                Clear filters
              </button>
            </div>
          )}
        </section>

        <section className="flex flex-col items-start justify-between gap-4 rounded-3xl border border-teal-100 bg-teal-50/70 p-5 sm:flex-row sm:items-center sm:p-7">
          <div>
            <h2 className="font-bold text-[#10243B]">
              Not sure which specialist to choose?
            </h2>
            <p className="mt-1 text-sm leading-6 text-slate-600">
              Contact the hospital support team for help
              finding the right care.
            </p>
          </div>
          <a
            href="mailto:support@example.com"
            className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-[#116B70] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#0D575B]"
          >
            Contact support <ArrowRight size={16} />
          </a>
        </section>

        <footer className="border-t border-slate-200 pt-5 text-xs text-slate-400">
          Hospital OS · Patient Portal · Doctor directory preview
        </footer>
      </div>
    </main>
  );
}

function SummaryCard({
  label,
  value,
  note,
  icon: Icon,
}: {
  label: string;
  value: string;
  note: string;
  icon: typeof Stethoscope;
}) {
  return (
    <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-sm text-slate-500">{label}</p>
          <p className="mt-2 text-3xl font-bold tracking-tight text-[#10243B]">
            {value}
          </p>
        </div>
        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-teal-50 text-[#116B70]">
          <Icon size={21} />
        </div>
      </div>
      <p className="mt-3 text-xs text-slate-500">{note}</p>
    </div>
  );
}

function DoctorCard({ doctor }: { doctor: Doctor }) {
  return (
    <article className="group overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-sm transition duration-200 hover:-translate-y-1 hover:border-teal-100 hover:shadow-lg hover:shadow-slate-900/5">
      <div className="h-1.5 bg-gradient-to-r from-[#10243B] to-[#116B70]" />

      <div className="p-5 sm:p-6">
        <div className="flex items-start gap-4">
          <div
            className={`flex h-[68px] w-[68px] shrink-0 items-center justify-center rounded-2xl text-xl font-bold ${doctor.color}`}
          >
            {doctor.initials}
          </div>

          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-2 py-1 text-[10px] font-semibold text-slate-600">
                <CheckCircle2 size={11} />
                Hospital profile
              </span>
              {doctor.availableToday && (
                <span className="rounded-full bg-teal-50 px-2 py-1 text-[10px] font-semibold text-[#116B70]">
                  Available today
                </span>
              )}
            </div>
            <h3 className="mt-2 font-bold text-[#10243B]">
              {doctor.name}
            </h3>
            <p className="mt-1 text-sm font-medium text-[#116B70]">
              {doctor.specialty}
            </p>
          </div>
        </div>

        <p className="mt-5 min-h-5 text-xs leading-5 text-slate-500">
          {doctor.qualification}
        </p>

        <div className="mt-4 grid grid-cols-2 gap-3 rounded-2xl bg-slate-50 p-3.5">
          <div>
            <p className="text-[11px] text-slate-500">Experience</p>
            <p className="mt-1 text-sm font-semibold text-[#10243B]">
              {doctor.experience} years
            </p>
          </div>
          <div>
            <p className="text-[11px] text-slate-500">
              Consultation fee
            </p>
            <p className="mt-1 text-sm font-semibold text-[#10243B]">
              ₹{doctor.fee}
            </p>
          </div>
          <div className="col-span-2 flex items-center gap-1.5 border-t border-slate-200 pt-3">
            {doctor.reviews > 0 && <Star size={15} className="fill-amber-400 text-amber-400" />}
            <span className="text-sm font-bold text-[#10243B]">
              {doctor.reviews > 0 ? doctor.rating : "Not rated"}
            </span>
            <span className="text-xs text-slate-500">
              {doctor.reviews > 0 ? `${doctor.reviews} reviews` : "Ratings unavailable"}
            </span>
          </div>
        </div>

        <div className="mt-4 flex items-center gap-2 rounded-xl border border-slate-100 px-3 py-3">
          <Clock3 size={16} className="shrink-0 text-[#116B70]" />
          <div>
            <p className="text-[10px] text-slate-500">
              Availability
            </p>
            <p className="mt-0.5 text-xs font-semibold text-[#10243B]">
              {doctor.availability}
            </p>
          </div>
        </div>

        <div className="mt-5 grid grid-cols-2 gap-3">
          <Link
            href={`/patient-portal/doctors/${doctor.id}`}
            className="inline-flex items-center justify-center rounded-xl border border-slate-200 px-3 py-3 text-sm font-semibold text-[#10243B] transition hover:border-teal-200 hover:bg-teal-50/50"
          >
            View profile
          </Link>
          <Link
            href={`/patient-portal/appointments/new?doctorId=${doctor.id}`}
            className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#10243B] px-3 py-3 text-sm font-semibold text-white transition hover:bg-[#116B70]"
          >
            Book visit <ArrowRight size={15} />
          </Link>
        </div>
      </div>
    </article>
  );
}