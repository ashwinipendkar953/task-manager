// src/components/tasks/TaskStats.tsx
import { Clock, CheckCircle2, AlertCircle, ListTodo } from "lucide-react";
import type { Task } from "../../pages/Dashboard";
import { useMemo } from "react";

type Props = {
  tasks: Task[];
  userId?: string;
};

export default function TaskStats({ tasks, userId }: Props) {
  // Memoize calculations for performance optimization
  const stats = useMemo(() => {
    const assignedToMe = tasks.filter(
      (t) => t.assignedToId?._id === userId
    ).length;
    const createdByMe = tasks.filter((t) => t.creatorId?._id === userId).length;
    const overdue = tasks.filter(
      (t) => new Date(t.dueDate) < new Date() && t.status !== "Completed"
    ).length;
    const completed = tasks.filter((t) => t.status === "Completed").length;

    return [
      {
        label: "Assigned to Me",
        value: assignedToMe,
        icon: ListTodo,
        color: "bg-blue-50 text-blue-600 border-blue-100",
      },
      {
        label: "Created by Me",
        value: createdByMe,
        icon: CheckCircle2,
        color: "bg-green-50 text-green-600 border-green-100",
      },
      {
        label: "Overdue",
        value: overdue,
        icon: AlertCircle,
        color: "bg-red-50 text-red-600 border-red-100",
      },
      {
        label: "Completed",
        value: completed,
        icon: Clock,
        color: "bg-indigo-50 text-indigo-600 border-indigo-100",
      },
    ];
  }, [tasks, userId]);

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
      {stats.map((stat) => (
        <div
          key={stat.label}
          className="bg-white rounded-lg border border-slate-200 p-3 shadow-sm hover:shadow-md transition"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-medium text-slate-600">{stat.label}</p>
              <p className="text-xl font-bold text-slate-900 mt-0.5">
                {stat.value}
              </p>
            </div>
            <div
              className={`flex h-10 w-10 items-center justify-center rounded-lg border ${stat.color}`}
            >
              <stat.icon className="h-5 w-5" />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
