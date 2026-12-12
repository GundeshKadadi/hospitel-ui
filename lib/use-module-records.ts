"use client";

import { useEffect, useState } from "react";
import {
  createModuleRecord,
  deleteModuleRecord,
  listModuleRecords,
  updateModuleRecord,
  type ModuleRecord,
} from "@/lib/module-records";

export function useModuleRecords<T extends Record<string, unknown>>(
  module: string,
) {
  const [records, setRecords] = useState<ModuleRecord<T>[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState<{
    module: string;
    message: string;
  } | null>(null);
  const error = loadError?.module === module ? loadError.message : "";

  useEffect(() => {
    let isCurrent = true;
    void listModuleRecords<T>(module)
      .then((result) => {
        if (isCurrent) setRecords(result);
      })
      .catch((reason: unknown) => {
        if (isCurrent) {
          setLoadError({
            module,
            message:
              reason instanceof Error
                ? reason.message
                : "Unable to load records.",
          });
        }
      })
      .finally(() => {
        if (isCurrent) setLoading(false);
      });

    return () => {
      isCurrent = false;
    };
  }, [module]);

  async function create(data: T, options: { title?: string; status?: string } = {}) {
    const record = await createModuleRecord(module, data, options);
    setRecords((current) => [record, ...current]);
    return record;
  }

  async function update(
    id: string,
    changes: Partial<Pick<ModuleRecord<T>, "title" | "status">> & { data?: Partial<T> },
  ) {
    const record = await updateModuleRecord(module, id, changes);
    setRecords((current) => current.map((item) => item.id === id ? record : item));
    return record;
  }

  async function remove(id: string) {
    await deleteModuleRecord(module, id);
    setRecords((current) => current.filter((item) => item.id !== id));
  }

  return { records, loading, error, create, update, remove };
}
