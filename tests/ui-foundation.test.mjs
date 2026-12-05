import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { test } from "node:test";

const appRoutes = [
  "src/app/dashboard/page.tsx",
  "src/app/transaksi/page.tsx",
  "src/app/transaksi/[id]/page.tsx",
  "src/app/usaha/page.tsx",
  "src/app/usaha/[slug]/page.tsx",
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
    "src/components/finance/route-previews.tsx",
    "src/components/ui/icon.tsx",
  ]) {
    assert.equal(existsSync(file), true, `Komponen UI tidak ditemukan: ${file}`);
  }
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
