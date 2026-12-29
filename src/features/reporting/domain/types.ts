export type ReportStatus = "draft" | "validated" | "attention";
export type MetricUnit = "number" | "currency" | "percent";

export interface Kpi {
  id: string;
  label: string;
  value: number;
  previousValue: number;
  target: number;
  unit: MetricUnit;
  inverseDelta?: boolean;
  helper: string;
}

export interface TimePoint {
  label: string;
  sessions: number;
  conversions: number;
}

export interface ClientReport {
  id: string;
  clientName: string;
  sector: string;
  owner: string;
  periodLabel: string;
  previousPeriodLabel: string;
  status: ReportStatus;
  updatedAtLabel: string;
  summary: string;
  kpis: Kpi[];
  series: TimePoint[];
}

export type AnomalyKind = "strong-drop" | "spike" | "missed-target";
export type AnomalySeverity = "warning" | "danger" | "info";

export interface Anomaly {
  id: string;
  kpiId: string;
  kind: AnomalyKind;
  severity: AnomalySeverity;
  title: string;
  description: string;
}
