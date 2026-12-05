import type { Metadata } from "next";
import { AppShell } from "@/components/layout/app-shell";
import { RoutePreview } from "@/components/finance/route-previews";

export const metadata: Metadata = { title: "Usaha" };

export default function BusinessesPage() {
  return <AppShell><RoutePreview kind="businesses" /></AppShell>;
}
