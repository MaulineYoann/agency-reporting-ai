import { notFound } from "next/navigation";
import { getReportById } from "@/features/reporting/application/reporting-service";
import { ReportDetail } from "@/features/reporting/ui/report-detail";

export default async function ReportPage({
  params,
}: {
  params: Promise<{ clientId: string }>;
}) {
  const { clientId } = await params;
  const report = getReportById(clientId);

  if (!report) {
    notFound();
  }

  return <ReportDetail report={report} />;
}
