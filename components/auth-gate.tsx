"use client";

import { useEffect, useState, type ReactNode } from "react";
import { usePathname, useRouter } from "next/navigation";
import { apiRequest } from "@/lib/api";
import type { AuthUser } from "@/lib/auth";

const publicPaths = new Set([
  "/login",
  "/admin-login",
  "/staff-login",
  "/doctor-login",
  "/nurse-login",
  "/receptionist-login",
  "/pharmacist-login",
  "/lab-technician-login",
  "/patient-login",
  "/register",
  "/forgot-password",
  "/reset-password",
]);
const roleHome: Record<string, string> = {
  ADMIN: "/admin-portal",
  STAFF: "/dashboard",
  DOCTOR: "/doctor-portal",
  NURSE: "/nursing-portal",
  RECEPTIONIST: "/receptionist-portal",
  PHARMACIST: "/pharmacist-portal",
  LAB_TECHNICIAN: "/lab-technician-portal",
  PATIENT: "/patient-portal",
};

const rolePrefixes: Record<string, string[]> = {
  PATIENT: ["/patient-portal"],
  DOCTOR: ["/doctor-portal", "/appointments", "/patients", "/doctors", "/admissions", "/discharge", "/wards", "/beds", "/departments", "/opd", "/emergency", "/laboratory", "/radiology", "/ot", "/pharmacy", "/ai-copilot", "/capacity"],
  NURSE: ["/nursing-portal", "/nursing", "/patients", "/appointments", "/admissions", "/discharge", "/wards", "/beds", "/departments", "/opd", "/emergency", "/laboratory", "/radiology", "/ot", "/ai-copilot", "/capacity"],
  RECEPTIONIST: ["/receptionist-portal", "/patients", "/appointments", "/admissions", "/discharge", "/wards", "/beds", "/departments", "/billing", "/insurance"],
  PHARMACIST: ["/pharmacist-portal", "/pharmacy", "/inventory", "/patients", "/doctors"],
  LAB_TECHNICIAN: ["/lab-technician-portal", "/laboratory", "/radiology", "/patients", "/doctors"],
};

function isAllowed(role: string, pathname: string): boolean {
  if (role === "ADMIN") return true;
  if (role === "STAFF") {
    return pathname !== "/admin-portal" && !pathname.startsWith("/admin-portal/");
  }
  return (rolePrefixes[role] ?? []).some((prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`));
}

function getLoginPath(pathname: string): string {
  const portalLogins: Array<[string, string]> = [
    ["/admin-portal", "/admin-login"],
    ["/dashboard", "/staff-login"],
    ["/doctor-portal", "/doctor-login"],
    ["/nursing-portal", "/nurse-login"],
    ["/receptionist-portal", "/receptionist-login"],
    ["/pharmacist-portal", "/pharmacist-login"],
    ["/lab-technician-portal", "/lab-technician-login"],
    ["/patient-portal", "/patient-login"],
  ];

  return portalLogins.find(([portal]) => pathname === portal || pathname.startsWith(`${portal}/`))?.[1] ?? "/login";
}

export default function AuthGate({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [verifiedPath, setVerifiedPath] = useState("");

  useEffect(() => {
    if (publicPaths.has(pathname)) return;
    let active = true;
    void apiRequest<{ success: boolean; data: { user: AuthUser } }>("/auth/me")
      .then(({ data }) => {
        if (!active) return;
        const role = data.user.role;
        if (!isAllowed(role, pathname)) {
          router.replace(roleHome[role] ?? "/login");
          return;
        }
        setVerifiedPath(pathname);
      })
      .catch(() => {
        if (active) router.replace(getLoginPath(pathname));
      });
    return () => {
      active = false;
    };
  }, [pathname, router]);

  if (publicPaths.has(pathname)) return children;
  if (verifiedPath === pathname) return children;

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#F5F8FC] text-sm text-slate-600">
      Verifying session...
    </main>
  );
}