// src/components/tasks/TaskTableSkeleton.tsx
export default function TaskTableSkeleton() {
  const rows = Array.from({ length: 5 });

  return (
    <div className="bg-white rounded-lg border border-slate-200 shadow-sm overflow-hidden">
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
            {rows.map((_, idx) => (
              <tr key={idx} className="hover:bg-slate-50 transition">
                {/* Task */}
                <td className="px-4 py-3">
                  <div className="flex items-start gap-2">
                    <div className="h-4 w-4 rounded-full bg-slate-200 animate-pulse mt-0.5" />
                    <div className="flex-1 space-y-1">
                      <div className="h-3.5 w-40 bg-slate-200 rounded animate-pulse" />
                      <div className="h-2.5 w-56 bg-slate-100 rounded animate-pulse" />
                    </div>
                  </div>
                </td>

                {/* Status */}
                <td className="px-4 py-3">
                  <div className="h-5 w-20 rounded-full bg-slate-200 border animate-pulse" />
                </td>

                {/* Priority */}
                <td className="px-4 py-3">
                  <div className="h-5 w-16 rounded-full bg-slate-200 border animate-pulse" />
                </td>

                {/* Due Date */}
                <td className="px-4 py-3">
                  <div className="flex items-center gap-2">
                    <div className="h-3.5 w-3.5 rounded bg-slate-200 animate-pulse" />
                    <div className="h-3 w-24 bg-slate-200 rounded animate-pulse" />
                  </div>
                </td>

                {/* Actions */}
                <td className="px-4 py-3">
                  <div className="flex items-center justify-center">
                    <div className="h-7 w-7 rounded-full bg-slate-200 animate-pulse" />
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
