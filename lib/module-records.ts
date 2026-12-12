import { apiRequest } from "@/lib/api";

export type ModuleRecord<T extends Record<string, unknown> = Record<string, unknown>> = {
  id: string;
  module: string;
  title: string;
  status: string;
  data: T;
  createdAt: string;
  updatedAt: string;
};

export function recordText(
  data: Record<string, unknown>,
  key: string,
  fallback: string,
): string {
  return typeof data[key] === "string" ? data[key] as string : fallback;
}

export function recordNumber(data: Record<string, unknown>, key: string): number {
  const value = Number(data[key] ?? 0);
  return Number.isFinite(value) ? value : 0;
}

export function recordTextList(data: Record<string, unknown>, key: string): string[] {
  const value = data[key];
  return Array.isArray(value) ? value.filter((item): item is string => typeof item === "string") : [];
}

export function recordDateTime(data: Record<string, unknown>, key: string, fallback: string): string {
  const value = data[key];
  if (typeof value !== "string" || !value) return fallback;
  const date = new Date(value);
  return Number.isNaN(date.getTime())
    ? value
    : date.toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "short" });
}

type ModuleRecordListResponse<T extends Record<string, unknown>> = {
  success: boolean;
  data: ModuleRecord<T>[];
  total: number;
};

type ModuleRecordResponse<T extends Record<string, unknown>> = {
  success: boolean;
  data: ModuleRecord<T>;
};

export async function listModuleRecords<T extends Record<string, unknown>>(
  module: string,
): Promise<ModuleRecord<T>[]> {
  const response = await apiRequest<ModuleRecordListResponse<T>>(
    `/${encodeURIComponent(module)}`,
  );
  return response.data;
}

export async function createModuleRecord<T extends Record<string, unknown>>(
  module: string,
  data: T,
  options: { title?: string; status?: string } = {},
): Promise<ModuleRecord<T>> {
  const response = await apiRequest<ModuleRecordResponse<T>>(
    `/${encodeURIComponent(module)}`,
    {
      method: "POST",
      body: { ...options, data },
    },
  );
  return response.data;
}

export async function updateModuleRecord<T extends Record<string, unknown>>(
  module: string,
  id: string,
  changes: Partial<Pick<ModuleRecord<T>, "title" | "status">> & { data?: Partial<T> },
): Promise<ModuleRecord<T>> {
  const response = await apiRequest<ModuleRecordResponse<T>>(
    `/${encodeURIComponent(module)}/${encodeURIComponent(id)}`,
    {
      method: "PATCH",
      body: changes.data
        ? { ...changes, data: changes.data }
        : changes,
    },
  );
  return response.data;
}

export async function deleteModuleRecord(
  module: string,
  id: string,
): Promise<void> {
  await apiRequest<{ success: boolean; message: string }>(
    `/${encodeURIComponent(module)}/${encodeURIComponent(id)}`,
    { method: "DELETE" },
  );
}