import { getDashboardData } from "@/features/reporting/application/reporting-service";
import { AgencyDashboard } from "@/features/reporting/ui/agency-dashboard";

export default function HomePage() {
  const { reports } = getDashboardData();
  return <AgencyDashboard reports={reports} />;
}
