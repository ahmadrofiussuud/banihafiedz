import type { Metadata } from "next";
import { AppShell } from "@/components/layout/app-shell";
import { RoutePreview } from "@/components/finance/route-previews";

export const metadata: Metadata = { title: "Utang & Piutang" };

export default function ObligationsPage() {
  return <AppShell><RoutePreview kind="obligations" /></AppShell>;
}
