import type { Metadata } from "next";
import { AppShell } from "@/components/layout/app-shell";
import { RoutePreview } from "@/components/finance/route-previews";

export const metadata: Metadata = { title: "Pengaturan" };

export default function SettingsPage() {
  return <AppShell><RoutePreview kind="settings" /></AppShell>;
}
