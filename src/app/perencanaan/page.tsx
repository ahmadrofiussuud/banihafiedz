import type { Metadata } from "next";
import { AppShell } from "@/components/layout/app-shell";
import { RoutePreview } from "@/components/finance/route-previews";

export const metadata: Metadata = { title: "Perencanaan" };

export default function PlanningPage() {
  return <AppShell><RoutePreview kind="planning" /></AppShell>;
}
