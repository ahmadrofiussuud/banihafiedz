import type { Metadata } from "next";
import { AppShell } from "@/components/layout/app-shell";
import { PageHeading } from "@/components/finance/finance-ui";
import { BusinessIncomeManager } from "@/components/business/business-income-manager";

export const metadata: Metadata = { title: "Usaha" };

export default function BusinessesPage() {
  return <AppShell><PageHeading eyebrow="Sumber pemasukan" title="Usaha Keluarga" description="Catat penerimaan Garam dan Tembakau beserta dasar pembagian yang transparan." /><BusinessIncomeManager /></AppShell>;
}

