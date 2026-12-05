import Link from "next/link";
import { Icon, type IconName } from "@/components/ui/icon";

export function DataBadge() {
  return <span className="inline-flex min-h-7 items-center rounded-lg bg-[#edf3ef] px-3 text-[10px] font-bold uppercase tracking-[0.07em] text-[#708279]">Data sintetis</span>;
}

export function Button({ children, icon, variant = "primary", disabled = false, href }: { children: React.ReactNode; icon?: IconName; variant?: "primary" | "secondary"; disabled?: boolean; href?: string }) {
  const content = <>{icon ? <Icon name={icon} size={17} /> : null}{children}</>;
  const className = `finance-button ${variant === "secondary" ? "secondary" : ""}`;
  return href ? <Link className={className} href={href}>{content}</Link> : <button className={className} disabled={disabled} type="button">{content}</button>;
}

export function PageHeading({ eyebrow, title, description, action }: { eyebrow: string; title: string; description: string; action?: React.ReactNode }) {
  return (
    <header className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div><p className="text-[11px] font-bold uppercase tracking-[0.08em] text-[var(--green-700)]">{eyebrow}</p><h1 className="mt-1.5 text-[28px] font-bold leading-tight tracking-[-0.035em] text-[var(--green-900)] sm:text-[32px]">{title}</h1><p className="mt-2 max-w-2xl text-sm leading-6 text-[var(--muted)]">{description}</p></div>
      <div className="flex shrink-0 items-center gap-2">{action}<DataBadge /></div>
    </header>
  );
}

export function MetricCard({ label, value, note, icon = "arrow-up-right" }: { label: string; value: string; note: string; icon?: IconName }) {
  return (
    <article className="finance-wave relative min-h-[118px] overflow-hidden rounded-[12px] border border-[#174f3b] bg-[var(--green-800)] p-3.5 text-white sm:min-h-36 sm:rounded-[14px] sm:p-5">
      <div className="relative z-10 flex items-start justify-between gap-2"><div className="min-w-0"><p className="text-[11px] font-medium leading-4 text-emerald-50/80 sm:text-sm">{label}</p><p className="mt-2 text-[23px] font-bold leading-none tracking-[-0.03em] sm:mt-3 sm:text-[27px]">{value}</p></div><span className="grid size-8 shrink-0 place-items-center rounded-[9px] bg-white/13 text-emerald-50 sm:size-10 sm:rounded-xl"><Icon name={icon} size={18} /></span></div>
      <p className="absolute bottom-3 left-3.5 z-10 max-w-[calc(100%-28px)] truncate text-[9px] text-emerald-50/68 sm:bottom-4 sm:left-5 sm:text-[11px]">{note}</p>
    </article>
  );
}

export function Panel({ title, subtitle, icon, aside, children, className = "" }: { title: string; subtitle?: string; icon?: IconName; aside?: React.ReactNode; children: React.ReactNode; className?: string }) {
  return (
    <section className={`overflow-hidden rounded-[13px] border border-[var(--border)] bg-white ${className}`}>
      <header className="finance-wave relative flex min-h-[72px] items-center gap-3 overflow-hidden bg-[var(--green-800)] px-5 py-3.5 text-white">
        {icon ? <span className="relative z-10 grid size-9 shrink-0 place-items-center rounded-lg bg-white/12"><Icon name={icon} size={19} /></span> : null}
        <div className="relative z-10 min-w-0"><h2 className="text-base font-bold">{title}</h2>{subtitle ? <p className="mt-1 text-[11px] leading-4 text-emerald-50/72">{subtitle}</p> : null}</div>
        {aside ? <div className="relative z-10 ml-auto shrink-0">{aside}</div> : null}
      </header>
      <div>{children}</div>
    </section>
  );
}

export function StatusPill({ children, tone = "success" }: { children: React.ReactNode; tone?: "success" | "warning" | "neutral" | "danger" }) {
  return <span className={`status-pill ${tone}`}>{children}</span>;
}

export type ListRow = { title: string; subtitle: string; value?: string; status?: string; tone?: "success" | "warning" | "neutral" | "danger"; icon?: IconName; href?: string };

export function DetailList({ rows }: { rows: ListRow[] }) {
  return (
    <div className="divide-y divide-[var(--border)] px-4 sm:px-5">
      {rows.map((row, index) => {
        const content = <div className="flex min-h-[70px] items-center gap-3 py-3.5"><span className="grid size-9 shrink-0 place-items-center rounded-[10px] bg-[#eaf4ed] text-[var(--green-700)]"><Icon name={row.icon ?? "receipt"} size={18} /></span><div className="min-w-0 flex-1"><p className="truncate text-sm font-semibold text-[var(--green-900)]">{row.title}</p><p className="mt-1 truncate text-xs text-[var(--muted)]">{row.subtitle}</p></div><div className="ml-auto text-right">{row.value ? <p className="text-sm font-semibold text-[var(--foreground)]">{row.value}</p> : null}{row.status ? <div className="mt-1"><StatusPill tone={row.tone}>{row.status}</StatusPill></div> : null}</div>{row.href ? <Icon className="shrink-0 text-[#8da197]" name="chevron-right" size={17} /> : null}</div>;
        return row.href ? <Link className="block hover:bg-[#f8fbf9]" href={row.href} key={`${row.title}-${index}`}>{content}</Link> : <div key={`${row.title}-${index}`}>{content}</div>;
      })}
    </div>
  );
}

export function FeaturePage({ eyebrow, title, description, metrics, primaryTitle, primarySubtitle, primaryRows, secondaryTitle, secondarySubtitle, secondaryRows, actionLabel }: {
  eyebrow: string; title: string; description: string;
  metrics: Array<{ label: string; value: string; note: string; icon?: IconName }>;
  primaryTitle: string; primarySubtitle: string; primaryRows: ListRow[];
  secondaryTitle: string; secondarySubtitle: string; secondaryRows: ListRow[]; actionLabel?: string;
}) {
  return (
    <>
      <PageHeading action={actionLabel ? <Button icon="plus">{actionLabel}</Button> : undefined} description={description} eyebrow={eyebrow} title={title} />
      <div className="grid grid-cols-2 gap-3 sm:gap-4 xl:grid-cols-4">{metrics.map((metric) => <MetricCard key={metric.label} {...metric} />)}</div>
      <div className="mt-5 grid gap-5 xl:grid-cols-[1.65fr_1fr]"><Panel icon="clipboard" subtitle={primarySubtitle} title={primaryTitle}><DetailList rows={primaryRows} /></Panel><Panel icon="target" subtitle={secondarySubtitle} title={secondaryTitle}><DetailList rows={secondaryRows} /></Panel></div>
      <p className="mt-6 text-[10px] uppercase tracking-[0.055em] text-[#81958b]">Pratinjau antarmuka Phase 02 � Tidak terhubung database � Seluruh angka adalah data sintetis</p>
    </>
  );
}

