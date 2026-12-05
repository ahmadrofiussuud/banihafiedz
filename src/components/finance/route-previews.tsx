import { FeaturePage, type ListRow } from "@/components/finance/finance-ui";
import type { IconName } from "@/components/ui/icon";

type PreviewConfig = {
  eyebrow: string; title: string; description: string; actionLabel?: string; actionHref?: string;
  metrics: Array<{ label: string; value: string; note: string; icon?: IconName }>;
  primaryTitle: string; primarySubtitle: string; primaryRows: ListRow[];
  secondaryTitle: string; secondarySubtitle: string; secondaryRows: ListRow[];
};

const configs = {
  transactions: {
    eyebrow: "Kas aktual", title: "Transaksi", actionLabel: "Tambah transaksi", description: "Catat setiap uang yang benar-benar masuk atau keluar dari satu kas keluarga.",
    metrics: [
      { label: "Transaksi bulan ini", value: "18", note: "contoh catatan aktual", icon: "wallet" },
      { label: "Kas masuk", value: "Rp12,5 jt", note: "contoh periode berjalan", icon: "banknote" },
      { label: "Kas keluar", value: "Rp4,28 jt", note: "contoh periode berjalan", icon: "receipt" },
      { label: "Perlu koreksi", value: "1", note: "riwayat tetap tersimpan", icon: "clipboard" },
    ],
    primaryTitle: "Riwayat transaksi", primarySubtitle: "Aktual, tidak dibatalkan, dan langsung berdampak pada kas", primaryRows: [
      { title: "Penerimaan Scaffolding", subtitle: "5 Des 2026 � dicatat Anggota", value: "+ Rp5.000.000", status: "Pemasukan", tone: "success", icon: "briefcase", href: "/transaksi/contoh-001" },
      { title: "Belanja kebutuhan rumah", subtitle: "4 Des 2026 � Rumah Surabaya", value: "- Rp725.000", status: "Pengeluaran", tone: "warning", icon: "receipt", href: "/transaksi/contoh-002" },
      { title: "Pembayaran listrik", subtitle: "2 Des 2026 � Tertaut ke tagihan", value: "- Rp830.000", status: "Aktual", tone: "neutral", icon: "banknote", href: "/transaksi/contoh-003" },
    ],
    secondaryTitle: "Pemeriksaan", secondarySubtitle: "Catatan yang perlu ditinjau tanpa menghapus sejarah", secondaryRows: [
      { title: "Konteks belum lengkap", subtitle: "1 transaksi memerlukan catatan", status: "Tinjau", tone: "warning" },
      { title: "Bukti opsional", subtitle: "Disimpan privat bila diunggah", status: "Aman", tone: "success", icon: "lock" },
    ],
  },
  businesses: {
    eyebrow: "Sumber pemasukan", title: "Usaha Keluarga", actionLabel: "Catat penerimaan", actionHref: "/transaksi?action=new", description: "Pantau penerimaan keluarga dari Scaffolding, Garam, Tembakau, dan kategori usaha lain.",
    metrics: [
      { label: "Scaffolding", value: "Rp7,5 jt", note: "contoh penerimaan aktual", icon: "briefcase" },
      { label: "Garam", value: "Rp3,0 jt", note: "contoh bagian keluarga", icon: "banknote" },
      { label: "Tembakau", value: "Rp2,0 jt", note: "contoh bagian keluarga", icon: "banknote" },
      { label: "Biaya belum pasti", value: "2 catatan", note: "tidak dianggap nol", icon: "clipboard" },
    ],
    primaryTitle: "Ringkasan sumber", primarySubtitle: "Hanya uang yang benar-benar diterima keluarga menjadi kas masuk", primaryRows: [
      { title: "Scaffolding", subtitle: "Pencatatan penerimaan dan biaya manual", value: "Rp7.500.000", status: "Aktif", tone: "success", icon: "briefcase", href: "/usaha/scaffolding" },
      { title: "Garam", subtitle: "Default keluarga 2/3 � pekerja 1/3", value: "Rp3.000.000", status: "Dapat diubah", tone: "neutral", href: "/usaha/garam" },
      { title: "Tembakau", subtitle: "Default keluarga 1/2 � petani 1/2", value: "Rp2.000.000", status: "Dapat diubah", tone: "neutral", href: "/usaha/tembakau" },
    ],
    secondaryTitle: "Aturan penting", secondarySubtitle: "Basis pembagian harus dijelaskan", secondaryRows: [
      { title: "Biaya produksi", subtitle: "Belum diverifikasi, bukan berarti nol", status: "Perlu data", tone: "warning" },
      { title: "Penerimaan bersih", subtitle: "Nominal aktual yang masuk ke kas", status: "Wajib", tone: "success" },
    ],
  },
  bills: {
    eyebrow: "Checklist bulanan", title: "Tagihan", actionLabel: "Tambah tagihan", description: "Pantau kewajiban rutin. Tagihan baru memengaruhi kas setelah pembayaran aktual dicatat.",
    metrics: [
      { label: "Bulan ini", value: "6 item", note: "contoh daftar tagihan", icon: "calendar" },
      { label: "Sudah dibayar", value: "3", note: "tertaut transaksi aktual", icon: "check" },
      { label: "Belum dibayar", value: "3", note: "belum mengurangi kas", icon: "receipt" },
      { label: "Total tertunda", value: "Rp2,52 jt", note: "bukan saldo aktual", icon: "wallet" },
    ],
    primaryTitle: "Tagihan Desember", primarySubtitle: "Pembayaran diposting satu kali ke transaksi aktual", primaryRows: [
      { title: "Listrik rumah", subtitle: "Jatuh tempo 10 Des 2026", value: "Rp850.000", status: "Belum dibayar", tone: "warning" },
      { title: "Internet", subtitle: "Jatuh tempo 15 Des 2026", value: "Rp420.000", status: "Terjadwal", tone: "neutral" },
      { title: "Air", subtitle: "Dibayar 2 Des 2026", value: "Rp310.000", status: "Dibayar", tone: "success" },
    ],
    secondaryTitle: "Template rutin", secondarySubtitle: "Dibuat ulang setiap bulan", secondaryRows: [
      { title: "Rumah Surabaya", subtitle: "4 template aktif", status: "Aktif", tone: "success", icon: "home" },
      { title: "Rumah Madura", subtitle: "2 template aktif", status: "Aktif", tone: "success", icon: "home" },
    ],
  },
  obligations: {
    eyebrow: "Kewajiban & penerimaan", title: "Utang dan Piutang", description: "Pisahkan pokok kewajiban dari arus kas pembayaran, pencairan, dan penagihan aktual.",
    metrics: [
      { label: "Utang aktif", value: "Rp6,0 jt", note: "contoh sisa pokok", icon: "landmark" },
      { label: "Piutang aktif", value: "Rp3,5 jt", note: "contoh belum tertagih", icon: "wallet" },
      { label: "Cicilan bulan ini", value: "Rp1,0 jt", note: "contoh kas keluar aktual", icon: "banknote" },
      { label: "Jatuh tempo dekat", value: "2", note: "dalam 30 hari", icon: "calendar" },
    ],
    primaryTitle: "Daftar aktif", primarySubtitle: "Pokok dan pembayaran dicatat sebagai konsep berbeda", primaryRows: [
      { title: "Pinjaman operasional", subtitle: "Sisa 6 dari 10 juta", value: "Rp6.000.000", status: "Utang", tone: "warning", icon: "landmark" },
      { title: "Pinjaman kepada kerabat", subtitle: "Belum tertagih", value: "Rp3.500.000", status: "Piutang", tone: "success", icon: "wallet" },
    ],
    secondaryTitle: "Aktivitas cicilan", secondarySubtitle: "Setiap pembayaran tertaut tepat satu transaksi", secondaryRows: [
      { title: "Cicilan pinjaman", subtitle: "1 Des 2026", value: "Rp1.000.000", status: "Terposting", tone: "success" },
      { title: "Penagihan berikutnya", subtitle: "20 Des 2026", status: "Pengingat", tone: "neutral", icon: "calendar" },
    ],
  },
  planning: {
    eyebrow: "Rencana", title: "Perencanaan Keuangan", description: "Susun kebutuhan mendatang tanpa mengurangi atau menambah saldo kas aktual.",
    metrics: [
      { label: "Rencana aktif", value: "4", note: "contoh kebutuhan mendatang", icon: "target" },
      { label: "Estimasi total", value: "Rp8,0 jt", note: "bukan kas keluar", icon: "wallet" },
      { label: "Prioritas tinggi", value: "1", note: "perlu dibahas keluarga", icon: "clipboard" },
      { label: "Direalisasikan", value: "0", note: "belum ada transaksi", icon: "check" },
    ],
    primaryTitle: "Rencana keluarga", primarySubtitle: "Realisasi harus membuat transaksi aktual yang tertaut", primaryRows: [
      { title: "Perbaikan rumah", subtitle: "Target Januari 2027", value: "Rp4.500.000", status: "Prioritas", tone: "warning", icon: "home" },
      { title: "Biaya pendidikan", subtitle: "Target Februari 2027", value: "Rp2.500.000", status: "Direncanakan", tone: "neutral" },
      { title: "Perawatan kendaraan", subtitle: "Target Maret 2027", value: "Rp1.000.000", status: "Direncanakan", tone: "neutral" },
    ],
    secondaryTitle: "Kesiapan", secondarySubtitle: "Proyeksi tidak dicampur dengan saldo", secondaryRows: [
      { title: "Saldo aktual", subtitle: "Belum ditetapkan admin", status: "Belum siap", tone: "warning", icon: "wallet" },
      { title: "Duplikasi kebutuhan", subtitle: "Belum ditemukan pada contoh", status: "Aman", tone: "success", icon: "check" },
    ],
  },
  reports: {
    eyebrow: "Pelaporan", title: "Laporan", description: "Tinjau arus kas berdasarkan periode dan klasifikasi sebelum ekspor diaktifkan.",
    metrics: [
      { label: "Kas masuk", value: "Rp12,5 jt", note: "contoh Desember", icon: "banknote" },
      { label: "Kas keluar", value: "Rp4,28 jt", note: "contoh Desember", icon: "receipt" },
      { label: "Selisih periode", value: "+ Rp8,22 jt", note: "bukan saldo pembukaan", icon: "chart" },
      { label: "Transaksi", value: "18", note: "contoh baris laporan", icon: "clipboard" },
    ],
    primaryTitle: "Ringkasan periode", primarySubtitle: "Kas, kewajiban, dan rencana ditampilkan secara terpisah", primaryRows: [
      { title: "Arus kas aktual", subtitle: "1-31 Desember 2026", value: "+ Rp8.225.000", status: "Contoh", tone: "neutral", icon: "chart" },
      { title: "Penerimaan usaha", subtitle: "Scaffolding, Garam, Tembakau", value: "Rp12.500.000", status: "Contoh", tone: "neutral", icon: "briefcase" },
      { title: "Pengeluaran rumah", subtitle: "Operasional dan tagihan", value: "Rp4.275.000", status: "Contoh", tone: "neutral", icon: "home" },
    ],
    secondaryTitle: "Ekspor", secondarySubtitle: "Belum aktif pada Phase 02", secondaryRows: [
      { title: "PDF", subtitle: "Ringkasan siap cetak", status: "Phase 06", tone: "neutral", icon: "clipboard" },
      { title: "XLSX", subtitle: "Data baris terotorisasi", status: "Phase 06", tone: "neutral", icon: "chart" },
    ],
  },
  settings: {
    eyebrow: "Administrasi", title: "Pengaturan", description: "Kelola konfigurasi keluarga tanpa membuka akses publik atau menaruh data sensitif di browser.",
    metrics: [
      { label: "Akun aktif", value: "5 / 5", note: "1 admin � 4 anggota", icon: "user" },
      { label: "Kategori", value: "12", note: "contoh aktif", icon: "clipboard" },
      { label: "Saldo awal", value: "Belum", note: "perlu verifikasi admin", icon: "wallet" },
      { label: "Penyimpanan bukti", value: "Privat", note: "diaktifkan Phase 03", icon: "lock" },
    ],
    primaryTitle: "Konfigurasi keluarga", primarySubtitle: "Perubahan sensitif hanya tersedia bagi admin", primaryRows: [
      { title: "Saldo awal dan tanggal", subtitle: "Belum diverifikasi", status: "Atur", tone: "warning", icon: "wallet" },
      { title: "Kategori transaksi", subtitle: "Pemasukan, pengeluaran, dan klasifikasi", status: "12 aktif", tone: "success" },
      { title: "Aturan bagi hasil", subtitle: "Garam dan Tembakau", status: "Default", tone: "neutral", icon: "briefcase" },
    ],
    secondaryTitle: "Akun keluarga", secondarySubtitle: "Tidak ada registrasi publik", secondaryRows: [
      { title: "Administrator", subtitle: "1 akun aktif", status: "Admin", tone: "success", icon: "user" },
      { title: "Anggota", subtitle: "4 akun aktif", status: "Penuh", tone: "neutral", icon: "user" },
    ],
  },
} satisfies Record<string, PreviewConfig>;

export type PreviewKind = keyof typeof configs;

export function RoutePreview({ kind }: { kind: PreviewKind }) {
  return <FeaturePage {...configs[kind]} />;
}

