export default function TaskCard({ task }: any) {
  return (
    <div className="border p-3 mb-2 rounded">
      <h3 className="font-bold">{task.title}</h3>
      <p>Status: {task.status}</p>
      <p>Priority: {task.priority}</p>
    </div>
  );
}
