import type { Metadata } from "next";
import { AppShell } from "@/components/layout/app-shell";
import { Button, DetailList, MetricCard, PageHeading, Panel, StatusPill } from "@/components/finance/finance-ui";
import { Icon } from "@/components/ui/icon";

export const metadata: Metadata = { title: "Dashboard" };

const expenseBreakdown = [
  { label: "Rumah tangga", value: "Rp1,72 jt", percent: 40, color: "#176747" },
  { label: "Operasional usaha", value: "Rp1,28 jt", percent: 30, color: "#4f9677" },
  { label: "Pendidikan", value: "Rp850 rb", percent: 20, color: "#8bb9a1" },
  { label: "Lainnya", value: "Rp425 rb", percent: 10, color: "#d4e5da" },
];

export default function DashboardPage() {
  return (
    <AppShell>
      <PageHeading action={<Button href="/transaksi?action=new" icon="plus">Catat transaksi</Button>} description="Pantau kas aktual, kewajiban, dan aktivitas keluarga tanpa mencampurkannya dengan rencana." eyebrow="Ringkasan / Desember 2026" title="Keuangan Keluarga" />

      <section className="finance-wave relative mb-5 overflow-hidden rounded-[13px] border border-[#174f3b] bg-[var(--green-800)] p-5 text-white sm:border-[var(--border)] sm:bg-white sm:p-6 sm:text-[var(--foreground)]">
        <span className="absolute inset-y-0 left-0 hidden w-2 bg-[var(--green-700)] sm:block" />
        <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative z-10 pl-1"><p className="text-[10px] font-bold uppercase tracking-[0.08em] text-emerald-100/75 sm:text-[var(--green-700)]">Saldo kas aktual</p><p className="mt-2 text-xl font-bold sm:text-2xl sm:text-[var(--green-900)]">Saldo awal belum ditetapkan</p><p className="mt-1 text-xs text-emerald-50/70 sm:text-[var(--muted)]">Admin perlu memverifikasi nominal dan tanggal referensi.</p></div>
          <div className="flex items-center gap-2"><StatusPill tone="warning">Perlu pengaturan</StatusPill><Button variant="secondary">Atur saldo awal</Button></div>
        </div>
      </section>

      <div className="grid grid-cols-2 gap-3 sm:gap-4 xl:grid-cols-4">
        <MetricCard icon="banknote" label="Pemasukan bulan ini" note="contoh kas masuk aktual" value="Rp12,5 jt" />
        <MetricCard icon="wallet" label="Pengeluaran bulan ini" note="contoh kas keluar aktual" value="Rp4,28 jt" />
        <MetricCard icon="receipt" label="Tagihan belum dibayar" note="belum memengaruhi kas" value="3 item" />
        <MetricCard icon="target" label="Rencana mendatang" note="terpisah dari saldo aktual" value="Rp8,0 jt" />
      </div>

      <div className="mt-5 grid gap-5 xl:grid-cols-[1.55fr_1fr]">
        <Panel icon="chart" subtitle="Contoh pergerakan kas aktual bulan berjalan" title="Arus kas terkini">
          <div className="grid gap-5 p-4 sm:grid-cols-[1fr_auto] sm:items-end sm:p-5">
            <div className="flex h-44 items-end gap-2 border-b border-l border-[#dbe5de] px-3 sm:gap-4 sm:px-4">
              {[{ label: "1", height: 45 }, { label: "5", height: 68 }, { label: "10", height: 38 }, { label: "15", height: 82 }, { label: "20", height: 56 }, { label: "25", height: 74 }, { label: "30", height: 48 }].map((bar, index) => <div className="flex h-full flex-1 flex-col justify-end" key={bar.label}><span className="w-full rounded-t-[5px] bg-[#2f8060]" style={{ height: `${bar.height}%`, opacity: .62 + index * .05 }} /><span className="py-2 text-center text-[9px] text-[var(--muted)]">{bar.label}</span></div>)}
            </div>
            <div className="space-y-3 text-xs sm:min-w-36"><p className="flex items-center justify-between gap-6"><span className="text-[var(--muted)]">Masuk</span><strong className="text-[var(--green-800)]">Rp12,5 jt</strong></p><p className="flex items-center justify-between gap-6"><span className="text-[var(--muted)]">Keluar</span><strong className="text-[#9a6420]">Rp4,28 jt</strong></p><p className="border-t border-[var(--border)] pt-3 text-[10px] leading-4 text-[var(--muted)]">Visual contoh untuk validasi desain, bukan data keluarga.</p></div>
          </div>
        </Panel>
        <Panel icon="receipt" subtitle="Proporsi kas keluar berdasarkan kategori" title="Komposisi pengeluaran">
          <div className="grid gap-5 p-5 sm:grid-cols-[150px_1fr] sm:items-center xl:grid-cols-1 2xl:grid-cols-[150px_1fr]">
            <div className="relative mx-auto size-[148px] rounded-full" style={{ background: "conic-gradient(#176747 0 40%, #4f9677 40% 70%, #8bb9a1 70% 90%, #d4e5da 90% 100%)" }}><div className="absolute inset-[25px] grid place-items-center rounded-full bg-white text-center"><div><p className="text-[10px] text-[var(--muted)]">Total keluar</p><p className="mt-1 text-lg font-bold text-[var(--green-900)]">Rp4,28 jt</p></div></div></div>
            <div className="space-y-3">{expenseBreakdown.map((item) => <div className="grid grid-cols-[10px_1fr_auto] items-center gap-2 text-[11px]" key={item.label}><span className="size-2.5 rounded-sm" style={{ backgroundColor: item.color }} /><span className="text-[var(--muted)]">{item.label} <strong className="ml-1 text-[10px] text-[#8a9a91]">{item.percent}%</strong></span><strong className="text-[var(--foreground)]">{item.value}</strong></div>)}</div>
          </div>
        </Panel>
      </div>

      <Panel className="mt-5" icon="calendar" subtitle="Tidak mengurangi kas sebelum dibayar" title="Tagihan terdekat">
        <DetailList rows={[
          { title: "Listrik rumah", subtitle: "Jatuh tempo 10 Des", value: "Rp850.000", status: "Belum dibayar", tone: "warning" },
          { title: "Internet", subtitle: "Jatuh tempo 15 Des", value: "Rp420.000", status: "Terjadwal", tone: "neutral" },
          { title: "Operasional rumah", subtitle: "Jatuh tempo 20 Des", value: "Rp1.250.000", status: "Belum dibayar", tone: "warning" },
        ]} />
      </Panel>

      <Panel aside={<button className="flex items-center gap-1.5 text-xs font-semibold text-emerald-50" type="button">Lihat semua <Icon name="arrow-right" size={15} /></button>} className="mt-5" icon="clipboard" subtitle="Catatan terbaru yang tersimpan di kas keluarga" title="Aktivitas transaksi">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[690px] text-left text-xs"><thead className="bg-[#f4f8f5] text-[10px] uppercase tracking-[0.05em] text-[var(--muted)]"><tr><th className="px-5 py-3 font-semibold">Transaksi</th><th className="px-5 py-3 font-semibold">Kategori</th><th className="px-5 py-3 font-semibold">Tanggal</th><th className="px-5 py-3 font-semibold">Nominal</th><th className="px-5 py-3 font-semibold">Status</th></tr></thead><tbody className="divide-y divide-[var(--border)]"><tr><td className="px-5 py-4 font-semibold">Penerimaan Scaffolding</td><td className="px-5 py-4 text-[var(--muted)]">Usaha</td><td className="px-5 py-4 text-[var(--muted)]">5 Des 2026</td><td className="px-5 py-4 font-semibold text-[var(--green-700)]">+ Rp5.000.000</td><td className="px-5 py-4"><StatusPill>Aktual</StatusPill></td></tr><tr><td className="px-5 py-4 font-semibold">Belanja kebutuhan rumah</td><td className="px-5 py-4 text-[var(--muted)]">Rumah tangga</td><td className="px-5 py-4 text-[var(--muted)]">4 Des 2026</td><td className="px-5 py-4 font-semibold text-[#94601f]">- Rp725.000</td><td className="px-5 py-4"><StatusPill>Aktual</StatusPill></td></tr><tr><td className="px-5 py-4 font-semibold">Pembayaran listrik</td><td className="px-5 py-4 text-[var(--muted)]">Tagihan</td><td className="px-5 py-4 text-[var(--muted)]">2 Des 2026</td><td className="px-5 py-4 font-semibold text-[#94601f]">- Rp830.000</td><td className="px-5 py-4"><StatusPill tone="neutral">Tertaut</StatusPill></td></tr></tbody></table>
        </div>
      </Panel>
      <p className="mt-6 text-[10px] uppercase tracking-[0.055em] text-[#81958b]">Antarmuka Phase 03 - Seluruh angka masih berupa data sintetis</p>
    </AppShell>
  );
}



