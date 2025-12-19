import { useForm } from "react-hook-form";
import { createTask } from "../../api/task.api";

export default function TaskForm({ onSuccess }: any) {
  const { register, handleSubmit, reset } = useForm();

  const onSubmit = async (data: any) => {
    await createTask(data);
    reset();
    onSuccess();
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="bg-white p-4 shadow">
      <input {...register("title")} placeholder="Task title" />
      <select {...register("priority")}>
        <option>Low</option>
        <option>Medium</option>
        <option>High</option>
        <option>Urgent</option>
      </select>
      <button>Create Task</button>
    </form>
  );
}
