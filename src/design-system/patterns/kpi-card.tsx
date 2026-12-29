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
    <Card className="p-5">
      <p className="text-sm font-bold text-[var(--color-muted)]">{label}</p>
      <div className="mt-3 flex flex-wrap items-end justify-between gap-3">
        <p className="text-3xl font-black tracking-tight text-[var(--color-ink)]">{value}</p>
        <StatDelta value={delta} inverse={inverseDelta} />
      </div>
      <p className="mt-3 text-sm leading-6 text-[var(--color-muted)]">{helper}</p>
    </Card>
  );
}
