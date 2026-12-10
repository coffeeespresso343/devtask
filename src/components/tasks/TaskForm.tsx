import { Button } from "../ui/Button";
import Input from "../ui/Input";
import { fieldClass } from "@/lib/styles";
import { COLUMNS, PRIORITY_OPTIONS } from "@/lib/constants";
import z from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

const schema = z.object({
  title: z
    .string()
    .trim()
    .min(2, "Title must be at least 2 characters")
    .max(120),
  category: z.string().trim().min(1, "Category is required").max(30),
  priority: z.enum(["high", "medium", "low"]),
  status: z.enum(["todo", "in-progress", "done"]),
  dueDate: z.string().optional(),
});

export type TaskFormValues = z.infer<typeof schema>;

interface TaskFormProps {
  defaultValues?: Partial<TaskFormValues>;
  submitLabel: string;
  onSubmit: (values: TaskFormValues) => void;
}

const TaskForm = ({ defaultValues, submitLabel, onSubmit }: TaskFormProps) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<TaskFormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      title: "",
      category: "General",
      priority: "medium",
      status: "todo",
      dueDate: "",
      ...defaultValues,
    },
  });

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
      <Input
        id="t-title"
        label="Title"
        placeholder="Enter task title"
        error={errors.title?.message}
        {...register("title")}
      />
      <Input
        id="t-cat"
        label="Category"
        error={errors.category?.message}
        {...register("category")}
      />

      <div className="grid grid-cols-2 gap-3">
        <label htmlFor="priority" className="text-sm text-muted">
          Priority
          <select className={fieldClass} {...register("priority")}>
            {PRIORITY_OPTIONS.map((p) => (
              <option key={p.value} value={p.value}>
                {p.label}
              </option>
            ))}
          </select>
        </label>

        <label htmlFor="status" className="text-sm text-muted">
          Status
          <select className={fieldClass} {...register("status")}>
            {COLUMNS.map((c) => (
              <option key={c.id} value={c.id}>
                {c.title}
              </option>
            ))}
          </select>
        </label>
      </div>

      <Input id="t-due" type="date" label="Due date" {...register("dueDate")} />
      <Button type="submit" className="w-full">
        {submitLabel}
      </Button>
    </form>
  );
};

export default TaskForm;
