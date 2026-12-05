type StatusBadgeProps = {
  children: React.ReactNode;
};

export function StatusBadge({ children }: StatusBadgeProps) {
  return (
    <span className="inline-flex min-h-7 items-center rounded-lg border border-[#b9d3c1] bg-[#ecf7ee] px-3 text-xs font-semibold text-[#176747]">
      {children}
    </span>
  );
}
