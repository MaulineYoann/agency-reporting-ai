import { StatDelta } from "@/design-system/patterns/stat-delta";

export function KpiCard({
  label,
  value,
  delta,
  helper,
  inverseDelta = false,
}: {
  label: string;
  value: string;
  delta?: number;
  helper: string;
  inverseDelta?: boolean;
}) {
  return (
    <div className="px-5 py-5 sm:px-6">
      <p className="text-[13px] font-medium text-[var(--color-muted)]">{label}</p>
      <div className="mt-2 flex flex-wrap items-baseline gap-x-3 gap-y-1">
        <p className="text-[2rem] leading-none font-semibold tracking-[-0.03em] text-[var(--color-ink)] tabular-nums">
          {value}
        </p>
        {delta !== undefined ? <StatDelta value={delta} inverse={inverseDelta} /> : null}
      </div>
      <p className="mt-2 text-[13px] leading-5 text-[var(--color-muted)]">{helper}</p>
    </div>
  );
}
