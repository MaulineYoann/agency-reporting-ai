import { Card } from "@/design-system/primitives/card";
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
  delta: number;
  helper: string;
  inverseDelta?: boolean;
}) {
  return (
    <Card className="relative overflow-hidden p-5 before:absolute before:inset-x-0 before:top-0 before:h-1 before:bg-[var(--color-accent)]">
      <p className="font-mono text-[11px] font-bold tracking-[0.14em] text-[var(--color-muted)] uppercase">
        {label}
      </p>
      <div className="mt-3 flex flex-wrap items-end justify-between gap-x-3 gap-y-1">
        <p className="text-[2.6rem] leading-none font-black tracking-[-0.03em] text-[var(--color-ink)] tabular-nums">
          {value}
        </p>
        <StatDelta value={delta} inverse={inverseDelta} />
      </div>
      <p className="mt-3 border-t border-[var(--color-border)] pt-3 text-sm leading-6 text-[var(--color-muted)]">
        {helper}
      </p>
    </Card>
  );
}
