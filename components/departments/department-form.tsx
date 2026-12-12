"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  AlertCircle,
  ArrowLeft,
  CheckCircle2,
  LoaderCircle,
  Save,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Card,
  CardContent,
} from "@/components/ui/card";
import { apiUrl } from "@/lib/api";

export function DepartmentForm() {
  const router = useRouter();

  const [name, setName] = useState("");
  const [code, setCode] = useState("");
  const [description, setDescription] = useState("");
  const [isActive, setIsActive] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setSuccess("");

    const trimmedName = name.trim();
    const trimmedCode = code.trim().toUpperCase();

    if (!trimmedName || !trimmedCode) {
      setError("Department name and department code are required.");
      return;
    }

    setLoading(true);

    try {
      const response = await fetch(apiUrl("/departments"), {
        method: "POST",
        credentials: "include",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: trimmedName,
          code: trimmedCode,
          description: description.trim() || null,
          isActive,
        }),
      });

      const result = await response.json().catch(() => null);

      if (!response.ok) {
        throw new Error(
          result?.error ||
            result?.message ||
            "Unable to create department. Please try again."
        );
      }

      setSuccess("Department created successfully.");

      router.push("/departments");
      router.refresh();
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong while creating the department."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {error && (
        <div
          role="alert"
          className="flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {success && (
        <div
          role="status"
          className="flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-700"
        >
          <CheckCircle2 className="h-4 w-4 shrink-0" />
          {success}
        </div>
      )}

      <div className="grid gap-6 md:grid-cols-2">
        <div className="space-y-2">
          <label
            htmlFor="departmentName"
            className="text-sm font-medium text-slate-800"
          >
            Department name <span className="text-red-500">*</span>
          </label>
          <Input
            id="departmentName"
            value={name}
            onChange={(event) => setName(event.target.value)}
            placeholder="e.g. Cardiology"
            required
            maxLength={100}
            disabled={loading}
          />
          <p className="text-xs text-slate-500">
            Enter the official name used by the hospital.
          </p>
        </div>

        <div className="space-y-2">
          <label
            htmlFor="departmentCode"
            className="text-sm font-medium text-slate-800"
          >
            Department code <span className="text-red-500">*</span>
          </label>
          <Input
            id="departmentCode"
            value={code}
            onChange={(event) =>
              setCode(event.target.value.toUpperCase())
            }
            placeholder="e.g. CARD"
            required
            maxLength={20}
            disabled={loading}
          />
          <p className="text-xs text-slate-500">
            Use a short, unique code such as CARD or EMER.
          </p>
        </div>

        <div className="space-y-2 md:col-span-2">
          <label
            htmlFor="departmentDescription"
            className="text-sm font-medium text-slate-800"
          >
            Description
          </label>
          <textarea
            id="departmentDescription"
            value={description}
            onChange={(event) => setDescription(event.target.value)}
            placeholder="Describe the department's services and responsibilities..."
            rows={4}
            maxLength={500}
            disabled={loading}
            className="flex w-full rounded-xl border border-slate-200 bg-white px-3 py-3 text-sm outline-none transition placeholder:text-slate-400 focus-visible:border-[#116B70] focus-visible:ring-2 focus-visible:ring-[#116B70]/20 disabled:cursor-not-allowed disabled:opacity-60"
          />
          <p className="text-xs text-slate-500">
            Optional. Maximum 500 characters.
          </p>
        </div>

        <div className="md:col-span-2">
          <Card className="border-slate-200 shadow-none">
            <CardContent className="flex items-center justify-between gap-4 p-4">
              <div>
                <p className="text-sm font-medium text-slate-800">
                  Department status
                </p>
                <p className="mt-1 text-xs text-slate-500">
                  Decide whether this department is currently active.
                </p>
              </div>

              <label className="flex cursor-pointer items-center gap-2 text-sm font-medium text-slate-700">
                <input
                  type="checkbox"
                  checked={isActive}
                  onChange={(event) => setIsActive(event.target.checked)}
                  disabled={loading}
                  className="h-4 w-4 accent-[#116B70]"
                />
                Active
              </label>
            </CardContent>
          </Card>
        </div>
      </div>

      <div className="flex flex-col-reverse gap-3 border-t border-slate-100 pt-5 sm:flex-row sm:justify-between">
        <Button
          type="button"
          variant="outline"
          className="rounded-xl"
          disabled={loading}
        >
          <Link href="/departments">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Cancel
          </Link>
        </Button>

        <Button
          type="submit"
          disabled={loading}
          className="rounded-xl bg-[#116B70] text-white hover:bg-[#0D5559]"
        >
          {loading ? (
            <LoaderCircle className="mr-2 h-4 w-4 animate-spin" />
          ) : (
            <Save className="mr-2 h-4 w-4" />
          )}
          {loading ? "Saving department..." : "Create department"}
        </Button>
      </div>
    </form>
  );
}