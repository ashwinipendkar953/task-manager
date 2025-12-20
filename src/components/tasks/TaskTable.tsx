// src/components/tasks/TaskTable.tsx
import { useState } from "react";
import {
  Calendar,
  AlertCircle,
  MoreVertical,
  Edit,
  Trash2,
} from "lucide-react";
import ConfirmDialog from "../ui/ConfirmDialog";
import TaskForm from "./TaskForm";
import type { Task } from "../../pages/Dashboard";
import Button from "../ui/Button";
import { useTasks } from "../../hooks/useTasks";

type Props = {
  tasks: Task[];
};

export default function TaskTable({ tasks }: Props) {
  const [openMenuId, setOpenMenuId] = useState<string | null>(null);
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const [deletingTaskId, setDeletingTaskId] = useState<string | null>(null);
  const [showConfirmDialog, setShowConfirmDialog] = useState(false);
  const { deleteTask, isDeleting } = useTasks();

  const handleDeleteClick = (taskId: string) => {
    setDeletingTaskId(taskId);
    setShowConfirmDialog(true);
    setOpenMenuId(null);
  };

  const handleConfirmDelete = () => {
    if (deletingTaskId) {
      deleteTask(deletingTaskId, {
        onSuccess: () => {
          setShowConfirmDialog(false);
          setDeletingTaskId(null);
        },
      });
    }
  };

  const handleEditClick = (task: Task) => {
    setEditingTask(task);
    setOpenMenuId(null);
  };

  const toggleMenu = (taskId: string) => {
    setOpenMenuId(openMenuId === taskId ? null : taskId);
  };

  const handleClickOutside = () => {
    setOpenMenuId(null);
  };

  const getPriorityColor = (priority: string) => {
    switch (priority.toLowerCase()) {
      case "urgent":
        return "bg-purple-100 text-purple-700 border-purple-200";
      case "high":
        return "bg-red-100 text-red-700 border-red-200";
      case "medium":
        return "bg-yellow-100 text-yellow-700 border-yellow-200";
      case "low":
        return "bg-green-100 text-green-700 border-green-200";
      default:
        return "bg-slate-100 text-slate-700 border-slate-200";
    }
  };

  const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case "completed":
        return "bg-green-100 text-green-700 border-green-200";
      case "in progress":
        return "bg-blue-100 text-blue-700 border-blue-200";
      case "review":
        return "bg-indigo-100 text-indigo-700 border-indigo-200";
      case "to do":
        return "bg-slate-100 text-slate-700 border-slate-200";
      default:
        return "bg-slate-100 text-slate-700 border-slate-200";
    }
  };

  const isOverdue = (dueDate: string, status: string) => {
    return (
      new Date(dueDate) < new Date() && status.toLowerCase() !== "completed"
    );
  };

  if (tasks.length === 0) {
    return (
      <div className="bg-white rounded-lg border border-slate-200 p-8 text-center">
        <p className="text-sm text-slate-500">
          No tasks found matching your filters.
        </p>
      </div>
    );
  }

  return (
    <>
      {/* Backdrop for closing menu */}
      {openMenuId && (
        <div className="fixed inset-0 z-10" onClick={handleClickOutside} />
      )}

      {/* FIXED: Changed overflow-hidden to overflow-visible */}
      <div className="bg-white rounded-lg border border-slate-200 shadow-sm overflow-visible">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-slate-50 border-b border-slate-200">
              <tr>
                <th className="px-4 py-2.5 text-left text-xs font-semibold text-slate-600 uppercase tracking-wide">
                  Task
                </th>
                <th className="px-4 py-2.5 text-left text-xs font-semibold text-slate-600 uppercase tracking-wide">
                  Status
                </th>
                <th className="px-4 py-2.5 text-left text-xs font-semibold text-slate-600 uppercase tracking-wide">
                  Priority
                </th>
                <th className="px-4 py-2.5 text-left text-xs font-semibold text-slate-600 uppercase tracking-wide">
                  Due Date
                </th>
                <th className="px-4 py-2.5 text-center text-xs font-semibold text-slate-600 uppercase tracking-wide">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {tasks.map((task, index) => (
                <tr key={task._id} className="hover:bg-slate-50 transition">
                  <td className="px-4 py-3">
                    <div className="flex items-start gap-2">
                      {isOverdue(task.dueDate, task.status) && (
                        <AlertCircle className="h-4 w-4 text-red-500 mt-0.5 shrink-0" />
                      )}
                      <div className="min-w-0">
                        <p className="text-sm font-medium text-slate-900 truncate">
                          {task.title}
                        </p>
                        {task.description && (
                          <p className="text-xs text-slate-500 mt-0.5 line-clamp-1">
                            {task.description}
                          </p>
                        )}
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <span
                      className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium border ${getStatusColor(
                        task.status
                      )}`}
                    >
                      {task.status}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <span
                      className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium border ${getPriorityColor(
                        task.priority
                      )}`}
                    >
                      {task.priority}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-1.5 text-xs text-slate-600">
                      <Calendar className="h-3.5 w-3.5 shrink-0" />
                      <span
                        className={
                          isOverdue(task.dueDate, task.status)
                            ? "text-red-600 font-medium"
                            : ""
                        }
                      >
                        {new Date(task.dueDate).toLocaleDateString("en-US", {
                          month: "short",
                          day: "numeric",
                          year: "numeric",
                        })}
                      </span>
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center justify-center">
                      <div className="relative">
                        <Button
                          size="xs"
                          variant="ghost"
                          onClick={() => toggleMenu(task._id)}
                          className="p-1 text-slate-400 hover:text-slate-600"
                          aria-label="More actions"
                        >
                          <MoreVertical className="h-4 w-4" />
                        </Button>

                        {/* Dropdown Menu */}
                        {openMenuId === task._id && (
                          <div
                            className={`absolute ${
                              index >= tasks.length - 2
                                ? "bottom-full mb-1"
                                : "top-full mt-1"
                            } right-0 z-50 w-40 bg-white rounded-lg shadow-lg border border-slate-200 py-1`}
                          >
                            <Button
                              size="sm"
                              variant="ghost"
                              onClick={() => handleEditClick(task)}
                              icon={
                                <Edit className="h-4 w-4 text-indigo-600" />
                              }
                              className="w-full justify-start text-slate-700 hover:bg-slate-50 rounded-none px-3"
                            >
                              Edit Task
                            </Button>
                            <Button
                              size="sm"
                              variant="ghost"
                              onClick={() => handleDeleteClick(task._id)}
                              icon={<Trash2 className="h-4 w-4" />}
                              className="w-full justify-start text-red-600 hover:bg-red-50 rounded-none px-3"
                            >
                              Delete Task
                            </Button>
                          </div>
                        )}
                      </div>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Edit Task Modal */}
      {editingTask && (
        <TaskForm editTask={editingTask} onClose={() => setEditingTask(null)} />
      )}

      {/* Delete Confirmation Dialog */}
      <ConfirmDialog
        isOpen={showConfirmDialog}
        onClose={() => {
          setShowConfirmDialog(false);
          setDeletingTaskId(null);
        }}
        onConfirm={handleConfirmDelete}
        title="Delete Task"
        message="Are you sure you want to delete this task? This action cannot be undone."
        confirmText="Delete"
        cancelText="Cancel"
        isLoading={isDeleting}
      />
    </>
  );
}
