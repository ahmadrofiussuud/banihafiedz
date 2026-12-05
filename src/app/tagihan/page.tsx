import type { Metadata } from "next";
import { AppShell } from "@/components/layout/app-shell";
import { RoutePreview } from "@/components/finance/route-previews";

export const metadata: Metadata = { title: "Tagihan" };

export default function BillsPage() {
  return <AppShell><RoutePreview kind="bills" /></AppShell>;
}
