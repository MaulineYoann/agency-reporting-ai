import { Badge } from "@/design-system/primitives/badge";
import type { ReportStatus } from "../domain/types";

const labels: Record<ReportStatus, string> = {
  draft: "Brouillon",
  validated: "Validé",
  attention: "Attention",
};

const tones = {
  draft: "accent",
  validated: "success",
  attention: "warning",
} as const;

export function ReportStatusBadge({ status }: { status: ReportStatus }) {
  return <Badge tone={tones[status]}>{labels[status]}</Badge>;
}
