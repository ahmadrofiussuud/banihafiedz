const messages: Record<string, string> = {
  INVALID_INPUT: "Isian belum valid. Periksa tanggal, kategori, dan nominal.",
  INVALID_ORIGIN: "Sesi keamanan tidak valid. Muat ulang halaman lalu coba lagi.",
  UNAUTHORIZED: "Sesi login telah berakhir. Silakan masuk kembali.",
  ROW_NOT_CHANGED: "Data tidak ditemukan atau sudah berubah.",
  VOID_REASON_REQUIRED: "Masukkan alasan pembatalan minimal 3 karakter.",
  OBLIGATION_LOCKED_AFTER_PAYMENT: "Jenis dan nominal pokok tidak dapat diubah setelah ada pembayaran.",
  WRITE_FAILED: "Data tidak berhasil disimpan. Tidak ada perubahan sebagian.",
  AMOUNT_LOCKED_AFTER_REALIZATION: "Nominal tidak dapat diubah setelah direalisasikan sebagian.",
};

export async function apiError(response: Response, fallback: string) {
  const data = await response.clone().json().catch(() => null) as { error?: string; message?: string } | null;
  if (data?.error && messages[data.error]) return messages[data.error];
  if (response.status === 401) return messages.UNAUTHORIZED;
  if (response.status === 403) return "Akun ini tidak memiliki izin untuk tindakan tersebut.";
  if (response.status === 404) return "Data tidak ditemukan atau sudah berubah.";
  if (response.status === 409) return data?.message || "Perubahan bertabrakan dengan data terbaru. Muat ulang lalu coba lagi.";
  return fallback;
}
