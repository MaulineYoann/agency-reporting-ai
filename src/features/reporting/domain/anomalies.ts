import { formatSignedPercent } from "@/lib/format";
import { calculateVariation, formatKpiValue } from "./metrics";
import type { Anomaly, ClientReport, Kpi } from "./types";

function anomalyForKpi(kpi: Kpi): Anomaly[] {
  const variation = calculateVariation(kpi.value, kpi.previousValue);
  const anomalies: Anomaly[] = [];
  const goodDirection = kpi.inverseDelta ? variation < 0 : variation > 0;
  const badDirection = kpi.inverseDelta ? variation > 0 : variation < 0;

  if (badDirection && Math.abs(variation) >= 0.15) {
    anomalies.push({
      id: `${kpi.id}-strong-drop`,
      kpiId: kpi.id,
      kind: "strong-drop",
      severity: Math.abs(variation) >= 0.3 ? "danger" : "warning",
      title: `${kpi.label} en forte dégradation`,
      description: `${formatKpiValue(kpi)} ce mois-ci, soit ${formatSignedPercent(variation)} par rapport au mois précédent. À expliquer avant envoi au client.`,
    });
  }

  if (goodDirection && Math.abs(variation) >= 0.25) {
    anomalies.push({
      id: `${kpi.id}-spike`,
      kpiId: kpi.id,
      kind: "spike",
      severity: "info",
      title: `${kpi.label} en forte hausse`,
      description: `${formatKpiValue(kpi)} ce mois-ci, soit ${formatSignedPercent(variation)}. Vérifier la source avant d'en faire un argument commercial.`,
    });
  }

  const missedTarget = kpi.inverseDelta ? kpi.value > kpi.target : kpi.value < kpi.target;
  if (missedTarget) {
    anomalies.push({
      id: `${kpi.id}-missed-target`,
      kpiId: kpi.id,
      kind: "missed-target",
      severity: "warning",
      title: `Objectif ${kpi.label.toLowerCase()} manqué`,
      description: `Résultat ${formatKpiValue(kpi)} pour un objectif de ${formatKpiValue(kpi, kpi.target)}. Le rapport doit proposer une action corrective.`,
    });
  }

  return anomalies;
}

export function detectAnomalies(report: ClientReport): Anomaly[] {
  return report.kpis.flatMap(anomalyForKpi);
}
