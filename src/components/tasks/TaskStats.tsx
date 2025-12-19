// src/components/tasks/TaskStats.tsx
import { Clock, CheckCircle2, AlertCircle, ListTodo } from "lucide-react";
import type { Task } from "../../pages/Dashboard";

type Props = {
  tasks: Task[];
  userId?: string;
};

export default function TaskStats({ tasks, userId }: Props) {
  const assignedToMe = tasks.filter((t) => t.assignedTo === userId).length;
  const createdByMe = tasks.filter((t) => t.createdBy === userId).length;
  const overdue = tasks.filter(
    (t) => new Date(t.dueDate) < new Date() && t.status !== "completed"
  ).length;
  const completed = tasks.filter((t) => t.status === "completed").length;

  const stats = [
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

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {stats.map((stat) => (
        <div
          key={stat.label}
          className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm hover:shadow-md transition"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-slate-600">{stat.label}</p>
              <p className="text-2xl font-bold text-slate-900 mt-1">
                {stat.value}
              </p>
            </div>
            <div
              className={`flex h-12 w-12 items-center justify-center rounded-xl border ${stat.color}`}
            >
              <stat.icon className="h-6 w-6" />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
