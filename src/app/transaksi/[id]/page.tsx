import type { Metadata } from "next";
import { AppShell } from "@/components/layout/app-shell";
import { DetailList, PageHeading, Panel, StatusPill } from "@/components/finance/finance-ui";
import { requireRouteParam } from "@/lib/validation/route-param";

export const metadata: Metadata = { title: "Detail Transaksi" };

export default async function TransactionDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const id = requireRouteParam((await params).id, "id");

  return (
    <AppShell>
      <PageHeading description="Tinjau nominal, klasifikasi, konteks, dan riwayat koreksi tanpa menghapus jejak pencatatan." eyebrow="Transaksi / Detail" title="Detail Transaksi" />
      <div className="grid gap-5 xl:grid-cols-[1.5fr_1fr]">
        <Panel icon="wallet" subtitle={`Referensi sintetis: ${id}`} title="Penerimaan Scaffolding">
          <div className="p-5 sm:p-6"><p className="text-xs text-[var(--muted)]">Nominal aktual</p><p className="mt-2 text-3xl font-bold tracking-[-0.04em] text-[var(--green-700)]">+ Rp5.000.000</p><div className="mt-5 grid gap-4 border-t border-[var(--border)] pt-5 sm:grid-cols-2"><div><p className="text-[10px] uppercase tracking-[0.06em] text-[var(--muted)]">Tanggal bisnis</p><p className="mt-1 text-sm font-semibold">5 Desember 2026</p></div><div><p className="text-[10px] uppercase tracking-[0.06em] text-[var(--muted)]">Klasifikasi</p><p className="mt-1 text-sm font-semibold">Pemasukan usaha</p></div><div><p className="text-[10px] uppercase tracking-[0.06em] text-[var(--muted)]">Konteks</p><p className="mt-1 text-sm font-semibold">Kas keluarga</p></div><div><p className="text-[10px] uppercase tracking-[0.06em] text-[var(--muted)]">Status</p><div className="mt-1"><StatusPill>Aktual</StatusPill></div></div></div></div>
        </Panel>
        <Panel icon="clipboard" subtitle="Riwayat tetap dipertahankan" title="Jejak catatan"><DetailList rows={[{ title: "Transaksi dibuat", subtitle: "5 Des 2026 · Anggota keluarga", status: "Tercatat", tone: "success" }, { title: "Bukti transaksi", subtitle: "Belum ada berkas privat", status: "Opsional", tone: "neutral", icon: "lock" }, { title: "Koreksi", subtitle: "Belum pernah dikoreksi", status: "Bersih", tone: "success" }]} /></Panel>
      </div>
      <p className="mt-6 text-[10px] uppercase tracking-[0.055em] text-[#81958b]">Pratinjau Phase 02 · Data sintetis · Belum terhubung database</p>
    </AppShell>
  );
}
