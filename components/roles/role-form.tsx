
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { createModuleRecord } from "@/lib/module-records";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const permissionGroups = {
  "Patient Management": [
    "patients.view",
    "patients.create",
    "patients.edit",
  ],
  "Clinical Operations": [
    "opd.view",
    "admissions.view",
    "nursing.manage",
    "laboratory.manage",
    "radiology.manage",
  ],
  "Pharmacy & Inventory": [
    "pharmacy.view",
    "pharmacy.dispense",
    "inventory.manage",
  ],
  "Finance": [
    "billing.view",
    "billing.manage",
    "insurance.manage",
  ],
  Administration: [
    "staff.manage",
    "departments.manage",
    "roles.manage",
    "reports.view",
    "audit_logs.view",
  ],
} as const;

export function RoleForm() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [selected, setSelected] = useState<string[]>([]);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  function togglePermission(permission: string, checked: boolean) {
    setSelected((current) =>
      checked
        ? [...current, permission]
        : current.filter((item) => item !== permission)
    );
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!name.trim()) {
      setError("Role name is required.");
      return;
    }

    if (selected.length === 0) {
      setError("Select at least one permission.");
      return;
    }

    setError("");
    setSaving(true);
    try {
      await createModuleRecord("roles", {
        recordType: "role",
        name: name.trim(),
        description: description.trim(),
        users: 0,
        permissions: selected,
        systemRole: false,
      }, { title: name.trim(), status: "ACTIVE" });
      window.alert("Role saved successfully.");
      router.push("/roles");
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "Unable to save role.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Role Configuration</CardTitle>
      </CardHeader>

      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <label className="text-sm font-medium">Role Name *</label>
              <Input
                value={name}
                onChange={(event) => setName(event.target.value)}
                placeholder="e.g. Ward Supervisor"
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">Description</label>
              <Input
                value={description}
                onChange={(event) => setDescription(event.target.value)}
                placeholder="Describe the role's responsibilities"
              />
            </div>
          </div>

          <div className="space-y-4">
            <div>
              <h3 className="font-medium">Module Permissions</h3>
              <p className="mt-1 text-sm text-muted-foreground">
                Select only the access this role requires.
              </p>
            </div>

            {Object.entries(permissionGroups).map(([group, permissions]) => (
              <section key={group} className="rounded-lg border p-4">
                <h4 className="mb-3 font-medium">{group}</h4>

                <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  {permissions.map((permission) => (
                    <label
                      key={permission}
                      className="flex items-center gap-2 text-sm"
                    >
                      <Checkbox
                        checked={selected.includes(permission)}
                        onChange={(event) =>
                          togglePermission(permission, event.target.checked)
                        }
                      />
                      <span>{permission}</span>
                    </label>
                  ))}
                </div>
              </section>
            ))}
          </div>

          {error && (
            <p role="alert" className="text-sm text-red-600">
              {error}
            </p>
          )}

          <div className="flex justify-end gap-3">
            <Button
              type="button"
              variant="outline"
              onClick={() => router.push("/roles")}
            >
              Cancel
            </Button>
            <Button type="submit" disabled={saving}>
              {saving ? "Saving..." : "Create Role"}
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}