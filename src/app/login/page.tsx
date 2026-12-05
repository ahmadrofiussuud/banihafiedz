import type { Metadata } from "next";
import { Icon } from "@/components/ui/icon";

export const metadata: Metadata = { title: "Login" };

const errorMessages: Record<string, string> = {
  invalid_credentials: "Email atau kata sandi tidak sesuai.",
  access_denied: "Akun ini belum aktif. Hubungi admin keluarga.",
  invalid_request: "Permintaan masuk tidak valid. Silakan coba lagi.",
  not_configured: "Koneksi autentikasi belum dikonfigurasi.",
};

export default async function LoginPage({ searchParams }: { searchParams: Promise<{ error?: string; next?: string }> }) {
  const params = await searchParams;
  const errorMessage = params.error ? errorMessages[params.error] : undefined;
  const nextPath = params.next?.startsWith("/") && !params.next.startsWith("//") ? params.next : "/dashboard";

  return (
    <main className="grid min-h-screen bg-[#f4f7f4] lg:grid-cols-[.92fr_1.08fr]">
      <section
        className="relative hidden min-h-screen flex-col justify-between overflow-hidden bg-cover bg-center p-12 text-white lg:flex xl:p-16"
        style={{
          backgroundImage:
            "linear-gradient(115deg, rgba(5, 43, 32, 0.94) 0%, rgba(8, 55, 41, 0.84) 48%, rgba(8, 55, 41, 0.68) 100%), url('/images/rumah-bani-hafiedz.png')",
        }}
      >
        <div className="relative z-10 flex items-center gap-3"><span className="grid size-11 place-items-center rounded-xl bg-white text-sm font-extrabold text-[var(--green-950)]">BH</span><div><p className="text-base font-extrabold tracking-[0.04em]">BANI HAFIEDZ</p><p className="text-[11px] text-emerald-100/70">Finance</p></div></div>
        <div className="relative z-10 max-w-[510px]">
          <p className="text-xs font-bold uppercase tracking-[0.12em] text-emerald-200/75">Satu kas - Lima saudara</p>
          <h1 className="mt-5 text-[42px] font-bold leading-[1.12] tracking-[-0.045em] xl:text-[48px]">Keuangan keluarga yang transparan dan tetap sederhana.</h1>
          <p className="mt-6 max-w-[460px] text-sm leading-7 text-emerald-50/72">Catat arus kas aktual, pantau kewajiban, dan pahami usaha keluarga tanpa mencampurkan saldo dengan rencana.</p>
        </div>
        <div className="relative z-10 flex items-center gap-3 text-[11px] text-emerald-100/58"><Icon name="lock" size={16} /><span>Akses privat untuk akun yang disediakan admin</span></div>
      </section>

      <section className="flex min-h-screen items-center justify-center px-5 py-10 sm:px-10">
        <div className="w-full max-w-[430px]">
          <div className="mb-10 flex items-center gap-3 lg:hidden"><span className="grid size-11 place-items-center rounded-xl bg-[var(--green-900)] text-sm font-extrabold text-white">BH</span><div><p className="text-base font-extrabold tracking-[0.03em] text-[var(--green-900)]">BANI HAFIEDZ</p><p className="text-[11px] text-[var(--muted)]">Keuangan keluarga privat</p></div></div>
          <p className="text-[11px] font-bold uppercase tracking-[0.1em] text-[var(--green-700)]">Portal keluarga</p>
          <h2 className="mt-2 text-[32px] font-bold tracking-[-0.04em] text-[var(--green-900)]">Selamat datang kembali</h2>
          <p className="mt-3 text-sm leading-6 text-[var(--muted)]">Masuk menggunakan email dan kata sandi yang telah dibuat oleh admin keluarga.</p>

          <form action="/auth/login" className="mt-8 space-y-5" method="post">
            <input name="next" type="hidden" value={nextPath} />
            <label className="block"><span className="text-xs font-semibold text-[#395447]">Alamat email</span><span className="mt-2 flex h-12 items-center gap-3 rounded-[10px] border border-[var(--border)] bg-white px-4 text-[var(--muted)] focus-within:border-[#72a087]"><Icon name="user" size={18} /><input autoComplete="email" className="h-full min-w-0 flex-1 border-0 bg-transparent text-sm text-[var(--foreground)] outline-none" maxLength={254} name="email" placeholder="nama@keluarga.id" required type="email" /></span></label>
            <label className="block"><span className="text-xs font-semibold text-[#395447]">Kata sandi</span><span className="mt-2 flex h-12 items-center gap-3 rounded-[10px] border border-[var(--border)] bg-white px-4 text-[var(--muted)] focus-within:border-[#72a087]"><Icon name="lock" size={18} /><input autoComplete="current-password" className="h-full min-w-0 flex-1 border-0 bg-transparent text-sm text-[var(--foreground)] outline-none" maxLength={256} minLength={8} name="password" placeholder="Masukkan kata sandi" required type="password" /></span></label>
            {errorMessage ? <p aria-live="polite" className="rounded-[10px] border border-[#e9c8be] bg-[#fff2ee] px-4 py-3 text-xs leading-5 text-[#8a3e2f]" role="alert">{errorMessage}</p> : null}
            <button className="flex h-12 w-full items-center justify-center gap-2 rounded-[10px] bg-[var(--green-700)] text-sm font-bold text-white transition hover:bg-[var(--green-800)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--green-700)]" type="submit">Masuk ke akun <Icon name="arrow-right" size={18} /></button>
          </form>

          <div className="mt-5 rounded-[10px] border border-[#cfe0d4] bg-[#eaf3ed] p-4 text-xs leading-5 text-[#4f6f5f]">Hanya akun yang dibuat admin yang dapat masuk. Tidak ada akun demo atau pendaftaran publik.</div>
          <p className="mt-8 text-center text-[10px] uppercase tracking-[0.07em] text-[#91a197]">Bani Hafiedz Finance - Akses privat keluarga</p>
        </div>
      </section>
    </main>
  );
}

