"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Icon, type IconName } from "@/components/ui/icon";

type NavItem = { href: string; label: string; icon: IconName };

const mainNavigation: NavItem[] = [
  { href: "/dashboard", label: "Ringkasan", icon: "home" },
  { href: "/transaksi", label: "Transaksi", icon: "wallet" },
  { href: "/usaha", label: "Usaha Keluarga", icon: "briefcase" },
  { href: "/tagihan", label: "Tagihan", icon: "receipt" },
  { href: "/utang-piutang", label: "Utang & Piutang", icon: "landmark" },
  { href: "/perencanaan", label: "Perencanaan", icon: "target" },
  { href: "/laporan", label: "Laporan", icon: "chart" },
];

const accountNavigation: NavItem[] = [{ href: "/pengaturan", label: "Pengaturan", icon: "settings" }];

function isActive(pathname: string, href: string) {
  return pathname === href || (href !== "/dashboard" && pathname.startsWith(`${href}/`));
}

function NavLink({ item, pathname, onNavigate }: { item: NavItem; pathname: string; onNavigate?: () => void }) {
  const active = isActive(pathname, item.href);
  return (
    <Link aria-current={active ? "page" : undefined} className={`app-nav-link ${active ? "is-active" : ""}`} href={item.href} onClick={onNavigate}>
      <span className="app-nav-icon"><Icon name={item.icon} size={19} /></span><span>{item.label}</span>
    </Link>
  );
}

function SidebarContent({ pathname, close }: { pathname: string; close?: () => void }) {
  return (
    <>
      <div className="flex h-[82px] items-center gap-3 border-b border-white/15 px-5">
        <div className="grid size-10 place-items-center rounded-[10px] bg-white text-sm font-extrabold text-[var(--green-950)]">BH</div>
        <div><p className="text-[15px] font-extrabold tracking-[0.03em] text-white">BANI HAFIEDZ</p><p className="mt-0.5 text-[10px] text-emerald-100/75">Keuangan keluarga privat</p></div>
      </div>
      <nav aria-label="Navigasi utama" className="flex min-h-0 flex-1 flex-col overflow-y-auto px-4 py-5">
        <p className="nav-section-label"><span>Menu utama</span></p>
        <div className="mt-2 space-y-1">{mainNavigation.map((item) => <NavLink item={item} key={item.href} pathname={pathname} onNavigate={close} />)}</div>
        <div className="mt-6 border-t border-white/15 pt-5">
          <p className="nav-section-label"><span>Akun</span></p>
          <div className="mt-2 space-y-1">
            {accountNavigation.map((item) => <NavLink item={item} key={item.href} pathname={pathname} onNavigate={close} />)}
            <form action="/auth/logout" method="post"><button className="app-nav-link w-full" type="submit"><span className="app-nav-icon"><Icon name="arrow-right" size={19} /></span><span>Keluar</span></button></form>
          </div>
        </div>
      </nav>
      <div className="sidebar-account shrink-0 px-5 py-4">
        <div className="flex items-center gap-3"><span className="grid size-9 shrink-0 place-items-center rounded-full bg-[#e9f4ed] text-xs font-bold text-[var(--green-800)]">AK</span><div className="min-w-0"><p className="truncate text-sm font-semibold text-white">Anggota keluarga</p><p className="truncate text-[11px] text-emerald-100/70">Akun privat</p></div></div>
        <p className="mt-3 border-t border-white/10 pt-2.5 text-[9px] font-medium uppercase tracking-[0.08em] text-emerald-100/55">Akses keluarga privat</p>
      </div>
    </>
  );
}

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [search, setSearch] = useState("");

  useEffect(() => {
    document.body.style.overflow = drawerOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [drawerOpen]);

  const currentLabel = [...mainNavigation, ...accountNavigation].find((item) => isActive(pathname, item.href))?.label ?? "Portal Keuangan";
  const searchResults = search.trim() ? [...mainNavigation, ...accountNavigation].filter((item) => item.label.toLocaleLowerCase("id").includes(search.trim().toLocaleLowerCase("id"))) : [];

  return (
    <div className="min-h-screen bg-[var(--canvas)]">
      <aside className="app-sidebar sidebar-pattern hidden lg:flex"><SidebarContent pathname={pathname} /></aside>
      {drawerOpen ? (
        <div className="fixed inset-0 z-50 lg:hidden">
          <button aria-label="Tutup menu" className="absolute inset-0 bg-[#062a20]/55" onClick={() => setDrawerOpen(false)} type="button" />
          <aside className="sidebar-pattern relative flex h-full w-[min(300px,84vw)] flex-col overflow-hidden bg-[var(--green-950)] shadow-2xl">
            <button aria-label="Tutup menu" className="absolute right-3 top-4 z-10 grid size-10 place-items-center rounded-lg text-white hover:bg-white/10" onClick={() => setDrawerOpen(false)} type="button"><Icon name="x" /></button>
            <SidebarContent close={() => setDrawerOpen(false)} pathname={pathname} />
          </aside>
        </div>
      ) : null}
      <div className="lg:pl-[244px]">
        <header className="app-topbar">
          <div className="flex min-w-0 items-center gap-3 lg:hidden">
            <button aria-expanded={drawerOpen} aria-label="Buka menu" className="mobile-menu-button" onClick={() => setDrawerOpen(true)} type="button"><Icon name="menu" size={22} /></button>
            <div className="min-w-0"><p className="truncate text-[16px] font-extrabold tracking-[-.01em] text-[var(--green-700)]">BANI HAFIEDZ</p><p className="truncate text-[10px] text-[var(--muted)]">Keuangan keluarga privat</p></div>
          </div>
          <p className="hidden text-sm text-[var(--muted)] lg:block">Portal Keuangan <span className="px-1.5 text-[#a5b3aa]">/</span> {currentLabel}</p>
          <div className="ml-auto flex items-center gap-2 sm:gap-3">
            <div className="relative hidden md:block">
              <label className="topbar-search flex"><Icon name="search" size={17} /><span className="sr-only">Cari menu</span><input aria-label="Cari menu" autoComplete="off" onChange={(event) => setSearch(event.target.value)} placeholder="Cari menu..." value={search} /></label>
              {search ? <div className="absolute right-0 top-[calc(100%+8px)] z-50 w-full min-w-56 overflow-hidden rounded-xl border border-[var(--border)] bg-white p-1.5 shadow-xl">{searchResults.length ? searchResults.map((item) => <Link className="flex items-center gap-2 rounded-lg px-3 py-2.5 text-xs font-semibold text-[var(--green-900)] hover:bg-[#edf5ef]" href={item.href} key={item.href} onClick={() => setSearch("")}><Icon name={item.icon} size={16} />{item.label}</Link>) : <p className="px-3 py-3 text-xs text-[var(--muted)]">Menu tidak ditemukan.</p>}</div> : null}
            </div>
            <Link aria-label="Lihat tagihan" className="relative grid size-10 place-items-center rounded-full text-[var(--green-800)] hover:bg-[#edf5ef]" href="/tagihan"><Icon name="bell" size={20} /><span className="absolute right-2 top-1.5 size-1.5 rounded-full bg-[#2e8d68]" /></Link>
            <span className="grid size-10 place-items-center rounded-full bg-[#dcefe3] text-xs font-bold text-[var(--green-800)]">FH</span>
          </div>
        </header>
        <main className="min-h-[calc(100vh-76px)] px-4 py-7 sm:px-7 lg:px-9 lg:py-8 xl:px-[37px]"><div className="mx-auto w-full max-w-[1180px]">{children}</div></main>
      </div>
    </div>
  );
}


