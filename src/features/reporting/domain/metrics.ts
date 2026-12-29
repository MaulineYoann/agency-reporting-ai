import { formatCurrency, formatNumber, formatPercent } from "@/lib/format";
import type { Kpi } from "./types";

export function calculateVariation(current: number, previous: number): number {
  if (previous === 0) return current === 0 ? 0 : 1;
  return (current - previous) / Math.abs(previous);
}

export function targetProgress(kpi: Kpi): number {
  if (kpi.target === 0) return 0;
  return kpi.value / kpi.target;
}

export function formatKpiValue(kpi: Kpi, value = kpi.value): string {
  switch (kpi.unit) {
    case "currency":
      return formatCurrency(value);
    case "percent":
      return formatPercent(value);
    case "number":
      return formatNumber(value);
  }
}
