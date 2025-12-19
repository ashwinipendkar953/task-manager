// src/pages/Dashboard.tsx
import { useState, useMemo } from "react";
import Layout from "../components/layout/Layout";
import { useQuery } from "@tanstack/react-query";
import { getTasks } from "../api/task.api";
import Loader from "../components/ui/Loader";
import TaskForm from "../components/tasks/TaskForm";
import TaskFilters from "../components/tasks/TaskFilters";
import TaskStats from "../components/tasks/TaskStats";
import TaskTable from "../components/tasks/TaskTable";
import { useAuth } from "../context/AuthContext";

export type TaskStatus = "todo" | "in-progress" | "completed";
export type TaskPriority = "low" | "medium" | "high";

export type Task = {
  _id: string;
  title: string;
  description?: string;
  status: TaskStatus;
  priority: TaskPriority;
  dueDate: string;
  assignedTo?: string;
  createdBy: string;
  createdAt: string;
  updatedAt: string;
};

export type FilterState = {
  status: TaskStatus | "all";
  priority: TaskPriority | "all";
  view: "all" | "assigned" | "created" | "overdue";
  sortBy: "dueDate" | "priority" | "status" | "createdAt";
  sortOrder: "asc" | "desc";
};

export default function Dashboard() {
  const { user } = useAuth();
  const { data, isLoading, refetch } = useQuery({
    queryKey: ["tasks"],
    queryFn: getTasks,
  });

  const [filters, setFilters] = useState<FilterState>({
    status: "all",
    priority: "all",
    view: "all",
    sortBy: "dueDate",
    sortOrder: "asc",
  });

  // Filter and sort tasks
  const filteredTasks = useMemo(() => {
    if (!data?.data?.data) return [];

    let tasks: Task[] = data.data.data;

    // Apply view filter
    if (filters.view === "assigned") {
      tasks = tasks.filter((t) => t.assignedTo === user?.id);
    } else if (filters.view === "created") {
      tasks = tasks.filter((t) => t.createdBy === user?.id);
    } else if (filters.view === "overdue") {
      const now = new Date();
      tasks = tasks.filter(
        (t) => new Date(t.dueDate) < now && t.status !== "completed"
      );
    }

    // Apply status filter
    if (filters.status !== "all") {
      tasks = tasks.filter((t) => t.status === filters.status);
    }

    // Apply priority filter
    if (filters.priority !== "all") {
      tasks = tasks.filter((t) => t.priority === filters.priority);
    }

    // Apply sorting
    tasks.sort((a, b) => {
      let comparison = 0;

      switch (filters.sortBy) {
        case "dueDate":
          comparison =
            new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime();
          break;
        case "priority": {
          const priorityOrder = { high: 3, medium: 2, low: 1 };
          comparison = priorityOrder[a.priority] - priorityOrder[b.priority];
          break;
        }
        case "status": {
          const statusOrder = { todo: 1, "in-progress": 2, completed: 3 };
          comparison = statusOrder[a.status] - statusOrder[b.status];
          break;
        }
        case "createdAt":
          comparison =
            new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();
          break;
      }

      return filters.sortOrder === "asc" ? comparison : -comparison;
    });

    return tasks;
  }, [data, filters, user]);

  if (isLoading) return <Loader />;

  return (
    <Layout>
      <div className="space-y-6">
        {/* Page Header */}
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold text-slate-900">My Tasks</h2>
            <p className="text-sm text-slate-500 mt-1">
              Manage and track all your tasks
            </p>
          </div>
          <TaskForm onSuccess={refetch} />
        </div>

        {/* Stats Cards */}
        <TaskStats tasks={data?.data?.data || []} userId={user?.id} />

        {/* Filters */}
        <TaskFilters filters={filters} setFilters={setFilters} />

        {/* Task Table */}
        <TaskTable tasks={filteredTasks} onUpdate={refetch} />
      </div>
    </Layout>
  );
}
