"use client";

import { useEffect, useState } from "react";
import { Button, StatusPill } from "@/components/finance/finance-ui";

type Summary = { configured: boolean; opening_balance_idr: number | null; opening_date: string | null; inflow_idr: number; outflow_idr: number; current_balance_idr: number | null } | null;
const rupiah = new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", maximumFractionDigits: 0 });

export function BalanceCard() {
  const [summary, setSummary] = useState<Summary>(null); const [loading, setLoading] = useState(true);
  useEffect(() => { const timer = window.setTimeout(() => { void fetch("/api/cash-summary", { cache: "no-store" }).then(async (response) => { if (response.ok) setSummary(await response.json()); }).finally(() => setLoading(false)); }, 0); return () => window.clearTimeout(timer); }, []);
  const ready = summary?.configured === true;
  return <section className="finance-wave relative mb-5 min-h-[145px] overflow-hidden rounded-[14px] border border-[#174f3b] bg-[var(--green-800)] p-5 text-white sm:p-6"><div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between"><div className="relative z-10 pl-1"><p className="text-[10px] font-bold uppercase tracking-[0.08em] text-emerald-100/75">Saldo kas aktual</p><p className="mt-2 max-w-xl text-xl font-bold sm:text-2xl">{loading ? "Memuat saldo..." : ready && summary.current_balance_idr !== null ? rupiah.format(summary.current_balance_idr) : "Saldo awal belum ditetapkan"}</p><p className="mt-1 text-xs text-emerald-50/70">{ready && summary.opening_date ? `Sejak ${new Date(`${summary.opening_date}T00:00:00`).toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" })}: masuk ${rupiah.format(summary.inflow_idr)}, keluar ${rupiah.format(summary.outflow_idr)}.` : "Admin perlu memverifikasi nominal dan tanggal referensi."}</p></div><div className="relative z-10 flex flex-wrap items-center gap-2">{ready ? <StatusPill tone="success">Terekonsiliasi</StatusPill> : <StatusPill tone="warning">Perlu pengaturan</StatusPill>}<Button href="/pengaturan" variant="secondary">{ready ? "Lihat pengaturan" : "Atur saldo awal"}</Button></div></div></section>;
}

