// src/components/tasks/TaskFilters.tsx
import { Filter, X } from "lucide-react";
import type { FilterState } from "../../pages/Dashboard";
import { useUsers } from "../../hooks/useUsers";

type Props = {
  filters: FilterState;
  setFilters: React.Dispatch<React.SetStateAction<FilterState>>;
  totalCount: number;
  filteredCount: number;
};

export default function TaskFilters({
  filters,
  setFilters,
  totalCount,
  filteredCount,
}: Props) {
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
    <div className="bg-white rounded-lg border border-slate-200 shadow-sm">
      {/* Mobile Layout */}
      <div className="block lg:hidden px-3 py-3">
        <div className="flex items-center justify-between mb-3">
          {/* Filter Icon & Count Badge */}
          <div className="flex items-center gap-2">
            <Filter className="h-4 w-4 text-slate-500" />
            <div className="flex items-center gap-1.5 px-2.5 py-1 bg-indigo-50 border border-indigo-200 rounded-md">
              <span className="text-sm font-semibold text-indigo-900">
                {filteredCount}
              </span>
              <span className="text-xs text-indigo-600">of {totalCount}</span>
            </div>
          </div>

          {/* Clear All Button (Mobile) */}
          {hasActiveFilters && (
            <button
              onClick={handleClearFilters}
              className="flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium text-slate-700 bg-slate-50 hover:bg-slate-100 border border-slate-300 rounded-md transition"
            >
              <X className="h-3.5 w-3.5" />
              Clear
            </button>
          )}
        </div>

        {/* Mobile Filters Grid */}
        <div className="grid grid-cols-2 gap-2.5">
          {/* View Filter */}
          <div className="flex flex-col gap-1">
            <label className="text-xs font-medium text-slate-600">View</label>
            <select
              value={filters.view}
              onChange={(e) =>
                setFilters((prev) => ({
                  ...prev,
                  view: e.target.value as FilterState["view"],
                }))
              }
              className="w-full px-2 py-1.5 text-xs font-medium border border-slate-300 rounded-md bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
            >
              <option value="all">All Tasks</option>
              <option value="assigned">Assigned to Me</option>
              <option value="created">Created by Me</option>
              <option value="overdue">Overdue</option>
            </select>
          </div>

          {/* Status Filter */}
          <div className="flex flex-col gap-1">
            <label className="text-xs font-medium text-slate-600">Status</label>
            <select
              value={filters.status}
              onChange={(e) =>
                setFilters((prev) => ({
                  ...prev,
                  status: e.target.value as FilterState["status"],
                }))
              }
              className="w-full px-2 py-1.5 text-xs font-medium border border-slate-300 rounded-md bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
            >
              <option value="all">All</option>
              <option value="To Do">To Do</option>
              <option value="In Progress">In Progress</option>
              <option value="Review">Review</option>
              <option value="Completed">Completed</option>
            </select>
          </div>

          {/* Priority Filter */}
          <div className="flex flex-col gap-1">
            <label className="text-xs font-medium text-slate-600">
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
              className="w-full px-2 py-1.5 text-xs font-medium border border-slate-300 rounded-md bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
            >
              <option value="all">All</option>
              <option value="Low">Low</option>
              <option value="Medium">Medium</option>
              <option value="High">High</option>
              <option value="Urgent">Urgent</option>
            </select>
          </div>

          {/* Assigned To Filter */}
          <div className="flex flex-col gap-1">
            <label className="text-xs font-medium text-slate-600">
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
              className="w-full px-2 py-1.5 text-xs font-medium border border-slate-300 rounded-md bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 disabled:bg-slate-50 disabled:cursor-not-allowed"
            >
              <option value="all">All Users</option>
              {users?.map((user) => (
                <option key={user._id} value={user._id}>
                  {user.name || user.email}
                </option>
              ))}
            </select>
          </div>

          {/* Sort By (Full Width) */}
          <div className="flex flex-col gap-1 col-span-2">
            <label className="text-xs font-medium text-slate-600">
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
              className="w-full px-2 py-1.5 text-xs font-medium border border-slate-300 rounded-md bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
            >
              <option value="dueDate">Due Date</option>
              <option value="priority">Priority</option>
              <option value="status">Status</option>
              <option value="createdAt">Created Date</option>
            </select>
          </div>
        </div>
      </div>

      {/* Desktop Layout */}
      <div className="hidden lg:block px-4 pt-2">
        <div className="flex flex-wrap items-center gap-4">
          {/* Filter Icon & Count Badge */}
          <div className="flex items-center gap-2">
            <Filter className="h-4 w-4 text-slate-500" />
            <div className="flex items-center gap-1.5 px-2.5 py-1 bg-indigo-50 border border-indigo-200 rounded-md">
              <span className="text-sm font-semibold text-indigo-900">
                {filteredCount}
              </span>
              <span className="text-xs text-indigo-600">of {totalCount}</span>
            </div>
          </div>

          {/* Divider */}
          <div className="h-8 w-px bg-slate-200" />

          {/* All Filters in a Row */}
          <div className="flex flex-wrap items-center gap-3 flex-1">
            {/* View Filter */}
            <div className="flex flex-col gap-1">
              <label className="text-xs font-medium text-slate-600">View</label>
              <select
                value={filters.view}
                onChange={(e) =>
                  setFilters((prev) => ({
                    ...prev,
                    view: e.target.value as FilterState["view"],
                  }))
                }
                className="min-w-[140px] px-2.5 py-1.5 text-xs font-medium border border-slate-300 rounded-md bg-white hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition cursor-pointer"
              >
                <option value="all">All Tasks</option>
                <option value="assigned">Assigned to Me</option>
                <option value="created">Created by Me</option>
                <option value="overdue">Overdue</option>
              </select>
            </div>

            {/* Status Filter */}
            <div className="flex flex-col gap-1">
              <label className="text-xs font-medium text-slate-600">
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
                className="min-w-[110px] px-2.5 py-1.5 text-xs font-medium border border-slate-300 rounded-md bg-white hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition cursor-pointer"
              >
                <option value="all">All</option>
                <option value="To Do">To Do</option>
                <option value="In Progress">In Progress</option>
                <option value="Review">Review</option>
                <option value="Completed">Completed</option>
              </select>
            </div>

            {/* Priority Filter */}
            <div className="flex flex-col gap-1">
              <label className="text-xs font-medium text-slate-600">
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
                className="min-w-[100px] px-2.5 py-1.5 text-xs font-medium border border-slate-300 rounded-md bg-white hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition cursor-pointer"
              >
                <option value="all">All</option>
                <option value="Low">Low</option>
                <option value="Medium">Medium</option>
                <option value="High">High</option>
                <option value="Urgent">Urgent</option>
              </select>
            </div>

            {/* Assigned To Filter */}
            <div className="flex flex-col gap-1">
              <label className="text-xs font-medium text-slate-600">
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
                className="min-w-[140px] px-2.5 py-1.5 text-xs font-medium border border-slate-300 rounded-md bg-white hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition cursor-pointer disabled:bg-slate-50 disabled:cursor-not-allowed"
              >
                <option value="all">All Users</option>
                {users?.map((user) => (
                  <option key={user._id} value={user._id}>
                    {user.name || user.email}
                  </option>
                ))}
              </select>
            </div>

            {/* Sort By */}
            <div className="flex flex-col gap-1">
              <label className="text-xs font-medium text-slate-600">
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
                className="min-w-[120px] px-2.5 py-1.5 text-xs font-medium border border-slate-300 rounded-md bg-white hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition cursor-pointer"
              >
                <option value="dueDate">Due Date</option>
                <option value="priority">Priority</option>
                <option value="status">Status</option>
                <option value="createdAt">Created Date</option>
              </select>
            </div>
          </div>

          {/* Clear All Button (Desktop) */}
          {hasActiveFilters && (
            <div className="flex items-center">
              <button
                onClick={handleClearFilters}
                className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-700 bg-slate-50 hover:bg-slate-100 border border-slate-300 rounded-md transition whitespace-nowrap"
              >
                <X className="h-3.5 w-3.5" />
                Clear All
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
