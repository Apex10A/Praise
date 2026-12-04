import { PROJECT_STATUS_LABELS } from "@/lib/projects";
import type { ProjectStatus } from "@/lib/types";

export default function StatusBadge({ status }: { status?: ProjectStatus }) {
  const label = status && PROJECT_STATUS_LABELS[status];

  if (!label) {
    return null;
  }

  return (
    <span className="bg-card px-2.5 py-0.5 text-base font-bold text-ink">
      {label}
    </span>
  );
}
