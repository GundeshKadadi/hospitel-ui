"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { NativeSelect } from "@/components/ui/native-select";
import { Textarea } from "@/components/ui/textarea";
import { createModuleRecord } from "@/lib/module-records";

type PurchaseItem = {
  name: string;
  quantity: number;
  unit: string;
  rate: number;
};

export default function PurchaseForm() {
  const router = useRouter();

  const [supplier, setSupplier] = useState("");
  const [expectedDate, setExpectedDate] = useState("");
  const [notes, setNotes] = useState("");
  const [saving, setSaving] = useState(false);

  const [items, setItems] = useState<PurchaseItem[]>([
    {
      name: "",
      quantity: 1,
      unit: "Pieces",
      rate: 0,
    },
  ]);

  function updateItem(
    index: number,
    field: keyof PurchaseItem,
    value: string | number,
  ) {
    setItems((current) =>
      current.map((item, itemIndex) =>
        itemIndex === index
          ? {
              ...item,
              [field]: value,
            }
          : item,
      ),
    );
  }

  function addItem() {
    setItems((current) => [
      ...current,
      {
        name: "",
        quantity: 1,
        unit: "Pieces",
        rate: 0,
      },
    ]);
  }

  function removeItem(index: number) {
    setItems((current) =>
      current.filter((_, itemIndex) => itemIndex !== index),
    );
  }

  async function handleSubmit() {
    if (!supplier || !expectedDate) {
      alert("Please fill supplier and expected delivery date.");
      return;
    }

    if (
      items.some(
        (item) =>
          !item.name ||
          item.quantity <= 0 ||
          item.rate < 0,
      )
    ) {
      alert("Please enter valid purchase items.");
      return;
    }

    const total = items.reduce(
      (sum, item) => sum + item.quantity * item.rate,
      0,
    );

    setSaving(true);
    try {
      const purchaseNumber = `PO-${Date.now()}`;
      await createModuleRecord("inventory", {
        recordType: "purchase",
        purchaseNumber,
        supplier: supplier.trim(),
        orderDate: new Date().toISOString(),
        expectedDate,
        items,
        itemCount: items.length,
        totalAmount: total,
        notes: notes.trim(),
      }, { title: purchaseNumber, status: "ORDERED" });
      alert("Purchase order created successfully.");
      router.push("/inventory/purchases");
    } catch (error) {
      alert(error instanceof Error ? error.message : "Unable to create purchase order.");
    } finally {
      setSaving(false);
    }
  }

  const total = items.reduce(
    (sum, item) => sum + item.quantity * item.rate,
    0,
  );

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Purchase Information</CardTitle>
        </CardHeader>

        <CardContent className="grid gap-5 md:grid-cols-2">
          <div>
            <label className="mb-2 block text-sm font-medium">
              Supplier
            </label>

            <Input
              placeholder="Supplier name"
              value={supplier}
              onChange={(e) =>
                setSupplier(e.target.value)
              }
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium">
              Expected Delivery Date
            </label>

            <Input
              type="date"
              value={expectedDate}
              onChange={(e) =>
                setExpectedDate(e.target.value)
              }
            />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Purchase Items</CardTitle>
        </CardHeader>

        <CardContent className="space-y-4">
          {items.map((item, index) => (
            <div
              key={index}
              className="rounded-lg border p-4"
            >
              <div className="grid gap-4 md:grid-cols-4">
                <div className="md:col-span-2">
                  <label className="mb-2 block text-sm font-medium">
                    Item
                  </label>

                  <Input
                    placeholder="Item name"
                    value={item.name}
                    onChange={(e) =>
                      updateItem(
                        index,
                        "name",
                        e.target.value,
                      )
                    }
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium">
                    Quantity
                  </label>

                  <Input
                    type="number"
                    min="1"
                    value={item.quantity}
                    onChange={(e) =>
                      updateItem(
                        index,
                        "quantity",
                        Number(e.target.value),
                      )
                    }
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium">
                    Unit
                  </label>

                  <NativeSelect
                    className="flex h-10 w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm"
                    value={item.unit}
                    onChange={(e) =>
                      updateItem(
                        index,
                        "unit",
                        e.target.value,
                      )
                    }
                  >
                    <option>Pieces</option>
                    <option>Boxes</option>
                    <option>Tablets</option>
                    <option>Vials</option>
                    <option>Kits</option>
                    <option>Bottles</option>
                    <option>Packets</option>
                  </NativeSelect>
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium">
                    Rate
                  </label>

                  <Input
                    type="number"
                    min="0"
                    value={item.rate}
                    onChange={(e) =>
                      updateItem(
                        index,
                        "rate",
                        Number(e.target.value),
                      )
                    }
                  />
                </div>

                <div className="flex items-end">
                  <Button
                    type="button"
                    variant="outline"
                    className="text-red-600"
                    disabled={items.length === 1}
                    onClick={() => removeItem(index)}
                  >
                    Remove
                  </Button>
                </div>
              </div>
            </div>
          ))}

          <Button
            type="button"
            variant="outline"
            onClick={addItem}
          >
            Add Item
          </Button>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Notes</CardTitle>
        </CardHeader>

        <CardContent>
          <Textarea
            className="min-h-28 w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm outline-none focus:border-slate-500"
            placeholder="Additional purchase notes..."
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
          />
        </CardContent>
      </Card>

      <Card>
        <CardContent className="flex items-center justify-between p-5">
          <div>
            <p className="text-sm text-slate-500">
              Purchase Order Total
            </p>

            <p className="text-2xl font-bold text-slate-900">
              ₹{total.toLocaleString("en-IN")}
            </p>
          </div>

          <div className="flex gap-3">
            <Button
              variant="outline"
              onClick={() =>
                router.push("/inventory/purchases")
              }
            >
              Cancel
            </Button>

            <Button disabled={saving} onClick={handleSubmit}>
              {saving ? "Saving Purchase Order..." : "Create Purchase Order"}
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}