import { useCallback, useEffect, useState } from "react";
import { fetchTasks } from "../services/taskService";
import type { Task, TaskInput } from "../types/task";
import { nextTaskId, sanitizeHtml } from "../utils/tasks";

export interface UseTasksResult {
  tasks: Task[];
  isLoading: boolean;
  error: string | null;
  addTask: (input: TaskInput) => void;
  updateTask: (id: number, changes: Partial<TaskInput>) => void;
  deleteTask: (id: number) => void;
  moveTask: (draggedId: number, targetId: number) => void;
}

export function useTasks(): UseTasksResult {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    fetchTasks()
      .then((data) => {
        if (!cancelled) setTasks(data);
      })
      .catch(() => {
        if (!cancelled) setError("Tasks could not be loaded. Please refresh.");
      })
      .finally(() => {
        if (!cancelled) setIsLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, []);

  const addTask = useCallback((input: TaskInput) => {
    setTasks((current) => [
      ...current,
      {
        ...input,
        id: nextTaskId(current),
        notes: sanitizeHtml(input.notes),
      },
    ]);
  }, []);

  const updateTask = useCallback((id: number, changes: Partial<TaskInput>) => {
    setTasks((current) =>
      current.map((task) =>
        task.id === id
          ? {
              ...task,
              ...changes,
              notes:
                changes.notes === undefined
                  ? task.notes
                  : sanitizeHtml(changes.notes),
            }
          : task,
      ),
    );
  }, []);

  const deleteTask = useCallback((id: number) => {
    setTasks((current) => current.filter((task) => task.id !== id));
  }, []);

  const moveTask = useCallback((draggedId: number, targetId: number) => {
    setTasks((current) => {
      const from = current.findIndex((task) => task.id === draggedId);
      const to = current.findIndex((task) => task.id === targetId);

      if (from < 0 || to < 0 || from === to) return current;

      const next = [...current];
      const [moved] = next.splice(from, 1);
      next.splice(to, 0, moved);
      return next;
    });
  }, []);

  return {
    tasks,
    isLoading,
    error,
    addTask,
    updateTask,
    deleteTask,
    moveTask,
  };
}
