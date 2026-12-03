import clsx from "clsx";
import type { CSSProperties } from "react";
import {
  STATUS_CARD_ORDER,
  STATUS_META,
  type TaskStatus,
} from "../types/task";
import "./StatusCards.css";

interface StatusCardsProps {
  counts: Record<TaskStatus, number>;
  activeStatus: TaskStatus | null;
  onToggle: (status: TaskStatus) => void;
}

export function StatusCards({
  counts,
  activeStatus,
  onToggle,
}: StatusCardsProps) {
  return (
    <div className="status-grid" aria-label="Filter tasks by status">
      {STATUS_CARD_ORDER.map((status) => {
        const meta = STATUS_META[status];
        const isActive = activeStatus === status;

        return (
          <button
            key={status}
            type="button"
            aria-pressed={isActive}
            className={clsx("status-card", isActive && "is-active")}
            style={{ "--card-color": meta.color } as CSSProperties}
            onClick={() => onToggle(status)}
            title={
              isActive
                ? `Clear ${status} filter`
                : `Show only ${status.toLowerCase()} tasks`
            }
          >
            <span className="status-card__count">{counts[status]}</span>
            <span className="status-card__label">{status}</span>
          </button>
        );
      })}
    </div>
  );
}
