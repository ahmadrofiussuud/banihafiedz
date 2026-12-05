import type { Metadata } from "next";
import { AppShell } from "@/components/layout/app-shell";
import { PageHeading } from "@/components/finance/finance-ui";
import { BillManager } from "@/components/bills/bill-manager";

export const metadata: Metadata = { title: "Tagihan" };

export default function BillsPage() {
  return <AppShell><PageHeading eyebrow="Kewajiban rutin" title="Tagihan" description="Kelola tagihan bulanan tanpa mencampurkannya dengan kas aktual sebelum benar-benar dibayar." /><BillManager /></AppShell>;
}

