"use client";

import { useCallback, useEffect, useState } from "react";
import { Icon } from "@/components/ui/icon";
import { MetricCard, Panel, StatusPill } from "@/components/finance/finance-ui";

type Row = {
  id: string;
  business_date: string;
  direction: "inflow" | "outflow";
  amount_idr: number;
  context_label: string | null;
  notes: string | null;
  categories: { name: string } | null;
};
type Report = { start: string; end: string; inflow: number; outflow: number; net: number; count: number; rows: Row[] };

const idr = new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", maximumFractionDigits: 0 });
const compact = new Intl.NumberFormat("id-ID", { notation: "compact", style: "currency", currency: "IDR", maximumFractionDigits: 1 });
function jakartaDate() {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Jakarta", year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date());
}

export function ReportManager() {
  const today = jakartaDate();
  const [start, setStart] = useState(`${today.slice(0, 7)}-01`);
  const [end, setEnd] = useState(today);
  const [period, setPeriod] = useState({ start: `${today.slice(0, 7)}-01`, end: today });
  const [data, setData] = useState<Report | null>(null);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");

  const load = useCallback(async (range: { start: string; end: string }) => {
    setLoading(true);
    setMessage("");
    const response = await fetch(`/api/reports?start=${range.start}&end=${range.end}`, { cache: "no-store" });
    if (response.ok) setData(await response.json());
    else setMessage("Laporan gagal dimuat. Coba ulangi beberapa saat lagi.");
    setLoading(false);
  }, []);

  useEffect(() => { const timer = setTimeout(() => void load(period), 0); return () => clearTimeout(timer); }, [load, period]);
  function submit(event: React.FormEvent) {
    event.preventDefault();
    if (start > end) return setMessage("Tanggal awal tidak boleh melewati tanggal akhir.");
    setPeriod({ start, end });
  }
  const exportUrl = (format: "pdf" | "xlsx") => `/api/reports/export?start=${period.start}&end=${period.end}&format=${format}`;

  return <>
    <form className="mb-5 flex flex-col gap-3 rounded-[13px] border border-[var(--border)] bg-white p-4 sm:flex-row sm:items-end" onSubmit={submit}>
      <label className="form-field flex-1"><span>Dari tanggal</span><input max={end} onChange={event => setStart(event.target.value)} required type="date" value={start} /></label>
      <label className="form-field flex-1"><span>Sampai tanggal</span><input max={today} min={start} onChange={event => setEnd(event.target.value)} required type="date" value={end} /></label>
      <button className="finance-button min-h-11 sm:mb-[1px]" disabled={loading} type="submit"><Icon name="search" size={17} />{loading ? "Memuat..." : "Terapkan"}</button>
    </form>
    {message ? <p className="mb-4 rounded-lg bg-[#fff2df] px-4 py-3 text-sm font-semibold text-[#9a6314]">{message}</p> : null}
    <div className="grid grid-cols-2 gap-3 sm:gap-4 xl:grid-cols-4">
      <MetricCard icon="banknote" label="Total pemasukan" note="transaksi aktual pada periode" value={compact.format(data?.inflow ?? 0)} />
      <MetricCard icon="wallet" label="Total pengeluaran" note="transaksi aktual pada periode" value={compact.format(data?.outflow ?? 0)} />
      <MetricCard icon="chart" label="Arus kas bersih" note="pemasukan dikurangi pengeluaran" value={compact.format(data?.net ?? 0)} />
      <MetricCard icon="receipt" label="Jumlah transaksi" note="transaksi aktif, tidak termasuk batal" value={`${data?.count ?? 0} item`} />
    </div>
    <Panel
      aside={<div className="flex gap-2"><a className="rounded-lg border border-white/30 px-3 py-2 text-[11px] font-bold hover:bg-white/10" href={exportUrl("pdf")}>PDF</a><a className="rounded-lg border border-white/30 px-3 py-2 text-[11px] font-bold hover:bg-white/10" href={exportUrl("xlsx")}>Excel</a></div>}
      className="mt-5"
      icon="clipboard"
      subtitle={`Data aktual ${new Date(`${period.start}T00:00:00`).toLocaleDateString("id-ID")} - ${new Date(`${period.end}T00:00:00`).toLocaleDateString("id-ID")}`}
      title="Rincian laporan"
    >
      {loading ? <p className="p-8 text-center text-sm text-[var(--muted)]">Menghitung laporan...</p> : !data?.rows.length ? <p className="p-10 text-center text-sm text-[var(--muted)]">Belum ada transaksi pada periode ini.</p> : <div className="divide-y divide-[var(--border)]">
        {data.rows.map(row => <article className="flex items-center gap-3 p-4 sm:px-5" key={row.id}>
          <span className={`grid size-9 shrink-0 place-items-center rounded-[10px] ${row.direction === "inflow" ? "bg-[#e7f3ea] text-[var(--green-700)]" : "bg-[#fff1dd] text-[#a56c17]"}`}><Icon name={row.direction === "inflow" ? "arrow-up-right" : "receipt"} size={17} /></span>
          <div className="min-w-0 flex-1"><p className="truncate text-sm font-semibold text-[var(--green-900)]">{row.context_label || row.categories?.name || "Transaksi"}</p><p className="mt-1 truncate text-xs text-[var(--muted)]">{new Date(`${row.business_date}T00:00:00`).toLocaleDateString("id-ID", { day: "numeric", month: "short", year: "numeric" })} � {row.categories?.name || "Tanpa kategori"}</p></div>
          <div className="shrink-0 text-right"><p className={`text-sm font-bold ${row.direction === "inflow" ? "text-[var(--green-700)]" : "text-[#a56c17]"}`}>{row.direction === "inflow" ? "+" : "-"} {idr.format(row.amount_idr)}</p><div className="mt-1"><StatusPill tone={row.direction === "inflow" ? "success" : "warning"}>{row.direction === "inflow" ? "Pemasukan" : "Pengeluaran"}</StatusPill></div></div>
        </article>)}
      </div>}
    </Panel>
  </>;
}

