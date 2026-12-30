"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { Badge } from "@/design-system/primitives/badge";
import { Button } from "@/design-system/primitives/button";
import { Card, CardContent, CardHeader } from "@/design-system/primitives/card";
import { Alert } from "@/design-system/primitives/feedback";
import { Label, Textarea } from "@/design-system/primitives/form";
import { KpiCard } from "@/design-system/patterns/kpi-card";
import { PageHeader } from "@/design-system/patterns/page-header";
import { detectAnomalies } from "../domain/anomalies";
import { generateCommentaryDraft } from "../domain/commentary";
import { calculateVariation, formatKpiValue, targetProgress } from "../domain/metrics";
import type { ClientReport, ReportStatus } from "../domain/types";
import { ReportStatusBadge } from "./report-status-badge";
import { TrendChart } from "./trend-chart";

export function ReportDetail({ report }: { report: ClientReport }) {
  const initialDraft = useMemo(() => generateCommentaryDraft(report), [report]);
  const anomalies = useMemo(() => detectAnomalies(report), [report]);
  const [commentary, setCommentary] = useState(initialDraft);
  const [status, setStatus] = useState<ReportStatus>(report.status);
  const [validatedAt, setValidatedAt] = useState<string | null>(null);

  const isValidated = status === "validated";
  const canValidate = commentary.trim().length >= 40 && !isValidated;

  function regenerateDraft() {
    setCommentary(generateCommentaryDraft(report));
    setStatus(report.status === "validated" ? "draft" : report.status);
    setValidatedAt(null);
  }

  function validateReport() {
    setStatus("validated");
    setValidatedAt("à l’instant, dans cette démo locale");
  }

  return (
    <div className="space-y-6">
      <div>
        <Link
          href="/"
          className="inline-flex min-h-10 items-center rounded-full px-3 text-sm font-semibold text-[var(--color-accent-strong)] transition hover:bg-[var(--color-accent-soft)] focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-focus)]"
        >
          ← Retour au dashboard
        </Link>
      </div>

      <PageHeader
        eyebrow={`${report.sector} · ${report.periodLabel}`}
        title={report.clientName}
        description={`${report.summary} Comparaison avec ${report.previousPeriodLabel}. Toutes les données de cette page sont fictives.`}
        action={
          <div className="flex flex-wrap items-center gap-3">
            <ReportStatusBadge status={status} />
            <Badge tone="warning">Démo fictive</Badge>
          </div>
        }
      />

      {validatedAt ? (
        <Alert tone="success" title="Rapport validé">
          Validation enregistrée {validatedAt}. Aucun email n’a été envoyé et aucune donnée n’a quitté le navigateur.
        </Alert>
      ) : null}

      <section aria-label="Indicateurs du rapport" className="grid overflow-hidden rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-white shadow-[var(--shadow-sm)] sm:grid-cols-2 xl:grid-cols-4 xl:divide-x xl:divide-[var(--color-border)]">
        {report.kpis.map((kpi) => (
          <KpiCard
            key={kpi.id}
            label={kpi.label}
            value={formatKpiValue(kpi)}
            delta={calculateVariation(kpi.value, kpi.previousValue)}
            helper={`${kpi.helper} Objectif : ${formatKpiValue(kpi, kpi.target)} (${Math.round(targetProgress(kpi) * 100)} %).`}
            inverseDelta={kpi.inverseDelta ?? false}
          />
        ))}
      </section>

      <div className="grid gap-6 xl:grid-cols-[minmax(0,1.55fr)_minmax(22rem,0.9fr)]">
        <Card>
          <CardHeader>
            <h2 className="text-lg font-semibold tracking-[-0.01em]">Tendance sur six mois</h2>
            <p className="mt-1 leading-7 text-[var(--color-muted)]">
              Sessions et conversions fictives. Le graphique est doublé d’un tableau de valeurs pour rester lisible
              sans la couleur.
            </p>
          </CardHeader>
          <CardContent>
            <TrendChart series={report.series} />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2 className="text-lg font-semibold tracking-[-0.01em]">Anomalies à expliquer</h2>
                <p className="mt-1 leading-7 text-[var(--color-muted)]">Détection par règles, sans IA externe.</p>
              </div>
              <Badge tone={anomalies.length > 0 ? "warning" : "success"}>{anomalies.length}</Badge>
            </div>
          </CardHeader>
          <CardContent>
            {anomalies.length === 0 ? (
              <Alert tone="success" title="Aucune anomalie majeure">
                Les indicateurs restent dans les seuils définis pour cette démo.
              </Alert>
            ) : (
              <ul className="space-y-3">
                {anomalies.map((anomaly) => (
                  <li
                    key={anomaly.id}
                    className={`rounded-[var(--radius-md)] border border-l-4 border-[var(--color-border)] bg-[var(--color-surface)] p-4 ${
                      anomaly.severity === "danger"
                        ? "border-l-[var(--color-danger)]"
                        : anomaly.severity === "warning"
                          ? "border-l-[var(--color-warning)]"
                          : "border-l-[var(--color-accent)]"
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <p className="font-semibold tracking-[-0.01em]">{anomaly.title}</p>
                      <Badge tone={anomaly.severity === "danger" ? "danger" : anomaly.severity === "warning" ? "warning" : "accent"}>
                        {anomaly.severity === "danger" ? "Prioritaire" : anomaly.severity === "warning" ? "À expliquer" : "À vérifier"}
                      </Badge>
                    </div>
                    <p className="mt-2 text-sm leading-6 text-[var(--color-muted)]">{anomaly.description}</p>
                  </li>
                ))}
              </ul>
            )}
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
            <div className="max-w-3xl">
              <h2 className="text-lg font-semibold tracking-[-0.01em]">Commentaire brouillon simulé</h2>
              <p className="mt-1 leading-7 text-[var(--color-muted)]">
                Texte produit par des règles à partir des KPI fictifs. Ce n’est pas une vraie IA connectée :
                l’agence doit corriger, compléter et valider avant tout envoi.
              </p>
            </div>
            <Badge tone="accent">Validation humaine requise</Badge>
          </div>
        </CardHeader>
        <CardContent className="space-y-5">
          <div className="space-y-2">
            <Label htmlFor="commentary">Texte du rapport</Label>
            <Textarea
              id="commentary"
              value={commentary}
              onChange={(event) => {
                setCommentary(event.target.value);
                if (isValidated) {
                  setStatus("draft");
                  setValidatedAt(null);
                }
              }}
              rows={10}
              aria-describedby="commentary-help"
            />
            <p id="commentary-help" className="text-sm text-[var(--color-muted)]">
              {commentary.trim().length} caractères. Minimum 40 pour valider dans cette démo.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Button variant="secondary" onClick={regenerateDraft}>
              Régénérer le brouillon simulé
            </Button>
            <Button onClick={validateReport} disabled={!canValidate}>
              {isValidated ? "Rapport déjà validé" : "Valider le rapport"}
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
