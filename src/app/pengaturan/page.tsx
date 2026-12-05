import type { Metadata } from "next";
import { AppShell } from "@/components/layout/app-shell";
import { PageHeading } from "@/components/finance/finance-ui";
import { CashSettingsManager } from "@/components/settings/cash-settings-manager";

export const metadata: Metadata = { title: "Pengaturan" };

export default function SettingsPage() {
  return <AppShell><PageHeading eyebrow="Administrasi" title="Pengaturan" description="Kelola titik acuan kas keluarga. Perubahan sensitif dibatasi oleh hak akses admin." /><CashSettingsManager /></AppShell>;
}

