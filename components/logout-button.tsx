"use client";

import { useState, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import { LogOut } from "lucide-react";
import { signOut } from "@/lib/auth";

export default function LogoutButton({ className, children }: { className: string; children: ReactNode }) {
  const router = useRouter();
  const [submitting, setSubmitting] = useState(false);

  async function handleSignOut() {
    setSubmitting(true);
    try {
      await signOut();
    } finally {
      router.replace("/login");
      router.refresh();
    }
  }

  return (
    <button type="button" onClick={() => void handleSignOut()} disabled={submitting} className={className}>
      <LogOut size={18} />
      {submitting ? "Signing out..." : children}
    </button>
  );
}