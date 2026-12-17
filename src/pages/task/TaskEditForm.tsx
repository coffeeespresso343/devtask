import { Button } from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import { fieldClass } from "@/lib/styles";
import type { Task } from "@/types";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import z from "zod";

const schema = z.object({
  title: z
    .string()
    .trim()
    .min(2, "Title must be at least 2 characters")
    .max(120),
  description: z.string().max(1000, "Max 1000 characters"),
  category: z.string().trim().min(1, "Category is required").max(30),
  dueDate: z.string().optional(),
  estimate: z
    .string()
    .refine(
      (v) => v === "" || (!Number.isNaN(Number(v)) && Number(v) >= 0),
      "Enter hours as a number",
    ),
});

export type Values = z.infer<typeof schema>;

interface Props {
  task: Task;
  onSubmit: (values: Values) => void;
  onCancel: () => void;
}

function toValues(t: Task): Values {
  return {
    title: t.title,
    description: t.description,
    category: t.category,
    dueDate: t.dueDate ?? "",
    estimate: t.estimateHours?.toString() ?? "",
  };
}

const TaskEditForm = ({ task, onSubmit, onCancel }: Props) => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isDirty },
  } = useForm<Values>({
    resolver: zodResolver(schema),
    defaultValues: toValues(task),
  });

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="space-y-4 border border-line rounded-xl p-4"
      noValidate
    >
      <Input
        id="d-title"
        label="Title"
        error={errors.title?.message}
        {...register("title")}
      />
      <label htmlFor="d-desc" className="block text-muted text-sm">
        Description
        <textarea
          id="d-desc"
          rows={6}
          placeholder="Enter task description..."
          className={`${fieldClass} py-2 font-mono text-sm`}
          {...register("description")}
        />
        {errors.description && (
          <span className="text-danger text-xs">
            {errors.description.message}
          </span>
        )}
      </label>
      <Input
        id="d-cat"
        label="Category"
        {...register("category")}
        error={errors.category?.message}
      />

      <div className="grid grid-cols-2 gap-2">
        <Input
          id="d-due"
          type="date"
          label="Due date"
          {...register("dueDate")}
        />
        <Input
          id="d-est"
          inputMode="decimal"
          label="Estimate (hours)"
          {...register("estimate")}
          error={errors.estimate?.message}
        />
      </div>

      <div className="flex gap-2 border-t border-line pt-3">
        <Button
          type="button"
          variant="secondary"
          onClick={() => {
            reset(toValues(task));
            onCancel();
          }}
          className="w-full"
        >
          Cancel
        </Button>
        <Button type="submit" className="w-full" disabled={!isDirty}>
          Save
        </Button>
      </div>
    </form>
  );
};

export default TaskEditForm;
