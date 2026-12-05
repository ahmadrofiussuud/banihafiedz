import type { RouteDefinition } from "@/types/navigation";

export const primaryRoutes: readonly RouteDefinition[] = [
  { href: "/login", label: "Login" },
  { href: "/dashboard", label: "Dashboard" },
  { href: "/transaksi", label: "Transaksi" },
  { href: "/usaha", label: "Usaha" },
  { href: "/tagihan", label: "Tagihan" },
  { href: "/utang-piutang", label: "Utang & Piutang" },
  { href: "/perencanaan", label: "Perencanaan" },
  { href: "/laporan", label: "Laporan" },
  { href: "/pengaturan", label: "Pengaturan" },
];
