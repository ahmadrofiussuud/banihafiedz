"use client";

import { useEffect, useId, useRef, useState } from "react";
import { apiError } from "@/lib/client/api-error";

type Props = {
  title: string;
  recordLabel: string;
  endpoint: string;
  requireReason?: boolean;
  onClose: () => void;
  onSuccess: () => Promise<void> | void;
};

/** In-page confirmation: never depends on browser prompt/confirm. */
export function CancelRecordDialog({ title, recordLabel, endpoint, requireReason = false, onClose, onSuccess }: Props) {
  const dialog = useRef<HTMLDialogElement>(null);
  const submitting = useRef(false);
  const titleId = useId();
  const descriptionId = useId();
  const [reason, setReason] = useState("");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const element = dialog.current;
    if (element && !element.open) element.showModal();
    return () => { if (element?.open) element.close(); };
  }, []);

  function close() {
    if (!submitting.current) onClose();
  }

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submitting.current) return;
    const trimmed = reason.trim();
    if (requireReason && trimmed.length < 3) {
      setError("Masukkan alasan pembatalan minimal 3 karakter.");
      return;
    }
    submitting.current = true;
    setSaving(true);
    setError("");
    try {
      const response = await fetch(endpoint, {
        method: "DELETE",
        ...(requireReason ? { headers: { "Content-Type": "application/json" }, body: JSON.stringify({ reason: trimmed }) } : {}),
      });
      if (!response.ok) {
        setError(await apiError(response, "Data gagal dibatalkan. Silakan coba lagi."));
        return;
      }
      onClose();
      await onSuccess();
    } catch {
      setError("Koneksi terputus. Periksa status data dan coba lagi.");
    } finally {
      submitting.current = false;
      setSaving(false);
    }
  }

  return (
    <dialog ref={dialog} aria-labelledby={titleId} aria-describedby={descriptionId}
      onCancel={(event) => { event.preventDefault(); close(); }}
      className="fixed inset-x-0 bottom-0 top-auto m-0 max-h-[90dvh] w-full max-w-none overflow-y-auto rounded-t-[18px] bg-white p-5 text-[var(--green-900)] shadow-2xl backdrop:bg-[#062a20]/55 sm:inset-0 sm:m-auto sm:h-fit sm:max-w-md sm:rounded-[16px] sm:p-6">
      <form onSubmit={submit}>
        <h2 id={titleId} className="text-xl font-bold">{title}</h2>
        <p id={descriptionId} className="mt-3 text-sm text-[var(--muted)]">Catatan <strong className="text-[var(--green-900)]">{recordLabel}</strong> akan dibatalkan. Riwayat tetap tersimpan dan tidak dihapus permanen.</p>
        {requireReason && <label className="form-field mt-5"><span>Alasan pembatalan</span><textarea required minLength={3} maxLength={500} rows={3} value={reason} disabled={saving} onChange={(event) => setReason(event.target.value)} placeholder="Tulis alasan koreksi" /></label>}
        {error && <p role="alert" className="mt-4 rounded-lg bg-[#faeeee] p-3 text-sm text-[#a5463c]">{error}</p>}
        <div className="mt-6 grid grid-cols-2 gap-3">
          <button type="button" onClick={close} disabled={saving} className="min-h-11 rounded-lg border border-[var(--border)] px-3 text-sm font-semibold">Kembali</button>
          <button type="submit" disabled={saving || (requireReason && reason.trim().length < 3)} className="min-h-11 rounded-lg bg-[#a5463c] px-3 text-sm font-semibold text-white hover:bg-[#87332b] disabled:opacity-50">{saving ? "Memproses..." : "Ya, batalkan"}</button>
        </div>
      </form>
    </dialog>
  );
}
