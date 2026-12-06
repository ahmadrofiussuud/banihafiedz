import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { test } from "node:test";

const appRoutes = [
  "src/app/dashboard/page.tsx",
  "src/app/transaksi/page.tsx",
  "src/app/usaha/page.tsx",
  "src/app/tagihan/page.tsx",
  "src/app/utang-piutang/page.tsx",
  "src/app/perencanaan/page.tsx",
  "src/app/laporan/page.tsx",
  "src/app/pengaturan/page.tsx",
];

test("fondasi UI Phase 02 tersedia", () => {
  for (const file of [
    "src/components/layout/app-shell.tsx",
    "src/components/finance/finance-ui.tsx",
    "src/components/ui/icon.tsx",
  ]) {
    assert.equal(existsSync(file), true, `Komponen UI tidak ditemukan: ${file}`);
  }
});

test("komponen preview sintetis sudah dibersihkan", () => {
  assert.equal(existsSync("src/components/finance/route-previews.tsx"), false);
  assert.equal(existsSync("src/components/layout/phase-placeholder.tsx"), false);
});

test("seluruh route aplikasi memakai shell Phase 02", () => {
  for (const file of appRoutes) {
    const source = readFileSync(file, "utf8");
    assert.match(source, /AppShell/, `AppShell belum dipakai: ${file}`);
    assert.doesNotMatch(source, /PhasePlaceholder/, `Placeholder masih dipakai: ${file}`);
  }
});

test("login tidak menawarkan registrasi publik", () => {
  const source = readFileSync("src/app/login/page.tsx", "utf8");
  assert.doesNotMatch(source, />\s*(Daftar|Registrasi|Sign up)\s*</i);
  assert.match(source, /Tidak ada akun demo atau pendaftaran publik/);
});

test("route produksi tidak lagi menampilkan angka sintetis", () => {
  for (const file of appRoutes) {
    const source = readFileSync(file, "utf8");
    assert.doesNotMatch(source, /data sintetis|seluruh angka masih|referensi sintetis/i, `Sisa data sintetis ditemukan: ${file}`);
  }
});

test("kontrol topbar memiliki aksi nyata", () => {
  const source = readFileSync("src/components/layout/app-shell.tsx", "utf8");
  assert.doesNotMatch(source, /placeholder="Cari data\.\.\." readOnly/);
  assert.match(source, /href="\/tagihan"/);
  assert.match(source, /setSearch/);
});

