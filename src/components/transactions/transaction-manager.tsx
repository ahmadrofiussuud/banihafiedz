"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { CancelRecordDialog } from "@/components/finance/cancel-record-dialog";
import { Icon } from "@/components/ui/icon";
import { StatusPill } from "@/components/finance/finance-ui";
import { apiError } from "@/lib/client/api-error";
import { jakartaToday } from "@/lib/date";

type Category = { id: string; name: string; direction: "inflow" | "outflow" | "both"; context: string };
type Transaction = { id: string; business_date: string; direction: "inflow" | "outflow"; classification: string; amount_idr: number; category_id: string; context_label: string | null; notes: string | null; is_void: boolean; void_reason: string | null; categories?: { name: string } | null };
type FormState = { business_date: string; direction: "inflow" | "outflow"; classification: string; amount_idr: string; category_id: string; context_label: string; notes: string };

const initialForm = (): FormState => ({ business_date: jakartaToday(), direction: "inflow", classification: "business_income", amount_idr: "", category_id: "", context_label: "", notes: "" });
const idr = new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", maximumFractionDigits: 0 });

export function TransactionManager() {
  const searchParams = useSearchParams();
  const [items, setItems] = useState<Transaction[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [form, setForm] = useState<FormState>(initialForm);
  const [editing, setEditing] = useState<string | null>(null);
  const [open, setOpen] = useState(searchParams.get("action") === "new");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [cancelling, setCancelling] = useState<Transaction | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    const response = await fetch("/api/transactions", { cache: "no-store" });
    if (response.ok) { const data = await response.json(); setItems(data.transactions); setCategories(data.categories); }
    else setMessage(await apiError(response, "Data transaksi gagal dimuat."));
    setLoading(false);
  }, []);

  useEffect(() => {
    const timer = window.setTimeout(() => void load(), 0);
    return () => window.clearTimeout(timer);
  }, [load]);
  const availableCategories = useMemo(() => categories.filter((item) => item.direction === form.direction || item.direction === "both"), [categories, form.direction]);

  function startNew() { setEditing(null); setForm(initialForm()); setMessage(""); setOpen(true); }
  function startEdit(item: Transaction) { setEditing(item.id); setForm({ business_date: item.business_date, direction: item.direction, classification: item.classification, amount_idr: String(item.amount_idr), category_id: item.category_id, context_label: item.context_label ?? "", notes: item.notes ?? "" }); setOpen(true); }
  function setDirection(direction: "inflow" | "outflow") { setForm((old) => ({ ...old, direction, category_id: "", classification: direction === "inflow" ? "business_income" : "household_expense" })); }

  async function submit(event: React.FormEvent) {
    event.preventDefault(); setSaving(true); setMessage("");
    const response = await fetch(`/api/transactions${editing ? `?id=${editing}` : ""}`, { method: editing ? "PATCH" : "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...form, amount_idr: Number(form.amount_idr) }) });
    if (response.ok) { setOpen(false); setForm(initialForm()); setEditing(null); setMessage(editing ? "Transaksi berhasil diperbarui." : "Transaksi berhasil ditambahkan."); await load(); }
    else setMessage(await apiError(response, "Transaksi gagal disimpan. Periksa kembali isian."));
    setSaving(false);
  }


  return <>
    <div className="mb-5 flex flex-wrap items-center justify-between gap-3"><div><p className="text-sm text-[var(--muted)]">Data tersimpan langsung ke kas keluarga sesuai hak akses akun.</p>{message ? <p className="mt-1 text-xs font-semibold text-[var(--green-700)]">{message}</p> : null}</div><button className="finance-button" onClick={startNew} type="button"><Icon name="plus" size={17} />Tambah transaksi</button></div>
    <section className="overflow-hidden rounded-[13px] border border-[var(--border)] bg-white">
      {loading ? <p className="p-6 text-sm text-[var(--muted)]">Memuat transaksi...</p> : items.length === 0 ? <div className="grid min-h-56 place-items-center p-6 text-center"><div><span className="mx-auto grid size-12 place-items-center rounded-xl bg-[#e9f4ed] text-[var(--green-700)]"><Icon name="wallet" /></span><h2 className="mt-3 font-bold text-[var(--green-900)]">Belum ada transaksi</h2><p className="mt-1 text-sm text-[var(--muted)]">Tambahkan kas masuk atau kas keluar pertama.</p></div></div> : <div className="divide-y divide-[var(--border)]">{items.map((item) => <article className={`flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:px-5 ${item.is_void ? "bg-[#f5f6f5] opacity-65" : ""}`} key={item.id}><span className={`grid size-10 shrink-0 place-items-center rounded-[10px] ${item.direction === "inflow" ? "bg-[#e4f2e8] text-[#1c7653]" : "bg-[#fff0d8] text-[#a66a19]"}`}><Icon name={item.direction === "inflow" ? "arrow-up-right" : "receipt"} size={19} /></span><div className="min-w-0 flex-1"><div className="flex flex-wrap items-center gap-2"><h3 className="font-semibold text-[var(--green-900)]">{item.context_label || item.categories?.name || "Transaksi"}</h3>{item.is_void ? <StatusPill tone="danger">Dibatalkan</StatusPill> : <StatusPill tone={item.direction === "inflow" ? "success" : "warning"}>{item.direction === "inflow" ? "Pemasukan" : "Pengeluaran"}</StatusPill>}</div><p className="mt-1 text-xs text-[var(--muted)]">{item.categories?.name} · {new Date(`${item.business_date}T00:00:00`).toLocaleDateString("id-ID", { day: "numeric", month: "short", year: "numeric" })}{item.notes ? ` · ${item.notes}` : ""}</p></div><p className={`text-base font-bold ${item.direction === "inflow" ? "text-[var(--green-700)]" : "text-[#94601f]"}`}>{item.direction === "inflow" ? "+" : "−"} {idr.format(item.amount_idr)}</p>{!item.is_void ? <div className="flex gap-2"><button aria-label="Edit transaksi" className="grid size-9 place-items-center rounded-lg border border-[var(--border)] text-[var(--green-700)] hover:bg-[#edf5ef]" onClick={() => startEdit(item)} type="button"><Icon name="settings" size={16} /></button><button aria-label="Batalkan transaksi" className="grid size-9 place-items-center rounded-lg border border-[#edd4cf] text-[#a5463c] hover:bg-[#faeeee]" onClick={() => setCancelling(item)} type="button"><Icon name="x" size={16} /></button></div> : null}</article>)}</div>}
    </section>

    {cancelling && <CancelRecordDialog title="Batalkan transaksi" recordLabel={cancelling.context_label || cancelling.categories?.name || "Transaksi"} endpoint={`/api/transactions?id=${encodeURIComponent(cancelling.id)}`} requireReason onClose={() => setCancelling(null)} onSuccess={async () => { setMessage("Transaksi dibatalkan dan riwayat tetap tersimpan."); await load(); }} />}
    {open ? <div className="fixed inset-0 z-[70] flex items-end justify-center bg-[#062a20]/55 p-0 sm:items-center sm:p-5"><button aria-label="Tutup formulir" className="absolute inset-0" onClick={() => setOpen(false)} type="button" /><form className="relative z-10 max-h-[92vh] w-full max-w-xl overflow-y-auto rounded-t-[18px] bg-white p-5 shadow-2xl sm:rounded-[16px] sm:p-6" onSubmit={submit}><div className="flex items-start justify-between gap-4"><div><p className="text-[10px] font-bold uppercase tracking-[.08em] text-[var(--green-700)]">Kas aktual</p><h2 className="mt-1 text-xl font-bold text-[var(--green-900)]">{editing ? "Edit transaksi" : "Tambah transaksi"}</h2></div><button className="grid size-9 place-items-center rounded-lg bg-[#edf4ef] text-[var(--green-800)]" onClick={() => setOpen(false)} type="button"><Icon name="x" size={18} /></button></div><div className="mt-6 grid gap-4 sm:grid-cols-2"><label className="form-field"><span>Tanggal</span><input required type="date" value={form.business_date} onChange={(e) => setForm({ ...form, business_date: e.target.value })} /></label><label className="form-field"><span>Jenis</span><select value={form.direction} onChange={(e) => setDirection(e.target.value as "inflow" | "outflow")}><option value="inflow">Pemasukan</option><option value="outflow">Pengeluaran</option></select></label><label className="form-field"><span>Kategori</span><select required value={form.category_id} onChange={(e) => setForm({ ...form, category_id: e.target.value })}><option value="">Pilih kategori</option>{availableCategories.map((category) => <option key={category.id} value={category.id}>{category.name}</option>)}</select></label><label className="form-field"><span>Nominal (Rp)</span><input min="1" required type="number" value={form.amount_idr} onChange={(e) => setForm({ ...form, amount_idr: e.target.value })} /></label><label className="form-field sm:col-span-2"><span>Judul / konteks</span><input maxLength={120} placeholder="Contoh: Penerimaan scaffolding" value={form.context_label} onChange={(e) => setForm({ ...form, context_label: e.target.value })} /></label><label className="form-field sm:col-span-2"><span>Catatan opsional</span><textarea maxLength={1000} rows={3} value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} /></label></div><button className="finance-button mt-6 w-full" disabled={saving} type="submit">{saving ? "Menyimpan..." : editing ? "Simpan perubahan" : "Tambah transaksi"}</button></form></div> : null}
  </>;
}
