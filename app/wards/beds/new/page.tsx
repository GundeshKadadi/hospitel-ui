"use client";

import { useEffect, useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  ArrowLeft,
  BedDouble,
  Building2,
  CheckCircle2,
  LoaderCircle,
} from "lucide-react";

import AppShell from "@/components/layout/app-shell";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { NativeSelect } from "@/components/ui/native-select";
import { Textarea } from "@/components/ui/textarea";
import { apiUrl } from "@/lib/api";

type Ward = {
  id: string;
  name: string;
  department: string;
  floor: string | null;
};

type ApiResponse<T> = {
  success: boolean;
  message?: string;
  data: T;
};

export default function NewBedPage() {
  const router = useRouter();

  const [wards, setWards] = useState<Ward[]>([]);
  const [wardId, setWardId] = useState("");
  const [bedNumber, setBedNumber] = useState("");
  const [notes, setNotes] = useState("");
  const [loadingWards, setLoadingWards] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;

    async function loadWards() {
      try {
        const response = await fetch(apiUrl("/wards"), { credentials: "include" });
        const result = (await response.json()) as ApiResponse<Ward[]>;

        if (!response.ok || !result.success) {
          throw new Error(result.message || "Unable to load wards.");
        }

        if (!cancelled) {
          setWards(result.data);
        }
      } catch (err) {
        if (!cancelled) {
          setError(
            err instanceof Error
              ? err.message
              : "Unable to load wards. Check whether the API is running.",
          );
        }
      } finally {
        if (!cancelled) setLoadingWards(false);
      }
    }

    void loadWards();

    return () => {
      cancelled = true;
    };
  }, []);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");

    if (!wardId) {
      setError("Please select a ward.");
      return;
    }

    if (!bedNumber.trim()) {
      setError("Bed number is required.");
      return;
    }

    setSaving(true);

    try {
      const response = await fetch(apiUrl("/beds"), {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          wardId,
          bedNumber: bedNumber.trim(),
          notes: notes.trim() || undefined,
        }),
      });

      const result = (await response.json()) as ApiResponse<unknown>;

      if (!response.ok || !result.success) {
        throw new Error(result.message || "Unable to create bed.");
      }

      router.push("/wards");
      router.refresh();
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Unable to create bed.",
      );
    } finally {
      setSaving(false);
    }
  }

  return (
    <AppShell>
      <div className="mx-auto space-y-6">
        <Link
          href="/wards"
          className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 transition hover:text-teal-700"
        >
          <ArrowLeft size={16} />
          Back to Beds &amp; Wards
        </Link>

        <section className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-[#10243B] via-[#163653] to-[#116B70] p-6 text-white shadow-sm sm:p-8">
          <div className="relative flex items-start gap-4">
            <div className="hidden h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-white/10 text-teal-200 sm:flex">
              <BedDouble size={24} />
            </div>

            <div>
              <div className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-teal-100">
                <Building2 size={14} />
                Bed management
              </div>

              <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
                Add New Bed
              </h1>

              <p className="mt-2 max-w-xl text-sm leading-6 text-slate-200">
                Register a bed under an active ward. New beds start with
                the Available status.
              </p>
            </div>
          </div>
        </section>

        <form
          onSubmit={handleSubmit}
          className="space-y-6"
        >
          <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7">
            <div className="border-b border-slate-100 pb-4">
              <h2 className="text-base font-bold text-[#10243B]">
                Bed information
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                Enter the bed identifier and select its ward.
              </p>
            </div>

            <div className="mt-6 grid gap-5 md:grid-cols-2">
              <div>
                <label
                  htmlFor="wardId"
                  className="mb-2 block text-sm font-medium text-slate-700"
                >
                  Ward <span className="text-rose-600">*</span>
                </label>

                <NativeSelect
                  id="wardId"
                  value={wardId}
                  onChange={(event) => setWardId(event.target.value)}
                  required
                  disabled={loadingWards || wards.length === 0}
                  className="h-11 w-full rounded-xl border border-slate-200 bg-white px-3 text-sm"
                >
                  <option value="">
                    {loadingWards ? "Loading wards..." : "Select ward"}
                  </option>

                  {wards.map((ward) => (
                    <option key={ward.id} value={ward.id}>
                      {ward.name}
                      {ward.floor ? ` — ${ward.floor}` : ""}
                    </option>
                  ))}
                </NativeSelect>

                {!loadingWards && wards.length === 0 && !error && (
                  <p className="mt-2 text-xs text-amber-700">
                    No active wards found. Create a ward before adding a bed.
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="bedNumber"
                  className="mb-2 block text-sm font-medium text-slate-700"
                >
                  Bed number <span className="text-rose-600">*</span>
                </label>

                <Input
                  id="bedNumber"
                  value={bedNumber}
                  onChange={(event) => setBedNumber(event.target.value)}
                  placeholder="e.g. C-209"
                  required
                  maxLength={30}
                  className="h-11 rounded-xl border-slate-200"
                />

                <p className="mt-2 text-xs text-slate-500">
                  Bed numbers must be unique within the selected ward.
                </p>
              </div>

              <div className="md:col-span-2">
                <label
                  htmlFor="notes"
                  className="mb-2 block text-sm font-medium text-slate-700"
                >
                  Notes
                </label>

                <Textarea
                  id="notes"
                  value={notes}
                  onChange={(event) => setNotes(event.target.value)}
                  placeholder="Optional bed information..."
                  rows={4}
                  maxLength={500}
                  className="min-h-28 rounded-xl border-slate-200"
                />
              </div>
            </div>

            <div className="mt-5 flex items-start gap-3 rounded-xl border border-teal-100 bg-teal-50/70 p-4">
              <CheckCircle2
                size={18}
                className="mt-0.5 shrink-0 text-teal-700"
              />
              <div>
                <p className="text-sm font-semibold text-teal-900">
                  Initial status: Available
                </p>
                <p className="mt-1 text-xs leading-5 text-teal-800">
                  Bed occupancy is managed by the admission workflow.
                  You cannot manually mark a bed as occupied here.
                </p>
              </div>
            </div>

            {error && (
              <div
                role="alert"
                className="mt-5 rounded-xl border border-rose-200 bg-rose-50 p-3 text-sm text-rose-700"
              >
                {error}
              </div>
            )}

            <div className="mt-7 flex flex-col-reverse justify-end gap-3 border-t border-slate-100 pt-5 sm:flex-row">
              <Button
                type="button"
                variant="outline"
                onClick={() => router.push("/wards")}
                className="h-11 rounded-xl px-5"
                disabled={saving}
              >
                Cancel
              </Button>

              <Button
                type="submit"
                disabled={saving || loadingWards || wards.length === 0}
                className="h-11 gap-2 rounded-xl bg-[#116B70] px-6 font-semibold text-white hover:bg-[#0d565a]"
              >
                {saving ? (
                  <>
                    <LoaderCircle size={16} className="animate-spin" />
                    Saving bed...
                  </>
                ) : (
                  <>
                    <BedDouble size={16} />
                    Create Bed
                  </>
                )}
              </Button>
            </div>
          </section>
        </form>
      </div>
    </AppShell>
  );
}