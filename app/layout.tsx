import type { Metadata } from "next";
import { Suspense } from "react";
import "./globals.css";
import { Geist } from "next/font/google";
import { cn } from "@/lib/utils";
import { Toaster } from "sonner";
import AuthGate from "@/components/auth-gate";

const geist = Geist({subsets:['latin'],variable:'--font-sans'});

export const metadata: Metadata = {
  title: "Hospital OS",
  description:
    "Hospital Management and Capacity Intelligence Platform",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={cn("font-sans", geist.variable)}>
      <body>
        <Suspense fallback={<main className="flex min-h-screen items-center justify-center bg-[#F5F8FC] text-sm text-slate-600">Verifying session...</main>}>
          <AuthGate>{children}</AuthGate>
        </Suspense>
        <Toaster position="top-right" richColors />
      </body>
    </html>
  );
}