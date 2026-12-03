import DOMPurify from "dompurify";
import {
  STATUS_META,
  TASK_STATUSES,
  type SortState,
  type Task,
  type TaskStatus,
} from "../types/task";

const ALLOWED_TAGS = [
  "p",
  "br",
  "strong",
  "b",
  "em",
  "i",
  "u",
  "s",
  "ul",
  "ol",
  "li",
  "blockquote",
  "h1",
  "h2",
  "h3",
  "a",
  "span",
];

const ALLOWED_ATTR = ["href", "target", "rel", "class", "style"];

/**
 * Notes are authored as HTML by the rich text editor, so every value is
 * sanitised before it is stored or rendered.
 */
export function sanitizeHtml(html: string): string {
  return DOMPurify.sanitize(html, {
    ALLOWED_TAGS,
    ALLOWED_ATTR,
    ALLOW_DATA_ATTR: false,
  });
}

/** Plain text version of a note, used for search, sorting and previews. */
export function stripHtml(html: string): string {
  const document = new DOMParser().parseFromString(html, "text/html");
  return (document.body.textContent ?? "").replace(/\s+/g, " ").trim();
}

export interface TaskFilters {
  status: TaskStatus | null;
  query: string;
  category: string | null;
  assignedTo: string | null;
}

export function filterTasks(tasks: Task[], filters: TaskFilters): Task[] {
  const query = filters.query.trim().toLowerCase();

  return tasks.filter((task) => {
    if (filters.status && task.status !== filters.status) return false;
    if (filters.category && task.category !== filters.category) return false;
    if (filters.assignedTo && task.assignedTo !== filters.assignedTo) {
      return false;
    }
    if (!query) return true;

    const searchable = [
      String(task.id),
      task.title,
      task.category,
      task.assignedTo,
      task.status,
      stripHtml(task.notes),
    ]
      .join(" ")
      .toLowerCase();

    return searchable.includes(query);
  });
}

export function sortTasks(tasks: Task[], sort: SortState | null): Task[] {
  if (!sort) return tasks;

  const direction = sort.direction === "asc" ? 1 : -1;
  const sorted = [...tasks].sort((a, b) => {
    switch (sort.key) {
      case "id":
        return (a.id - b.id) * direction;
      case "status":
        return (
          (STATUS_META[a.status].order - STATUS_META[b.status].order) *
          direction
        );
      case "notes":
        return stripHtml(a.notes).localeCompare(stripHtml(b.notes)) * direction;
      default:
        return a[sort.key].localeCompare(b[sort.key]) * direction;
    }
  });

  return sorted;
}

export function countTasksByStatus(
  tasks: Task[],
): Record<TaskStatus, number> {
  const counts = Object.fromEntries(
    TASK_STATUSES.map((status) => [status, 0]),
  ) as Record<TaskStatus, number>;

  for (const task of tasks) {
    counts[task.status] += 1;
  }

  return counts;
}

export function nextTaskId(tasks: Task[]): number {
  return tasks.reduce((max, task) => Math.max(max, task.id), 0) + 1;
}
