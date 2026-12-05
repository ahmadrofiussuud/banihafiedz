import type { Metadata } from "next";
import { Suspense } from "react";
import { AppShell } from "@/components/layout/app-shell";
import { PageHeading } from "@/components/finance/finance-ui";
import { TransactionManager } from "@/components/transactions/transaction-manager";

export const metadata: Metadata = { title: "Transaksi" };

export default function TransactionsPage() {
  return (
    <AppShell>
      <PageHeading
        eyebrow="Kas keluarga"
        title="Transaksi"
        description="Catat pemasukan dan pengeluaran, perbarui kesalahan, atau batalkan transaksi tanpa menghapus riwayat."
      />
      <Suspense fallback={<p className="text-sm text-[var(--muted)]">Memuat transaksi...</p>}>
        <TransactionManager />
      </Suspense>
    </AppShell>
  );
}

