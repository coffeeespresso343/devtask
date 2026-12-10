import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import Input from "../ui/Input";
import { fieldClass } from "@/lib/styles";
import { Button } from "../ui/Button";

const schema = z.object({
  name: z.string().trim().min(2, "Name must be at least 2 characters").max(60),
  description: z.string().max(200, "Max 200 characters"),
  dueDate: z.string().optional(),
});

export type ProjectFormValues = z.infer<typeof schema>;

interface ProjectFormProps {
  defaultValues?: Partial<ProjectFormValues>;
  submitLabel: string;
  onSubmit: (values: ProjectFormValues) => void;
}

const ProjectForm = ({
  defaultValues,
  submitLabel,
  onSubmit,
}: ProjectFormProps) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ProjectFormValues>({
    resolver: zodResolver(schema),
    defaultValues: { name: "", description: "", dueDate: "", ...defaultValues },
  });

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
      <Input
        id="p-name"
        label="Name"
        placeholder="Enter project name"
        error={errors.name?.message}
        {...register("name")}
      />

      <label htmlFor="p-desc" className="block text-muted text-sm">
        Description
        <textarea
          placeholder="Enter project description..."
          className={`${fieldClass} py-2`}
          {...register("description")}
        />
        {errors.description && (
          <span className="text-danger text-xs">
            {errors.description.message}
          </span>
        )}
      </label>
      <Input id="p-due" type="date" label="Due date" {...register("dueDate")} />
      <Button type="submit" className="mt-2 w-full">
        {submitLabel}
      </Button>
    </form>
  );
};

export default ProjectForm;
