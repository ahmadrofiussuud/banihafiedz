import type { Metadata } from "next";
import { AppShell } from "@/components/layout/app-shell";
import { RoutePreview } from "@/components/finance/route-previews";

export const metadata: Metadata = { title: "Transaksi" };

export default function TransactionsPage() {
  return <AppShell><RoutePreview kind="transactions" /></AppShell>;
}
