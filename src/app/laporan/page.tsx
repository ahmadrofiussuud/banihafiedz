import type { Metadata } from "next";
import { AppShell } from "@/components/layout/app-shell";
import { RoutePreview } from "@/components/finance/route-previews";

export const metadata: Metadata = { title: "Laporan" };

export default function ReportsPage() {
  return <AppShell><RoutePreview kind="reports" /></AppShell>;
}
