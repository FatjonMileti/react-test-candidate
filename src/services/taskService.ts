import tasksData from "../data/tasks.json";
import type { Task } from "../types/task";

/**
 * The assignment allows a static data source. Keeping the read behind a
 * promise makes it trivial to swap this for a real API later.
 */
export async function fetchTasks(): Promise<Task[]> {
  await new Promise((resolve) => setTimeout(resolve, 220));
  return tasksData as unknown as Task[];
}
