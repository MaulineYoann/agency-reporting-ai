import { describe, expect, it } from "vitest";
import { formatCurrency, formatNumber, formatSignedPercent } from "@/lib/format";
import { detectAnomalies } from "./anomalies";
import { generateCommentaryDraft } from "./commentary";
import { calculateVariation, formatKpiValue, targetProgress } from "./metrics";
import type { ClientReport } from "./types";

const report: ClientReport = {
  id: "client-test",
  clientName: "Client Test (fictif)",
  sector: "Test",
  owner: "Test",
  periodLabel: "décembre 2026",
  previousPeriodLabel: "novembre 2026",
  status: "attention",
  updatedAtLabel: "test",
  summary: "Résumé de test",
  kpis: [
    {
      id: "sessions",
      label: "Sessions",
      value: 15000,
      previousValue: 10000,
      target: 14000,
      unit: "number",
      helper: "Trafic",
    },
    {
      id: "conversions",
      label: "Conversions",
      value: 700,
      previousValue: 1000,
      target: 1100,
      unit: "number",
      helper: "Conversions",
    },
    {
      id: "cost",
      label: "Coût d'acquisition",
      value: 50,
      previousValue: 40,
      target: 42,
      unit: "currency",
      inverseDelta: true,
      helper: "Coût",
    },
  ],
  series: [
    { label: "Nov.", sessions: 10000, conversions: 1000 },
    { label: "Déc.", sessions: 15000, conversions: 700 },
  ],
};

describe("métriques", () => {
  it("calcule une variation positive et négative", () => {
    expect(calculateVariation(150, 100)).toBeCloseTo(0.5);
    expect(calculateVariation(70, 100)).toBeCloseTo(-0.3);
    expect(calculateVariation(10, 0)).toBe(1);
    expect(calculateVariation(0, 0)).toBe(0);
  });

  it("calcule la progression vers l'objectif", () => {
    expect(targetProgress(report.kpis[0]!)).toBeCloseTo(15000 / 14000);
  });

  it("formate les valeurs en français", () => {
    expect(formatNumber(48200)).toContain("48");
    expect(formatCurrency(86400)).toContain("€");
    expect(formatSignedPercent(0.123)).toContain("+");
    expect(formatSignedPercent(-0.123)).toContain("−");
    expect(formatKpiValue(report.kpis[2]!)).toContain("€");
  });
});

describe("anomalies", () => {
  it("détecte pic, baisse forte et objectifs manqués", () => {
    const anomalies = detectAnomalies(report);
    expect(anomalies.some((anomaly) => anomaly.kind === "spike" && anomaly.kpiId === "sessions")).toBe(true);
    expect(
      anomalies.some((anomaly) => anomaly.kind === "strong-drop" && anomaly.kpiId === "conversions"),
    ).toBe(true);
    expect(
      anomalies.some((anomaly) => anomaly.kind === "missed-target" && anomaly.kpiId === "conversions"),
    ).toBe(true);
    expect(anomalies.some((anomaly) => anomaly.kpiId === "cost")).toBe(true);
  });
});

describe("commentaire brouillon simulé", () => {
  it("reste honnête et cite les signaux calculés", () => {
    const draft = generateCommentaryDraft(report);
    expect(draft).toContain("Brouillon simulé à valider par l’agence");
    expect(draft).toContain("sessions");
    expect(draft).toContain("conversions");
    expect(draft).toContain("Recommandation");
    expect(draft).not.toContain("vraie IA connectée");
  });
});
