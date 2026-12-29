import { formatSignedPercent } from "@/lib/format";
import { detectAnomalies } from "./anomalies";
import { calculateVariation, formatKpiValue } from "./metrics";
import type { ClientReport, Kpi } from "./types";

function scoreKpi(kpi: Kpi): number {
  const variation = calculateVariation(kpi.value, kpi.previousValue);
  return kpi.inverseDelta ? -variation : variation;
}

export function generateCommentaryDraft(report: ClientReport): string {
  const ranked = [...report.kpis].sort((a, b) => scoreKpi(b) - scoreKpi(a));
  const strongest = ranked[0];
  const weakest = ranked[ranked.length - 1];
  const anomalies = detectAnomalies(report);

  if (!strongest || !weakest) {
    return "Brouillon simulé : aucune donnée suffisante pour produire un commentaire. L'agence doit compléter ce texte avant envoi.";
  }

  const strongestVariation = calculateVariation(strongest.value, strongest.previousValue);
  const weakestVariation = calculateVariation(weakest.value, weakest.previousValue);
  const anomalySentence =
    anomalies.length > 0
      ? `Point de vigilance : ${anomalies[0]?.title.toLowerCase()}. ${anomalies[0]?.description}`
      : "Aucune anomalie majeure n'a été détectée sur les indicateurs suivis.";

  return [
    `Brouillon simulé à valider par l’agence — ${report.periodLabel}.`,
    `Le signal le plus favorable concerne ${strongest.label.toLowerCase()} : ${formatKpiValue(strongest)}, soit ${formatSignedPercent(strongestVariation)} par rapport à ${report.previousPeriodLabel}.`,
    `Le point à surveiller concerne ${weakest.label.toLowerCase()} : ${formatKpiValue(weakest)}, soit ${formatSignedPercent(weakestVariation)}.`,
    anomalySentence,
    "Recommandation : confirmer l'explication métier, puis décider d'une action mesurable pour le mois prochain avant l'envoi au client.",
  ].join("\n\n");
}
