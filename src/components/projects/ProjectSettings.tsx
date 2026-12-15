import ProjectForm, { type ProjectFormValues } from "./ProjectForm";
import { Button } from "../ui/Button";
import Select from "../ui/Select";
import { PROJECT_STATUS_OPTIONS } from "@/lib/constants";
import type { Project, ProjectStatus } from "@/types";
import { useDataStore } from "@/store/dataStore";
import { useToastStore } from "@/store/toastStore";
import MembersPanel from "./MembersPanel";

interface Props {
  project: Project;
  onDelete: () => void;
}

const ProjectSettings = ({ project, onDelete }: Props) => {
  const { updateProject } = useDataStore();
  const showToast = useToastStore((s) => s.showToast);

  const handleSave = (v: ProjectFormValues) => {
    updateProject(project.id, {
      name: v.name,
      description: v.description,
      dueDate: v.dueDate || undefined,
    });
    showToast("Project saved");
  };

  const handleStatusChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const newStatus = e.target.value as ProjectStatus;
    updateProject(project.id, { status: newStatus });
    showToast("Status updated");
  };

  return (
    <div className="max-w-lg space-y-6">
      <div className="p-6 border border-line rounded-xl">
        <ProjectForm
          defaultValues={{
            name: project.name,
            description: project.description,
            dueDate: project.dueDate ?? "",
          }}
          submitLabel="Save changes"
          onSubmit={handleSave}
        />
      </div>

      <MembersPanel project={project} />

      <label htmlFor="status" className="block text-sm text-muted">
        Status
        <Select
          value={project.status}
          onChange={handleStatusChange}
          options={PROJECT_STATUS_OPTIONS}
        />
      </label>

      <div className="rounded-xl border-2 border-dashed border-danger/15 px-4 py-8">
        <Button variant="danger" onClick={onDelete} className="w-full">
          Delete project
        </Button>
      </div>
    </div>
  );
};

export default ProjectSettings;
