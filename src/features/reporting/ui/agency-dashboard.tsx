"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { Badge } from "@/design-system/primitives/badge";
import { Button } from "@/design-system/primitives/button";
import { Card, CardContent, CardHeader } from "@/design-system/primitives/card";
import { Alert, EmptyState } from "@/design-system/primitives/feedback";
import { Input, Label, Select } from "@/design-system/primitives/form";
import { Table, Td, Th } from "@/design-system/primitives/table";
import { KpiCard } from "@/design-system/patterns/kpi-card";
import { PageHeader } from "@/design-system/patterns/page-header";
import { detectAnomalies } from "../domain/anomalies";
import type { ClientReport, ReportStatus } from "../domain/types";
import { ReportStatusBadge } from "./report-status-badge";

type StatusFilter = ReportStatus | "all";
type SortMode = "attention" | "name" | "anomalies";

export function AgencyDashboard({ reports }: { reports: ClientReport[] }) {
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState<StatusFilter>("all");
  const [sort, setSort] = useState<SortMode>("attention");

  const anomalyCount = reports.reduce((total, report) => total + detectAnomalies(report).length, 0);
  const toValidate = reports.filter((report) => report.status !== "validated").length;
  const attention = reports.filter((report) => report.status === "attention").length;

  const visibleReports = useMemo(() => {
    const normalizedQuery = query.trim().toLocaleLowerCase("fr-FR");
    const filtered = reports.filter((report) => {
      const matchesQuery =
        normalizedQuery.length === 0 ||
        `${report.clientName} ${report.sector} ${report.owner}`
          .toLocaleLowerCase("fr-FR")
          .includes(normalizedQuery);
      const matchesStatus = status === "all" || report.status === status;
      return matchesQuery && matchesStatus;
    });

    return [...filtered].sort((a, b) => {
      if (sort === "name") return a.clientName.localeCompare(b.clientName, "fr-FR");
      if (sort === "anomalies") return detectAnomalies(b).length - detectAnomalies(a).length;
      const rank: Record<ReportStatus, number> = { attention: 0, draft: 1, validated: 2 };
      return rank[a.status] - rank[b.status];
    });
  }, [query, reports, sort, status]);

  return (
    <div className="space-y-8">
      <PageHeader
        eyebrow="Reporting agence · Démo"
        title="Des rapports clients prêts à valider, pas des chiffres à recopier."
        description="Vue mensuelle marque blanche avec données fictives, anomalies détectées par règles et commentaire brouillon simulé à relire avant envoi."
        action={<Badge tone="warning">Données 100 % fictives</Badge>}
      />

      <Alert tone="info" title="Simulation assumée">
        Aucune source réelle et aucune IA externe ne sont connectées dans ce MVP. Le commentaire est généré par des
        règles à partir des KPI fictifs, puis l’agence le modifie et le valide.
      </Alert>

      <section aria-label="Indicateurs de l’agence" className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <KpiCard label="Clients suivis" value={String(reports.length)} delta={0} helper="Portefeuille fictif de démonstration." />
        <KpiCard label="Rapports à valider" value={String(toValidate)} delta={-0.25} helper="Brouillons et rapports en attention." inverseDelta />
        <KpiCard label="Rapports en attention" value={String(attention)} delta={0.5} helper="À relire avant tout envoi client." inverseDelta />
        <KpiCard label="Anomalies détectées" value={String(anomalyCount)} delta={0.12} helper="Baisses fortes, pics et objectifs manqués." inverseDelta />
      </section>

      <Card>
        <CardHeader>
          <div className="flex flex-col gap-5 xl:flex-row xl:items-end xl:justify-between">
            <div>
              <h2 className="text-2xl font-black tracking-[-0.02em]">Rapports de décembre 2026</h2>
              <p className="mt-1 text-[var(--color-muted)]">Filtre, trie, puis ouvre un rapport pour relire le brouillon.</p>
            </div>
            <div className="grid gap-3 sm:grid-cols-3">
              <div className="space-y-2">
                <Label htmlFor="client-search">Rechercher</Label>
                <Input
                  id="client-search"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="Client, secteur, responsable"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="status-filter">Statut</Label>
                <Select
                  id="status-filter"
                  value={status}
                  onChange={(event) => setStatus(event.target.value as StatusFilter)}
                >
                  <option value="all">Tous les statuts</option>
                  <option value="attention">Attention</option>
                  <option value="draft">Brouillon</option>
                  <option value="validated">Validé</option>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="sort-mode">Trier par</Label>
                <Select id="sort-mode" value={sort} onChange={(event) => setSort(event.target.value as SortMode)}>
                  <option value="attention">Priorité</option>
                  <option value="anomalies">Nombre d’anomalies</option>
                  <option value="name">Nom du client</option>
                </Select>
              </div>
            </div>
          </div>
        </CardHeader>
        <CardContent className="px-0 py-0 sm:px-0">
          {visibleReports.length === 0 ? (
            <div className="p-5 sm:p-6">
              <EmptyState
                title="Aucun rapport ne correspond"
                description="Essaie un autre mot-clé ou réinitialise les filtres pour revoir tout le portefeuille fictif."
                action={
                  <Button
                    variant="secondary"
                    onClick={() => {
                      setQuery("");
                      setStatus("all");
                    }}
                  >
                    Réinitialiser les filtres
                  </Button>
                }
              />
            </div>
          ) : (
            <Table aria-label="Rapports clients fictifs">
              <thead>
                <tr>
                  <Th>Client</Th>
                  <Th>Statut</Th>
                  <Th>Signal principal</Th>
                  <Th>Anomalies</Th>
                  <Th>Responsable</Th>
                  <Th>Mise à jour</Th>
                  <Th><span className="sr-only">Action</span></Th>
                </tr>
              </thead>
              <tbody>
                {visibleReports.map((report) => (
                  <tr key={report.id} className="transition hover:bg-[var(--color-accent-soft)]/40">
                    <Td>
                      <p className="font-extrabold tracking-tight text-[var(--color-ink)]">{report.clientName}</p>
                      <p className="mt-1 text-[var(--color-muted)]">{report.sector}</p>
                    </Td>
                    <Td><ReportStatusBadge status={report.status} /></Td>
                    <Td className="max-w-xs leading-6 text-[var(--color-muted)]">{report.summary}</Td>
                    <Td>
                      <span className="inline-flex min-w-9 items-center justify-center rounded-md bg-[var(--color-surface-muted)] px-2 py-1 text-base font-black tabular-nums text-[var(--color-ink)]">
                        {detectAnomalies(report).length}
                      </span>
                    </Td>
                    <Td>{report.owner}</Td>
                    <Td className="whitespace-nowrap text-[var(--color-muted)]">{report.updatedAtLabel}</Td>
                    <Td className="text-right">
                      <Link
                        href={`/reports/${report.id}`}
                        className="inline-flex min-h-10 items-center gap-1.5 rounded-[var(--radius-sm)] bg-[var(--color-accent)] px-4 font-bold text-white transition hover:bg-[var(--color-accent-strong)] focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-focus)]"
                      >
                        Ouvrir <span aria-hidden="true">→</span>
                      </Link>
                    </Td>
                  </tr>
                ))}
              </tbody>
            </Table>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
