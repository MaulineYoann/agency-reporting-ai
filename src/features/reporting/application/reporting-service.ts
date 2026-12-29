import { detectAnomalies } from "../domain/anomalies";
import { generateCommentaryDraft } from "../domain/commentary";
import type { ClientReport } from "../domain/types";
import { demoReports } from "../infrastructure/demo-data";

export interface DashboardData {
  reports: ClientReport[];
  totalClients: number;
  reportsToValidate: number;
  reportsWithAttention: number;
  anomalyCount: number;
}

export function getDashboardData(): DashboardData {
  return {
    reports: demoReports,
    totalClients: demoReports.length,
    reportsToValidate: demoReports.filter((report) => report.status !== "validated").length,
    reportsWithAttention: demoReports.filter((report) => report.status === "attention").length,
    anomalyCount: demoReports.reduce((total, report) => total + detectAnomalies(report).length, 0),
  };
}

export function getReportById(id: string): ClientReport | undefined {
  return demoReports.find((report) => report.id === id);
}

export function getInitialCommentary(report: ClientReport): string {
  return generateCommentaryDraft(report);
}
