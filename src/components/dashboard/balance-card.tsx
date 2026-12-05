"use client";

import { useEffect, useState } from "react";
import { Button, StatusPill } from "@/components/finance/finance-ui";

type Settings = { opening_balance_idr: number; opening_date: string } | null;
const rupiah = new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", maximumFractionDigits: 0 });

export function BalanceCard() {
  const [settings, setSettings] = useState<Settings>(null); const [loading, setLoading] = useState(true);
  useEffect(() => { const timer = window.setTimeout(() => { void fetch("/api/cash-settings", { cache: "no-store" }).then(async (response) => { if (response.ok) setSettings(await response.json()); }).finally(() => setLoading(false)); }, 0); return () => window.clearTimeout(timer); }, []);
  return <section className="finance-wave relative mb-5 min-h-[145px] overflow-hidden rounded-[14px] border border-[#174f3b] bg-[var(--green-800)] p-5 text-white sm:p-6"><div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between"><div className="relative z-10 pl-1"><p className="text-[10px] font-bold uppercase tracking-[0.08em] text-emerald-100/75">Saldo kas aktual</p><p className="mt-2 max-w-xl text-xl font-bold sm:text-2xl">{loading ? "Memuat saldo..." : settings ? rupiah.format(settings.opening_balance_idr) : "Saldo awal belum ditetapkan"}</p><p className="mt-1 text-xs text-emerald-50/70">{settings ? `Saldo acuan per ${new Date(`${settings.opening_date}T00:00:00`).toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" })}.` : "Admin perlu memverifikasi nominal dan tanggal referensi."}</p></div><div className="relative z-10 flex flex-wrap items-center gap-2">{settings ? <StatusPill tone="success">Terverifikasi</StatusPill> : <StatusPill tone="warning">Perlu pengaturan</StatusPill>}<Button href="/pengaturan" variant="secondary">{settings ? "Lihat pengaturan" : "Atur saldo awal"}</Button></div></div></section>;
}

