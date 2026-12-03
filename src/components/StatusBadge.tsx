import type { CSSProperties } from "react";
import { STATUS_META, type TaskStatus } from "../types/task";
import "./StatusBadge.css";

interface StatusBadgeProps {
  status: TaskStatus;
}

export function StatusBadge({ status }: StatusBadgeProps) {
  const meta = STATUS_META[status];

  return (
    <span
      className="status-badge"
      style={{ "--status-color": meta.color } as CSSProperties}
    >
      {status}
    </span>
  );
}
