// src/pages/Dashboard.tsx
import { useState, useMemo } from "react";
import Layout from "../components/layout/Layout";
import Loader from "../components/ui/Loader";
import TaskForm from "../components/tasks/TaskForm";
import TaskFilters from "../components/tasks/TaskFilters";
import TaskStats from "../components/tasks/TaskStats";
import TaskTable from "../components/tasks/TaskTable";
import { useAuth } from "../context/AuthContext";
import { useTasks } from "../hooks/useTasks";
import TaskTableSkeleton from "../components/tasks/TaskTableSkeleton";

export type TaskStatus = "To Do" | "In Progress" | "Review" | "Completed";
export type TaskPriority = "Low" | "Medium" | "High" | "Urgent";

export type Task = {
  _id: string;
  title: string;
  description?: string;
  status: TaskStatus;
  priority: TaskPriority;
  dueDate: string;
  assignedTo?: string | { _id: string; name?: string; email?: string };
  assignedToId?: string;
  creatorId: string;
  createdAt: string;
  updatedAt: string;
};

export type FilterState = {
  status: TaskStatus | "all";
  priority: TaskPriority | "all";
  view: "all" | "assigned" | "created" | "overdue";
  sortBy: "dueDate" | "priority" | "status" | "createdAt";
  assignedTo: string;
};

export default function Dashboard() {
  const { user } = useAuth();
  const { tasks, isLoading } = useTasks();

  const [filters, setFilters] = useState<FilterState>({
    status: "all",
    priority: "all",
    view: "all",
    sortBy: "dueDate",
    assignedTo: "all",
  });

  // Helper function to extract assignedTo ID
  const getAssignedToId = (task: Task): string | null => {
    if ((task as any).assignedToId) {
      const id = (task as any).assignedToId;
      if (typeof id === "object" && id !== null && id._id) {
        return id._id;
      }
      if (typeof id === "string") {
        return id;
      }
    }

    if (task.assignedTo) {
      if (typeof task.assignedTo === "object" && task.assignedTo._id) {
        return task.assignedTo._id;
      }
      if (typeof task.assignedTo === "string") {
        return task.assignedTo;
      }
    }

    return null;
  };

  // Filter and sort tasks
  const filteredTasks = useMemo(() => {
    if (!tasks || tasks.length === 0) return [];

    let filteredList: Task[] = [...tasks];

    // Apply view filter
    if (filters.view === "assigned") {
      filteredList = filteredList.filter(
        (t) => getAssignedToId(t) === user?.id
      );
    } else if (filters.view === "created") {
      filteredList = filteredList.filter((t) => t.creatorId === user?.id);
    } else if (filters.view === "overdue") {
      const now = new Date();
      filteredList = filteredList.filter(
        (t) => new Date(t.dueDate) < now && t.status !== "Completed"
      );
    }

    // Apply status filter
    if (filters.status !== "all") {
      filteredList = filteredList.filter((t) => t.status === filters.status);
    }

    // Apply priority filter
    if (filters.priority !== "all") {
      filteredList = filteredList.filter(
        (t) => t.priority === filters.priority
      );
    }

    // Apply assignedTo filter
    if (filters.assignedTo !== "all") {
      filteredList = filteredList.filter((t) => {
        const assignedId = getAssignedToId(t);
        return assignedId === filters.assignedTo;
      });
    }

    // Apply sorting
    filteredList.sort((a, b) => {
      let comparison = 0;

      switch (filters.sortBy) {
        case "dueDate":
          comparison =
            new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime();
          break;
        case "priority": {
          const priorityOrder = { Urgent: 4, High: 3, Medium: 2, Low: 1 };
          comparison = priorityOrder[a.priority] - priorityOrder[b.priority];
          break;
        }
        case "status": {
          const statusOrder = {
            "To Do": 1,
            "In Progress": 2,
            Review: 3,
            Completed: 4,
          };
          comparison = statusOrder[a.status] - statusOrder[b.status];
          break;
        }
        case "createdAt":
          comparison =
            new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();
          break;
      }

      return comparison;
    });

    return filteredList;
  }, [tasks, filters, user]);

  return (
    <Layout>
      <div className="space-y-4">
        {/* Page Header */}
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-semibold text-slate-900">My Tasks</h2>
          <TaskForm />
        </div>

        {/* Stats Cards */}
        <TaskStats tasks={tasks} userId={user?.id} />

        {/* Filters */}
        <TaskFilters
          filters={filters}
          setFilters={setFilters}
          totalCount={tasks?.length || 0}
          filteredCount={filteredTasks.length}
        />

        {/* Task Table */}
        {isLoading ? (
          <TaskTableSkeleton />
        ) : (
          <TaskTable tasks={filteredTasks} />
        )}
      </div>
    </Layout>
  );
}
