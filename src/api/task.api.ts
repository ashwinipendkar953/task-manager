// src/api/task.api.ts
import { api } from "../lib/axios";

export type TaskPayload = {
  title: string;
  description?: string;
  priority: "Low" | "Medium" | "High" | "Urgent";
  status: "To Do" | "In Progress" | "Review" | "Completed";
  dueDate: string;
  assignedToId?: string;
};

export const getTasks = () => api.get("/tasks");

export const createTask = (data: TaskPayload) => api.post("/tasks", data);

// src/api/task.api.ts
export const updateTask = ({
  id,
  data,
}: {
  id: string;
  data: Partial<TaskPayload>;
}) => {
  return api.put(`/tasks/${id}`, data);
};

export const deleteTask = (id: string) => api.delete(`/tasks/${id}`);
