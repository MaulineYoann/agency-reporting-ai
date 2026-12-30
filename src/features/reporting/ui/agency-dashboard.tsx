"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { Button } from "@/design-system/primitives/button";
import { Card, CardContent, CardHeader } from "@/design-system/primitives/card";
import { EmptyState } from "@/design-system/primitives/feedback";
import { Input, Label, Select } from "@/design-system/primitives/form";
import { Table, Td, Th } from "@/design-system/primitives/table";
import { KpiCard } from "@/design-system/patterns/kpi-card";
import { PageHeader } from "@/design-system/patterns/page-header";
import { detectAnomalies } from "../domain/anomalies";
import type { ClientReport, ReportStatus } from "../domain/types";
import { ReportStatusBadge } from "./report-status-badge";

type StatusFilter = ReportStatus | "all";
type SortMode = "attention" | "name" | "anomalies";

const rank: Record<ReportStatus, number> = { attention: 0, draft: 1, validated: 2 };

export function AgencyDashboard({ reports }: { reports: ClientReport[] }) {
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState<StatusFilter>("all");
  const [sort, setSort] = useState<SortMode>("attention");

  const anomalyCount = reports.reduce((total, report) => total + detectAnomalies(report).length, 0);
  const toValidate = reports.filter((report) => report.status !== "validated");
  const attention = reports.filter((report) => report.status === "attention");
  const priority = [...toValidate].sort((a, b) => rank[a.status] - rank[b.status])[0];

  const visibleReports = useMemo(() => {
    const normalizedQuery = query.trim().toLocaleLowerCase("fr-FR");
    const filtered = reports.filter((report) => {
      const matchesQuery =
        normalizedQuery.length === 0 ||
        `${report.clientName} ${report.sector} ${report.owner}`
          .toLocaleLowerCase("fr-FR")
          .includes(normalizedQuery);
      return matchesQuery && (status === "all" || report.status === status);
    });
    return [...filtered].sort((a, b) => {
      if (sort === "name") return a.clientName.localeCompare(b.clientName, "fr-FR");
      if (sort === "anomalies") return detectAnomalies(b).length - detectAnomalies(a).length;
      return rank[a.status] - rank[b.status];
    });
  }, [query, reports, sort, status]);

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Décembre 2026"
        title="Rapports clients"
        description={`${toValidate.length} rapports à valider avant envoi. Les anomalies sont signalées, le commentaire reste à relire.`}
        action={
          priority ? (
            <Link
              href={`/reports/${priority.id}`}
              className="inline-flex min-h-11 items-center rounded-full bg-[var(--color-accent)] px-5 text-sm font-semibold text-white transition hover:bg-[var(--color-accent-strong)] focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-focus)]"
            >
              Relire le rapport prioritaire
            </Link>
          ) : null
        }
      />

      <section
        aria-label="Indicateurs de l’agence"
        className="grid overflow-hidden rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-white shadow-[var(--shadow-sm)] sm:grid-cols-2 xl:grid-cols-4 xl:divide-x xl:divide-[var(--color-border)]"
      >
        <KpiCard label="Clients suivis" value={String(reports.length)} helper="Portefeuille de démonstration" />
        <KpiCard label="À valider" value={String(toValidate.length)} helper="Brouillons et rapports en attention" />
        <KpiCard label="En attention" value={String(attention.length)} helper="À relire avant tout envoi" />
        <KpiCard label="Anomalies" value={String(anomalyCount)} helper="Signaux à expliquer au client" />
      </section>

      {toValidate.length > 0 ? (
        <section aria-labelledby="priorites" className="overflow-hidden rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-white shadow-[var(--shadow-sm)]">
          <div className="flex items-baseline justify-between gap-4 px-5 pt-5 pb-3 sm:px-7">
            <h2 id="priorites" className="text-lg font-semibold tracking-[-0.01em]">À traiter en premier</h2>
            <p className="text-[13px] text-[var(--color-muted)]">{toValidate.length} rapports</p>
          </div>
          <ul className="divide-y divide-[var(--color-border)]">
            {[...toValidate]
              .sort((a, b) => rank[a.status] - rank[b.status])
              .map((report) => (
                <li key={report.id}>
                  <Link
                    href={`/reports/${report.id}`}
                    className="group flex items-center gap-4 px-5 py-4 transition hover:bg-[var(--color-canvas)] focus-visible:outline-3 focus-visible:-outline-offset-3 focus-visible:outline-[var(--color-focus)] sm:px-7"
                  >
                    <span className="min-w-0 flex-1">
                      <span className="flex flex-wrap items-center gap-x-3 gap-y-1">
                        <span className="font-semibold tracking-[-0.01em]">{report.clientName}</span>
                        <ReportStatusBadge status={report.status} />
                      </span>
                      <span className="mt-1 block truncate text-sm text-[var(--color-muted)]">{report.summary}</span>
                    </span>
                    <span className="hidden shrink-0 text-right sm:block">
                      <span className="block text-lg font-semibold tabular-nums">{detectAnomalies(report).length}</span>
                      <span className="block text-xs text-[var(--color-muted)]">anomalies</span>
                    </span>
                    <span aria-hidden="true" className="shrink-0 text-lg text-[var(--color-muted)] transition group-hover:translate-x-0.5 group-hover:text-[var(--color-accent-strong)]">›</span>
                  </Link>
                </li>
              ))}
          </ul>
        </section>
      ) : null}

      <Card>
        <CardHeader>
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <h2 className="text-lg font-semibold tracking-[-0.01em]">Tous les rapports</h2>
              <p className="mt-1 text-sm text-[var(--color-muted)]">Rechercher, filtrer, puis ouvrir un rapport.</p>
            </div>
            <div className="grid gap-3 sm:grid-cols-3 lg:w-[36rem]">
              <div className="space-y-1.5">
                <Label htmlFor="client-search">Rechercher</Label>
                <Input id="client-search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Client, secteur, responsable" />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="status-filter">Statut</Label>
                <Select id="status-filter" value={status} onChange={(event) => setStatus(event.target.value as StatusFilter)}>
                  <option value="all">Tous les statuts</option>
                  <option value="attention">Attention</option>
                  <option value="draft">Brouillon</option>
                  <option value="validated">Validé</option>
                </Select>
              </div>
              <div className="space-y-1.5">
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
            <div className="p-5 sm:p-7">
              <EmptyState
                title="Aucun rapport ne correspond"
                description="Essaie un autre mot-clé ou réinitialise les filtres."
                action={
                  <Button variant="secondary" onClick={() => { setQuery(""); setStatus("all"); }}>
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
                  <tr key={report.id} className="transition hover:bg-[var(--color-canvas)]">
                    <Td>
                      <p className="font-semibold tracking-[-0.01em]">{report.clientName}</p>
                      <p className="mt-0.5 text-[13px] text-[var(--color-muted)]">{report.sector}</p>
                    </Td>
                    <Td><ReportStatusBadge status={report.status} /></Td>
                    <Td className="max-w-xs leading-6 text-[var(--color-muted)]">{report.summary}</Td>
                    <Td><span className="text-base font-semibold tabular-nums">{detectAnomalies(report).length}</span></Td>
                    <Td>{report.owner}</Td>
                    <Td className="whitespace-nowrap text-[var(--color-muted)]">{report.updatedAtLabel}</Td>
                    <Td className="text-right">
                      <Link
                        href={`/reports/${report.id}`}
                        className="inline-flex min-h-9 items-center rounded-full bg-[var(--color-accent-soft)] px-4 text-sm font-semibold text-[var(--color-accent-strong)] transition hover:bg-[var(--color-accent)] hover:text-white focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-focus)]"
                      >
                        Ouvrir
                      </Link>
                    </Td>
                  </tr>
                ))}
              </tbody>
            </Table>
          )}
        </CardContent>
      </Card>

      <p className="text-[13px] leading-5 text-[var(--color-muted)]">
        Démo portfolio : données 100 % fictives, anomalies détectées par règles, commentaire brouillon simulé. Aucune source réelle ni IA externe connectée.
      </p>
    </div>
  );
}
