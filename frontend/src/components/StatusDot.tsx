import type { PlanStatus } from "@/lib/types";

export function StatusDot({ status }: { status: PlanStatus }) {
  return <span className={`dot dot-${status}`} aria-label={status} />;
}
