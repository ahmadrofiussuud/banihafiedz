import type { Metadata } from "next";
import { AppShell } from "@/components/layout/app-shell";
import { PageHeading } from "@/components/finance/finance-ui";
import { ObligationManager } from "@/components/obligations/obligation-manager";

export const metadata: Metadata = { title: "Utang & Piutang" };

export default function ObligationsPage() {
  return <AppShell><PageHeading eyebrow="Kewajiban & penerimaan" title="Utang dan Piutang" description="Kelola pokok, sisa kewajiban, pembayaran, dan penagihan tanpa mencampurkannya dengan pendapatan usaha."/><ObligationManager/></AppShell>;
}

