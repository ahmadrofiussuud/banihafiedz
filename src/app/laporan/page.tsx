import type { Metadata } from "next";
import { AppShell } from "@/components/layout/app-shell";
import { PageHeading } from "@/components/finance/finance-ui";
import { ReportManager } from "@/components/reports/report-manager";

export const metadata: Metadata = { title: "Laporan" };

export default function ReportsPage() {
  return <AppShell><PageHeading eyebrow="Rekonsiliasi kas" title="Laporan" description="Tinjau pemasukan, pengeluaran, dan arus kas bersih berdasarkan transaksi aktual, lalu unduh PDF atau Excel." /><ReportManager /></AppShell>;
}

