import type { Metadata } from "next";
import { AppShell } from "@/components/layout/app-shell";
import { DetailList, MetricCard, PageHeading, Panel } from "@/components/finance/finance-ui";
import { requireRouteParam } from "@/lib/validation/route-param";

export const metadata: Metadata = { title: "Detail Usaha" };

export default async function BusinessDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const slug = requireRouteParam((await params).slug, "slug");

  const title = slug.charAt(0).toUpperCase() + slug.slice(1).replaceAll("-", " ");
  return (
    <AppShell>
      <PageHeading description="Penerimaan aktual dan dasar pembagian ditampilkan transparan tanpa menganggap biaya produksi sebagai nol." eyebrow="Usaha Keluarga / Detail" title={title} />
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4"><MetricCard label="Penerimaan kotor" note="contoh sebelum penjelasan biaya" value="Rp4,5 jt" /><MetricCard label="Bagian keluarga" note="contoh penerimaan aktual" value="Rp3,0 jt" /><MetricCard label="Bagian pekerja" note="default 1/3 untuk Garam" value="Rp1,5 jt" /><MetricCard label="Penyesuaian" note="harus dijelaskan manual" value="Rp0" /></div>
      <div className="mt-5 grid gap-5 xl:grid-cols-[1.5fr_1fr]"><Panel icon="briefcase" subtitle="Setiap rupiah harus dapat direkonsiliasi" title="Dasar pembagian"><DetailList rows={[{ title: "Nilai yang dibagikan", subtitle: "Basis contoh yang disepakati", value: "Rp4.500.000", status: "Contoh", tone: "neutral" }, { title: "Bagian keluarga", subtitle: "Sisa setelah bagian pekerja", value: "Rp3.000.000", status: "2/3", tone: "success" }, { title: "Bagian pekerja", subtitle: "Default dapat disesuaikan", value: "Rp1.500.000", status: "1/3", tone: "warning" }]} /></Panel><Panel icon="clipboard" subtitle="Informasi yang masih perlu diverifikasi" title="Catatan biaya"><DetailList rows={[{ title: "Biaya produksi", subtitle: "Belum ada dasar terverifikasi", status: "Bukan nol", tone: "warning" }, { title: "Kas keluarga", subtitle: "Hanya nominal yang diterima", status: "Rp3,0 jt", tone: "success", icon: "wallet" }]} /></Panel></div>
      <p className="mt-6 text-[10px] uppercase tracking-[0.055em] text-[#81958b]">Referensi route: {slug} · Data sintetis · Belum terhubung database</p>
    </AppShell>
  );
}
