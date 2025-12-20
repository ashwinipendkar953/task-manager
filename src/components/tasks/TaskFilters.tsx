// src/components/tasks/TaskFilters.tsx
import { Filter, X } from "lucide-react";
import type { FilterState } from "../../pages/Dashboard";
import Button from "../ui/Button";
import { useUsers } from "../../hooks/useUsers";

type Props = {
  filters: FilterState;
  setFilters: React.Dispatch<React.SetStateAction<FilterState>>;
};

export default function TaskFilters({ filters, setFilters }: Props) {
  const { users, isUsersLoading } = useUsers();

  // Check if any filter is active
  const hasActiveFilters =
    filters.status !== "all" ||
    filters.priority !== "all" ||
    filters.view !== "all" ||
    filters.sortBy !== "dueDate" ||
    filters.assignedTo !== "all";

  // Reset all filters to default
  const handleClearFilters = () => {
    setFilters({
      status: "all",
      priority: "all",
      view: "all",
      sortBy: "dueDate",
      assignedTo: "all",
    });
  };

  return (
    <div className="bg-white rounded-lg border border-slate-200 p-3 shadow-sm">
      {/* Header with Clear Button */}
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <Filter className="h-3.5 w-3.5 text-slate-500" />
          <h3 className="text-xs font-semibold text-slate-900">
            Filters & Sorting
          </h3>
        </div>

        {hasActiveFilters && (
          <Button
            size="xs"
            onClick={handleClearFilters}
            icon={<X className="h-3 w-3" />}
          >
            Clear All
          </Button>
        )}
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-2.5">
        {/* View Filter */}
        <div>
          <label className="block text-xs font-medium text-slate-600 mb-1">
            View
          </label>
          <select
            value={filters.view}
            onChange={(e) =>
              setFilters((prev) => ({
                ...prev,
                view: e.target.value as FilterState["view"],
              }))
            }
            className="w-full px-2.5 py-1.5 text-xs border border-slate-300 rounded-md bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
          >
            <option value="all">All Tasks</option>
            <option value="assigned">Assigned to Me</option>
            <option value="created">Created by Me</option>
            <option value="overdue">Overdue</option>
          </select>
        </div>

        {/* Status Filter */}
        <div>
          <label className="block text-xs font-medium text-slate-600 mb-1">
            Status
          </label>
          <select
            value={filters.status}
            onChange={(e) =>
              setFilters((prev) => ({
                ...prev,
                status: e.target.value as FilterState["status"],
              }))
            }
            className="w-full px-2.5 py-1.5 text-xs border border-slate-300 rounded-md bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
          >
            <option value="all">All Status</option>
            <option value="To Do">To Do</option>
            <option value="In Progress">In Progress</option>
            <option value="Review">Review</option>
            <option value="Completed">Completed</option>
          </select>
        </div>

        {/* Priority Filter */}
        <div>
          <label className="block text-xs font-medium text-slate-600 mb-1">
            Priority
          </label>
          <select
            value={filters.priority}
            onChange={(e) =>
              setFilters((prev) => ({
                ...prev,
                priority: e.target.value as FilterState["priority"],
              }))
            }
            className="w-full px-2.5 py-1.5 text-xs border border-slate-300 rounded-md bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
          >
            <option value="all">All Priority</option>
            <option value="Low">Low</option>
            <option value="Medium">Medium</option>
            <option value="High">High</option>
            <option value="Urgent">Urgent</option>
          </select>
        </div>

        {/* Sort By */}
        <div>
          <label className="block text-xs font-medium text-slate-600 mb-1">
            Sort By
          </label>
          <select
            value={filters.sortBy}
            onChange={(e) =>
              setFilters((prev) => ({
                ...prev,
                sortBy: e.target.value as FilterState["sortBy"],
              }))
            }
            className="w-full px-2.5 py-1.5 text-xs border border-slate-300 rounded-md bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
          >
            <option value="dueDate">Due Date</option>
            <option value="priority">Priority</option>
            <option value="status">Status</option>
            <option value="createdAt">Created Date</option>
          </select>
        </div>

        {/* Assigned To Filter */}
        <div>
          <label className="block text-xs font-medium text-slate-600 mb-1">
            Assigned To
          </label>
          <select
            value={filters.assignedTo}
            onChange={(e) =>
              setFilters((prev) => ({
                ...prev,
                assignedTo: e.target.value,
              }))
            }
            disabled={isUsersLoading}
            className="w-full px-2.5 py-1.5 text-xs border border-slate-300 rounded-md bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 disabled:bg-slate-50 disabled:cursor-not-allowed"
          >
            <option value="all">All Users</option>
            {users?.map((user) => (
              <option key={user._id} value={user._id}>
                {user.name || user.email}
              </option>
            ))}
          </select>
        </div>
      </div>
    </div>
  );
}
