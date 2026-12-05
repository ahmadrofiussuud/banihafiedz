import Link from "next/link";
import { StatusBadge } from "@/components/ui/status-badge";
import { primaryRoutes } from "@/lib/routes";

type PhasePlaceholderProps = {
  eyebrow: string;
  title: string;
  description: string;
  detail?: string;
};

export function PhasePlaceholder({ eyebrow, title, description, detail }: PhasePlaceholderProps) {
  return (
    <main className="min-h-screen overflow-x-hidden px-5 py-8 sm:px-8 lg:px-12">
      <div className="mx-auto w-full max-w-5xl">
        <header className="flex flex-col gap-5 border-b border-[var(--border)] pb-7 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm font-bold tracking-[0.12em] text-[var(--accent)]">BANI HAFIEDZ FINANCE</p>
            <p className="mt-1 text-sm text-[var(--muted)]">Fondasi lokal · data sintetis · belum terhubung database</p>
          </div>
          <StatusBadge>PHASE 01 PLACEHOLDER</StatusBadge>
        </header>

        <section className="py-10 sm:py-14">
          <p className="text-xs font-bold tracking-[0.14em] text-[var(--accent)]">{eyebrow}</p>
          <h1 className="mt-3 max-w-3xl text-3xl font-bold tracking-[-0.03em] sm:text-4xl">{title}</h1>
          <p className="mt-4 max-w-2xl text-base leading-7 text-[var(--muted)]">{description}</p>
          {detail ? (
            <div className="mt-7 rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5 text-sm leading-6 text-[var(--muted)]">
              {detail}
            </div>
          ) : null}
        </section>

        <nav aria-label="Route foundation" className="border-t border-[var(--border)] py-7">
          <p className="mb-4 text-sm font-semibold">Navigasi fondasi</p>
          <div className="flex flex-wrap gap-2">
            {primaryRoutes.map((route) => (
              <Link
                key={route.href}
                className="inline-flex min-h-11 items-center rounded-lg border border-[var(--border)] bg-[var(--surface)] px-4 text-sm font-medium transition-colors hover:border-[#8fb49d] hover:text-[var(--accent)]"
                href={route.href}
              >
                {route.label}
              </Link>
            ))}
          </div>
        </nav>
      </div>
    </main>
  );
}
