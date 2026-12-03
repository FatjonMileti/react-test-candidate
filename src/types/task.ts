export const TASK_STATUSES = [
  "New",
  "In Progress",
  "On Hold",
  "Cancelled",
  "Completed",
] as const;

export type TaskStatus = (typeof TASK_STATUSES)[number];

export interface Task {
  id: number;
  title: string;
  category: string;
  assignedTo: string;
  status: TaskStatus;
  notes: string;
}

export type TaskInput = Omit<Task, "id">;

export type SortKey =
  | "id"
  | "title"
  | "category"
  | "assignedTo"
  | "status"
  | "notes";

export type SortDirection = "asc" | "desc";

export interface SortState {
  key: SortKey;
  direction: SortDirection;
}

export interface StatusMeta {
  label: TaskStatus;
  color: string;
  softColor: string;
  order: number;
}

export const STATUS_META: Record<TaskStatus, StatusMeta> = {
  New: {
    label: "New",
    color: "#f08a24",
    softColor: "#fbe3c9",
    order: 1,
  },
  "In Progress": {
    label: "In Progress",
    color: "#f5c542",
    softColor: "#fbeec2",
    order: 2,
  },
  "On Hold": {
    label: "On Hold",
    color: "#dfb84f",
    softColor: "#f5e7bd",
    order: 3,
  },
  Cancelled: {
    label: "Cancelled",
    color: "#e9564f",
    softColor: "#f8d2d0",
    order: 4,
  },
  Completed: {
    label: "Completed",
    color: "#6dbe45",
    softColor: "#d9efcd",
    order: 5,
  },
};

/** Order used by the summary cards in the dashboard. */
export const STATUS_CARD_ORDER: TaskStatus[] = [
  "New",
  "In Progress",
  "On Hold",
  "Cancelled",
  "Completed",
];

/** Order used by the status picker inside the task form. */
export const STATUS_PIPELINE_ORDER: TaskStatus[] = [
  "Cancelled",
  "New",
  "In Progress",
  "On Hold",
  "Completed",
];

export const OPTIONAL_COLUMNS = ["category", "assignedTo", "notes"] as const;

export type OptionalColumn = (typeof OPTIONAL_COLUMNS)[number];
