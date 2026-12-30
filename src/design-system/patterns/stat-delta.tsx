import { formatSignedPercent } from "@/lib/format";
import { cn } from "@/lib/cn";

export function StatDelta({
  value,
  inverse = false,
  label = "par rapport au mois précédent",
}: {
  value: number;
  inverse?: boolean;
  label?: string;
}) {
  const isPositive = inverse ? value < 0 : value > 0;
  const isNegative = inverse ? value > 0 : value < 0;
  const arrow = value > 0 ? "↗" : value < 0 ? "↘" : "→";

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-md bg-[var(--color-surface-muted)] px-2 py-1 text-sm font-extrabold tabular-nums",
        isPositive && "text-[var(--color-success)]",
        isNegative && "text-[var(--color-danger)]",
        !isPositive && !isNegative && "text-[var(--color-muted)]",
      )}
      aria-label={`${formatSignedPercent(value)} ${label}`}
    >
      <span aria-hidden="true">{arrow}</span>
      {formatSignedPercent(value)}
    </span>
  );
}
