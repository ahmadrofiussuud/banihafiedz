import type { Metadata } from "next";
import Link from "next/link";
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

      <section className="finance-wave relative mb-5 min-h-[145px] overflow-hidden rounded-[14px] border border-[#174f3b] bg-[var(--green-800)] p-5 text-white sm:p-6">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative z-10 pl-1"><p className="text-[10px] font-bold uppercase tracking-[0.08em] text-emerald-100/75">Saldo kas aktual</p><p className="mt-2 max-w-xl text-xl font-bold sm:text-2xl">Saldo awal belum ditetapkan</p><p className="mt-1 text-xs text-emerald-50/70">Admin perlu memverifikasi nominal dan tanggal referensi.</p></div>
          <div className="relative z-10 flex flex-wrap items-center gap-2"><StatusPill tone="warning">Perlu pengaturan</StatusPill><Button href="/pengaturan" variant="secondary">Atur saldo awal</Button></div>
        </div>
      </section>

      <div className="grid grid-cols-2 gap-3 sm:gap-4 xl:grid-cols-4">
        <MetricCard icon="banknote" label="Pemasukan bulan ini" note="contoh kas masuk aktual" value="Rp12,5 jt" />
        <MetricCard icon="wallet" label="Pengeluaran bulan ini" note="contoh kas keluar aktual" value="Rp4,28 jt" />
        <MetricCard icon="receipt" label="Tagihan belum dibayar" note="belum memengaruhi kas" value="3 item" />
        <MetricCard icon="target" label="Rencana mendatang" note="terpisah dari saldo aktual" value="Rp8,0 jt" />
      </div>

      <div className="mt-5 grid gap-5 xl:grid-cols-[1.55fr_1fr]">
        <Panel icon="chart" subtitle="Perbandingan pemasukan dan pengeluaran per bulan" title="Arus kas bulanan">
          <div className="p-4 sm:p-5">
            <div className="mb-4 flex flex-wrap items-center gap-5 text-[11px]"><span className="flex items-center gap-2 text-[var(--muted)]"><i className="size-2.5 rounded-sm bg-[#176747]" />Pemasukan</span><span className="flex items-center gap-2 text-[var(--muted)]"><i className="size-2.5 rounded-sm bg-[#d2a65a]" />Pengeluaran</span></div>
            <div className="grid grid-cols-[32px_1fr]">
              <div className="flex h-44 flex-col justify-between pb-7 pr-2 text-right text-[8px] text-[#8b9b92]"><span>12 jt</span><span>8 jt</span><span>4 jt</span><span>0</span></div>
              <div className="relative flex h-44 items-end gap-2 border-b border-l border-[#dbe5de] bg-[repeating-linear-gradient(to_bottom,transparent_0,transparent_calc(33.33%-1px),#edf2ee_calc(33.33%-1px),#edf2ee_33.33%)] px-2 pt-5 sm:gap-4 sm:px-4">
                {[{ month: "Jul", income: 6.5, expense: 3.8, ih: 54, eh: 32 }, { month: "Agu", income: 8.6, expense: 5.4, ih: 72, eh: 45 }, { month: "Sep", income: 5.8, expense: 4.7, ih: 48, eh: 39 }, { month: "Okt", income: 10.3, expense: 6.2, ih: 86, eh: 52 }, { month: "Nov", income: 8.2, expense: 5.3, ih: 68, eh: 44 }, { month: "Des", income: 9.4, expense: 4.3, ih: 78, eh: 36 }].map((item) => <div className="flex h-full min-w-0 flex-1 flex-col justify-end" key={item.month}><div className="flex flex-1 items-end justify-center gap-1"><span className="relative w-[40%] max-w-7 rounded-t-[4px] bg-[#176747]" style={{ height: `${item.ih}%` }}><small className="absolute -top-4 left-1/2 -translate-x-1/2 whitespace-nowrap text-[7px] font-semibold text-[#176747]">{item.income} jt</small></span><span className="relative w-[40%] max-w-7 rounded-t-[4px] bg-[#d2a65a]" style={{ height: `${item.eh}%` }}><small className="absolute -top-4 left-1/2 -translate-x-1/2 whitespace-nowrap text-[7px] font-semibold text-[#9b6b1c]">{item.expense} jt</small></span></div><span className="py-2 text-center text-[9px] font-medium text-[var(--muted)]">{item.month}</span></div>)}
              </div>
            </div>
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

      <Panel aside={<Link className="flex items-center gap-1.5 text-xs font-semibold text-emerald-50" href="/transaksi">Lihat semua <Icon name="arrow-right" size={15} /></Link>} className="mt-5" icon="clipboard" subtitle="Catatan terbaru yang tersimpan di kas keluarga" title="Aktivitas transaksi">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[690px] text-left text-xs"><thead className="bg-[#f4f8f5] text-[10px] uppercase tracking-[0.05em] text-[var(--muted)]"><tr><th className="px-5 py-3 font-semibold">Transaksi</th><th className="px-5 py-3 font-semibold">Kategori</th><th className="px-5 py-3 font-semibold">Tanggal</th><th className="px-5 py-3 font-semibold">Nominal</th><th className="px-5 py-3 font-semibold">Status</th></tr></thead><tbody className="divide-y divide-[var(--border)]"><tr><td className="px-5 py-4 font-semibold">Penerimaan Scaffolding</td><td className="px-5 py-4 text-[var(--muted)]">Usaha</td><td className="px-5 py-4 text-[var(--muted)]">5 Des 2026</td><td className="px-5 py-4 font-semibold text-[var(--green-700)]">+ Rp5.000.000</td><td className="px-5 py-4"><StatusPill>Aktual</StatusPill></td></tr><tr><td className="px-5 py-4 font-semibold">Belanja kebutuhan rumah</td><td className="px-5 py-4 text-[var(--muted)]">Rumah tangga</td><td className="px-5 py-4 text-[var(--muted)]">4 Des 2026</td><td className="px-5 py-4 font-semibold text-[#94601f]">- Rp725.000</td><td className="px-5 py-4"><StatusPill>Aktual</StatusPill></td></tr><tr><td className="px-5 py-4 font-semibold">Pembayaran listrik</td><td className="px-5 py-4 text-[var(--muted)]">Tagihan</td><td className="px-5 py-4 text-[var(--muted)]">2 Des 2026</td><td className="px-5 py-4 font-semibold text-[#94601f]">- Rp830.000</td><td className="px-5 py-4"><StatusPill tone="neutral">Tertaut</StatusPill></td></tr></tbody></table>
        </div>
      </Panel>
      <p className="mt-6 text-[10px] uppercase tracking-[0.055em] text-[#81958b]">Antarmuka Phase 03 - Seluruh angka masih berupa data sintetis</p>
    </AppShell>
  );
}



