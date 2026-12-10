import ProjectCard from "@/components/projects/ProjectCard";
import ProjectForm, {
  type ProjectFormValues,
} from "@/components/projects/ProjectForm";
import { Button } from "@/components/ui/Button";
import ConfirmDialog from "@/components/ui/ConfirmDialog";
import EmptyState from "@/components/ui/EmptyState";
import Modal from "@/components/ui/Modal";
import Select from "@/components/ui/Select";
import { ProjectGridSkeleton } from "@/components/ui/Skeleton";
import { useLoading } from "@/hooks/useLoading";
import { PROJECT_STATUS_OPTIONS } from "@/lib/constants";
import { fieldClass } from "@/lib/styles";
import { useDataStore } from "@/store/dataStore";
import { useToastStore } from "@/store/toastStore";
import type { ProjectStatus } from "@/types";
import { FolderX, Plus, RotateCcw } from "lucide-react";
import { useMemo, useState } from "react";

type ModalState = { mode: "create" } | { mode: "edit"; id: string } | null;

type ProjectStatusFilter = ProjectStatus | "all";

const OPTIONS: { value: ProjectStatusFilter; label: string }[] = [
  { value: "all", label: "All Statuses" },
  ...PROJECT_STATUS_OPTIONS,
];

const ProjectsPage = () => {
  const { projects, tasks, addProject, updateProject, deleteProject } =
    useDataStore();
  const loading = useLoading();
  const showToast = useToastStore((s) => s.showToast);
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState<ProjectStatusFilter>("all");
  const [modal, setModal] = useState<ModalState>(null);
  const [deleteId, setDeleteId] = useState<string | null>(null);

  const filtered = useMemo(
    () =>
      projects.filter(
        (p) =>
          (status === "all" || p.status === status) &&
          p.name.toLowerCase().includes(query.toLowerCase()),
      ),
    [projects, query, status],
  );

  const stats = useMemo(() => {
    const map = new Map<string, { total: number; done: number }>();

    for (const t of tasks) {
      const cur = map.get(t.projectId) ?? { total: 0, done: 0 };
      cur.total += 1;
      if (t.status === "done") cur.done += 1;
      map.set(t.projectId, cur);
    }

    return map;
  }, [tasks]);

  const handleDelete = () => {
    if (deleteId) {
      deleteProject(deleteId);
      showToast("Project deleted.", "info");
      setDeleteId(null);
    }
    setDeleteId(null);
  };

  const handleSubmit = (v: ProjectFormValues) => {
    const dueDate = v.dueDate || undefined;

    if (editing) {
      updateProject(editing.id, {
        name: v.name,
        description: v.description,
        dueDate,
      });
      showToast("Project updated");
    } else {
      addProject({ name: v.name, description: v.description, dueDate });
      showToast("Project created");
    }

    setModal(null);
  };

  const editing =
    modal?.mode === "edit"
      ? projects.find((p) => p.id === modal.id)
      : undefined;

  return (
    <>
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between">
          <h1 className="text-2xl font-extrabold">Projects</h1>
          <Button onClick={() => setModal({ mode: "create" })}>
            <Plus size={16} />
            New Project
          </Button>
        </div>

        <div className="flex gap-3">
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter projects..."
            className={`${fieldClass} mt-0 w-40`}
          />

          <Select
            value={status}
            onChange={(e) => setStatus(e.target.value as ProjectStatusFilter)}
            options={OPTIONS}
            className="mt-0"
          />
        </div>

        {loading ? (
          <ProjectGridSkeleton count={6} />
        ) : filtered.length === 0 ? (
          <EmptyState
            icon={FolderX}
            title="No projects match!"
            message="Reset or try different search terms or status."
            action={
              <Button
                variant="secondary"
                onClick={() => {
                  setQuery("");
                  setStatus("all");
                }}
              >
                <RotateCcw size={14} />
                Reset
              </Button>
            }
          />
        ) : (
          <div className="space-y-5">
            {filtered.map((p) => {
              const s = stats.get(p.id) ?? { total: 0, done: 0 };

              return (
                <ProjectCard
                  key={p.id}
                  project={p}
                  taskCount={s.total}
                  progress={s.total ? Math.round((s.done / s.total) * 100) : 0}
                  onEdit={() => setModal({ mode: "edit", id: p.id })}
                  onDelete={() => setDeleteId(p.id)}
                />
              );
            })}
          </div>
        )}
      </div>

      <Modal
        open={modal !== null}
        title={editing ? "Edit Project" : "Create New Project"}
        onClose={() => setModal(null)}
      >
        <ProjectForm
          key={editing?.id ?? "new"}
          defaultValues={
            editing
              ? {
                  name: editing.name,
                  description: editing.description,
                  dueDate: editing.dueDate ?? "",
                }
              : undefined
          }
          submitLabel={editing ? "Save changes" : "Create project"}
          onSubmit={handleSubmit}
        />
      </Modal>

      <ConfirmDialog
        open={deleteId !== null}
        title="Delete project?"
        message="This also deletes all of its tasks"
        onCancel={() => setDeleteId(null)}
        onConfirm={handleDelete}
      />
    </>
  );
};

export default ProjectsPage;
