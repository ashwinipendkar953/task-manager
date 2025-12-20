// src/components/tasks/TaskForm.tsx
import { useState, useEffect } from "react";
import { useForm, Controller } from "react-hook-form";
import { useTasks } from "../../hooks/useTasks";
import { type User } from "../../api/user.api";
import {
  X,
  Plus,
  Calendar,
  Flag,
  User as UserIcon,
  FileText,
  AlertCircle,
  Edit,
} from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import { toast } from "sonner";
import Button from "../ui/Button";
import type { Task } from "../../pages/Dashboard";
import { useUsers } from "../../hooks/useUsers";

type TaskFormData = {
  title: string;
  description?: string;
  priority: "Low" | "Medium" | "High" | "Urgent";
  status: "To Do" | "In Progress" | "Review" | "Completed";
  dueDate: string;
  assignedToId?: string;
};

type Props = {
  editTask?: Task | null;
  onClose?: () => void;
};

export default function TaskForm({ editTask, onClose }: Props) {
  const [isOpen, setIsOpen] = useState(false);
  const { user } = useAuth();
  const { createTask, updateTask, isCreating, isUpdating } = useTasks();

  const isEditMode = !!editTask;
  const isLoading = isCreating || isUpdating;

  const {
    register,
    handleSubmit,
    reset,
    control,
    formState: { errors },
  } = useForm<TaskFormData>({
    defaultValues: {
      priority: "Medium",
      status: "To Do",
      dueDate: new Date().toISOString().split("T")[0],
      assignedToId: user?.id || "",
    },
  });

  const { users, isUsersLoading: usersLoading } = useUsers(undefined, isOpen);

  // Open modal and populate form when editTask is provided
  useEffect(() => {
    if (editTask) {
      reset({
        title: editTask.title,
        description: editTask.description || "",
        priority: editTask.priority,
        status: editTask.status,
        dueDate: editTask.dueDate.split("T")[0],
        assignedToId:
          typeof editTask.assignedToId === "object"
            ? editTask.assignedToId?._id
            : editTask.assignedToId || "",
      });
      setIsOpen(true);
    }
  }, [editTask, reset]);

  const onSubmit = async (data: TaskFormData) => {
    const payload = {
      ...data,
      assignedToId:
        typeof data.assignedToId === "object"
          ? data.assignedToId._id
          : data.assignedToId,
    };

    if (isEditMode && editTask) {
      updateTask(
        { id: editTask._id, data: payload },
        {
          onSuccess: () => {
            toast.success("Task updated successfully!", {
              description: `"${payload.title}" has been updated`,
              duration: 3000,
            });
            handleClose();
          },
          onError: (err: any) => {
            toast.error("Failed to update task", {
              description:
                err.response?.data?.message ||
                "Something went wrong. Please try again.",
              duration: 4000,
            });
          },
        }
      );
    } else {
      createTask(payload, {
        onSuccess: () => {
          toast.success("Task created successfully!", {
            description: `"${payload.title}" has been added to your tasks`,
            duration: 3000,
          });
          handleClose();
        },
        onError: (err: any) => {
          toast.error("Failed to create task", {
            description:
              err.response?.data?.message ||
              "Something went wrong. Please try again.",
          });
        },
      });
    }
  };

  const handleClose = () => {
    setIsOpen(false);
    reset({
      title: "",
      description: "",
      priority: "Medium",
      status: "To Do",
      dueDate: new Date().toISOString().split("T")[0],
      assignedToId: user?.id || "",
    });
    if (onClose) onClose();
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "Urgent":
        return "bg-red-50 border-red-300 text-red-700 ring-2 ring-red-200";
      case "High":
        return "bg-orange-50 border-orange-300 text-orange-700 ring-2 ring-orange-200";
      case "Medium":
        return "bg-yellow-50 border-yellow-300 text-yellow-700 ring-2 ring-yellow-200";
      case "Low":
        return "bg-green-50 border-green-300 text-green-700 ring-2 ring-green-200";
      default:
        return "bg-slate-50 border-slate-200 text-slate-700";
    }
  };

  return (
    <>
      {/* Trigger Button - Only show for create mode */}
      {!isEditMode && (
        <Button
          size="sm"
          onClick={() => setIsOpen(true)}
          icon={<Plus className="h-4 w-4" />}
          className="shadow-sm hover:shadow-md"
        >
          <span className="hidden sm:inline">Create Task</span>
          <span className="sm:hidden">New</span>
        </Button>
      )}

      {/* Modal Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200"
          onClick={handleClose}
        >
          <div
            className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[95vh] overflow-hidden animate-in zoom-in-95 duration-200"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header - Dynamic based on mode */}
            <div className="flex items-center justify-between px-6 py-5 border-b border-slate-200 bg-gradient-to-r from-indigo-50 to-blue-50">
              <div className="flex items-center gap-3">
                <div
                  className={`flex h-11 w-11 items-center justify-center rounded-xl shadow-lg ${
                    isEditMode
                      ? "bg-blue-600 shadow-blue-600/30"
                      : "bg-indigo-600 shadow-indigo-600/30"
                  }`}
                >
                  {isEditMode ? (
                    <Edit className="h-5 w-5 text-white" />
                  ) : (
                    <Plus className="h-5 w-5 text-white" />
                  )}
                </div>
                <div>
                  <h2 className="text-lg font-bold text-slate-900">
                    {isEditMode ? "Edit Task" : "Create New Task"}
                  </h2>
                  <p className="text-xs text-slate-600">
                    {isEditMode
                      ? "Update task details and assignment"
                      : "Add a task and assign it to your team"}
                  </p>
                </div>
              </div>
              <button
                onClick={handleClose}
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-slate-400 hover:text-slate-600 hover:bg-white/50 transition"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Modal Body */}
            <form
              onSubmit={handleSubmit(onSubmit)}
              className="p-6 space-y-5 overflow-y-auto max-h-[calc(95vh-180px)]"
            >
              {/* Title */}
              <div>
                <label className="flex items-center gap-2 text-sm font-semibold text-slate-700 mb-2">
                  <FileText className="h-4 w-4 text-indigo-600" />
                  Task Title
                  <span className="text-red-500">*</span>
                </label>
                <input
                  {...register("title", {
                    required: "Title is required",
                    maxLength: {
                      value: 100,
                      message: "Title must be less than 100 characters",
                    },
                  })}
                  placeholder="e.g., Complete project documentation"
                  className={`w-full px-4 py-3 text-sm border rounded-xl bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition ${
                    errors.title ? "border-red-300" : "border-slate-300"
                  }`}
                />
                {errors.title && (
                  <p className="text-xs text-red-600 mt-1.5 flex items-center gap-1">
                    <AlertCircle className="h-3 w-3" />
                    {errors.title.message}
                  </p>
                )}
              </div>

              {/* Description */}
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">
                  Description
                </label>
                <textarea
                  {...register("description")}
                  rows={3}
                  placeholder="Provide additional details, requirements, or context..."
                  className="w-full px-4 py-3 text-sm border border-slate-300 rounded-xl bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent resize-none transition"
                />
              </div>

              {/* Grid Layout for Fields */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {/* Assign To */}
                <div className="md:col-span-2">
                  <label className="flex items-center gap-2 text-sm font-semibold text-slate-700 mb-2">
                    <UserIcon className="h-4 w-4 text-indigo-600" />
                    Assign To
                  </label>
                  <Controller
                    name="assignedToId"
                    control={control}
                    render={({ field }) => (
                      <div className="relative">
                        <select
                          {...field}
                          disabled={usersLoading}
                          className="w-full px-4 py-3 text-sm border border-slate-300 rounded-xl bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition appearance-none"
                        >
                          <option value="">Select team member</option>
                          {users.map((u: User) => (
                            <option key={u._id} value={u._id}>
                              {u.name} {u._id === user?.id && "(You)"} -{" "}
                              {u.email}
                            </option>
                          ))}
                        </select>
                        <UserIcon className="absolute right-4 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400 pointer-events-none" />
                      </div>
                    )}
                  />
                  {usersLoading && (
                    <p className="text-xs text-slate-500 mt-1.5">
                      Loading team members...
                    </p>
                  )}
                </div>

                {/* Priority */}
                <div>
                  <label className="flex items-center gap-2 text-sm font-semibold text-slate-700 mb-2">
                    <Flag className="h-4 w-4 text-indigo-600" />
                    Priority
                  </label>
                  <Controller
                    name="priority"
                    control={control}
                    render={({ field }) => (
                      <div className="grid grid-cols-2 gap-2">
                        {["Low", "Medium", "High", "Urgent"].map((priority) => (
                          <button
                            key={priority}
                            type="button"
                            onClick={() => field.onChange(priority)}
                            className={`px-3 py-2 text-xs font-medium rounded-lg border-2 transition ${
                              field.value === priority
                                ? getPriorityColor(priority)
                                : "bg-white border-slate-200 text-slate-600 hover:border-slate-300"
                            }`}
                          >
                            {priority}
                          </button>
                        ))}
                      </div>
                    )}
                  />
                </div>

                {/* Status */}
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">
                    Status
                  </label>
                  <select
                    {...register("status")}
                    className="w-full px-4 py-3 text-sm border border-slate-300 rounded-xl bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition"
                  >
                    <option value="To Do">📋 To Do</option>
                    <option value="In Progress">⚡ In Progress</option>
                    <option value="Review">👀 Review</option>
                    <option value="Completed">✅ Completed</option>
                  </select>
                </div>

                {/* Due Date */}
                <div className="md:col-span-2">
                  <label className="flex items-center gap-2 text-sm font-semibold text-slate-700 mb-2">
                    <Calendar className="h-4 w-4 text-indigo-600" />
                    Due Date
                  </label>
                  <input
                    type="date"
                    {...register("dueDate", {
                      required: "Due date is required",
                    })}
                    className={`w-full px-4 py-3 text-sm border rounded-xl bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition ${
                      errors.dueDate ? "border-red-300" : "border-slate-300"
                    }`}
                  />
                  {errors.dueDate && (
                    <p className="text-xs text-red-600 mt-1.5">
                      {errors.dueDate.message}
                    </p>
                  )}
                </div>
              </div>

              {/* Creator Info - Show only in edit mode */}
              {isEditMode && editTask && (
                <div className="bg-gradient-to-r from-indigo-50 to-blue-50 border border-indigo-100 rounded-xl p-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-indigo-100">
                        <UserIcon className="h-5 w-5 text-indigo-600" />
                      </div>
                      <div>
                        <p className="text-xs font-medium text-slate-600">
                          Created by
                        </p>

                        <p className="text-sm font-semibold text-slate-900">
                          {(typeof editTask?.creatorId === "object"
                            ? editTask.creatorId?._id
                            : editTask?.creatorId) === user?.id
                            ? "You"
                            : editTask?.creatorId?.name || "Team Member"}
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-xs text-slate-500">Created</p>
                      <p className="text-xs font-medium text-slate-700">
                        {new Date(editTask.createdAt).toLocaleDateString()}
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </form>

            {/* Modal Footer */}
            <div className="flex items-center justify-between px-6 py-4 border-t border-slate-200 bg-slate-50">
              <p className="text-xs text-slate-500">
                <span className="text-red-500">*</span> Required fields
              </p>
              <div className="flex items-center gap-3">
                <Button
                  type="button"
                  variant="secondary"
                  size="sm"
                  onClick={handleClose}
                  disabled={isLoading}
                >
                  Cancel
                </Button>
                <Button
                  onClick={handleSubmit(onSubmit)}
                  disabled={isLoading || usersLoading}
                  isLoading={isLoading}
                  loadingText={isEditMode ? "Updating..." : "Creating..."}
                  size="sm"
                  icon={
                    isEditMode ? (
                      <Edit className="h-4 w-4" />
                    ) : (
                      <Plus className="h-4 w-4" />
                    )
                  }
                  className="shadow-lg shadow-indigo-600/30 hover:shadow-xl"
                >
                  {isEditMode ? "Update Task" : "Create Task"}
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
