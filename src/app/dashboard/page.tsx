import type { Metadata } from "next";
import { AppShell } from "@/components/layout/app-shell";
import { Button, PageHeading } from "@/components/finance/finance-ui";
import { BalanceCard } from "@/components/dashboard/balance-card";
import { DashboardLive } from "@/components/dashboard/dashboard-live";

export const metadata: Metadata = { title: "Dashboard" };

export default function DashboardPage() {
  const period = new Intl.DateTimeFormat("id-ID", { month: "long", year: "numeric", timeZone: "Asia/Jakarta" }).format(new Date());
  return (
    <AppShell>
      <PageHeading action={<Button href="/transaksi?action=new" icon="plus">Catat transaksi</Button>} description="Pantau kas aktual, kewajiban, dan aktivitas keluarga tanpa mencampurkannya dengan rencana." eyebrow={`Ringkasan / ${period}`} title="Keuangan Keluarga" />
      <BalanceCard />
      <DashboardLive />
    </AppShell>
  );
}

