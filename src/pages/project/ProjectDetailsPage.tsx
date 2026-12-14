import FileView from "@/components/projects/FileView";
import KanbanBoard from "@/components/projects/KanbanBoard";
import ListView from "@/components/projects/ListView";
import ProjectHeader from "@/components/projects/ProjectHeader";
import ProjectSettings from "@/components/projects/ProjectSettings";
import TimelineView from "@/components/projects/TimelineView";
import TaskDetailsHost from "@/components/tasks/TaskDetailsHost";
import TaskForm, { type TaskFormValues } from "@/components/tasks/TaskForm";
import ConfirmDialog from "@/components/ui/ConfirmDialog";
import EmptyState from "@/components/ui/EmptyState";
import Modal from "@/components/ui/Modal";
import Select from "@/components/ui/Select";
import { cn } from "@/lib/cn";
import { fieldClass } from "@/lib/styles";
import { useDataStore } from "@/store/dataStore";
import { useToastStore } from "@/store/toastStore";
import type { Priority, TaskStatus } from "@/types";
import { FolderX } from "lucide-react";
import { useMemo, useState } from "react";
import {
  Link,
  useNavigate,
  useParams,
  useSearchParams,
} from "react-router-dom";

const tabs = ["board", "list", "timeline", "files", "settings"] as const;
type Tab = (typeof tabs)[number];

type PriorityFilter = Priority | "all";
const PRIORITY_OPTIONS: { value: PriorityFilter; label: string }[] = [
  { value: "all", label: "All" },
  { value: "high", label: "High" },
  { value: "medium", label: "Medium" },
  { value: "low", label: "Low" },
];

const ProjectDetailsPage = () => {
  const { projectId = "" } = useParams();
  const { projects, tasks, addTask } = useDataStore();

  const [params, setParams] = useSearchParams();
  const [priority, setPriority] = useState<PriorityFilter>("all");
  const [newStatus, setNewStatus] = useState<TaskStatus | null>(null);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [query, setQuery] = useState("");
  const navigate = useNavigate();

  const project = projects.find((p) => p.id === projectId);
  const rawTab = params.get("tab");
  const tab: Tab = tabs.find((t) => t === rawTab) ?? "board";
  const showToast = useToastStore((s) => s.showToast);

  const projectTasks = useMemo(
    () =>
      tasks.filter(
        (t) =>
          t.projectId === projectId &&
          (t.priority === priority || priority === "all") &&
          t.title.toLowerCase().includes(query.toLowerCase()),
      ),
    [tasks, projectId, priority, query],
  );

  const setTab = (next: Tab) =>
    setParams(
      (p) => {
        p.set("tab", next);
        return p;
      },
      { replace: true },
    );

  const openTask = (id: string) =>
    setParams(
      (p) => {
        p.set("task", id);
        return p;
      },
      // { replace: false },
    );

  const handleConfirmDelete = () => {
    setConfirmDelete(false);
    navigate("/projects");
    showToast("Handle Delete Project Later", "info");
  };

  const handleCreateTask = (v: TaskFormValues) => {
    addTask({
      projectId,
      title: v.title,
      category: v.category,
      priority: v.priority,
      status: v.status,
      dueDate: v.dueDate || undefined,
    });
    showToast("Task created");
    setNewStatus(null);
  };

  if (!project) {
    return (
      <div className="py-20 text-center text-muted">
        <EmptyState
          title="Project not found."
          icon={FolderX}
          action={
            <Link to="/projects" className="text-xs text-accent underline">
              Back to project
            </Link>
          }
        />
      </div>
    );
  }

  return (
    <>
      <div className="space-y-6">
        <ProjectHeader
          project={project}
          onNewTask={() => setNewStatus("todo")}
          onSettings={() => setTab("settings")}
          onDelete={() => setConfirmDelete(true)}
        />

        <div className="-mt-2 sm:w-auto pb-2 grid grid-cols-[minmax(0,1fr)] gap-x-4 gap-y-2 border-b border-line lg:border-none lg:grid-cols-[minmax(0,1fr)_auto] lg:items-center">
          {/* Tabs */}
          <div
            role="tablist"
            aria-label="Project sections"
            className="flex gap-2 max-w-fit overflow-x-auto rounded-xl border border-line bg-fg/4 p-1 scrollbar-none [mask-image:linear-gradient(to_right,#000_calc(100%-32px),transparent)] lg:[mask-image:none]"
          >
            {tabs.map((t) => (
              <button
                key={t}
                role="tab"
                aria-selected={tab === t}
                onClick={() => setTab(t)}
                className={cn(
                  "shrink-0 whitespace-nowrap rounded-lg px-4 py-1.5 text-sm font-medium capitalize",
                  "transition-all duration-200 ease-out",
                  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/60",
                  tab === t
                    ? "bg-secondary text-white shadow-sm shadow-primary/30"
                    : "text-muted hover:bg-fg/6 hover:text-fg active:scale-95",
                )}
              >
                {t}
              </button>
            ))}
          </div>

          {/* Filters */}
          {tab !== "settings" && (
            <div className="grid grid-cols-[minmax(0,1fr)_8rem] gap-2 sm:grid-cols-[minmax(0,16rem)_8rem]">
              {" "}
              <input
                type="search"
                aria-label="Filter tasks..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Filter tasks..."
                className={`${fieldClass} mt-0 w-full text-base sm:text-sm`}
              />
              <Select
                name="pri"
                id="pri"
                value={priority}
                options={PRIORITY_OPTIONS}
                onChange={(e) => setPriority(e.target.value as PriorityFilter)}
                className="mt-0 w-full text-base sm:text-sm"
              />
            </div>
          )}
        </div>
      </div>

      <div role="tabpanel" className="mt-3">
        {tab === "board" && (
          <KanbanBoard
            tasks={projectTasks}
            onAdd={setNewStatus}
            onOpen={openTask}
          />
        )}
        {tab === "list" && <ListView tasks={projectTasks} onOpen={openTask} />}
        {tab === "timeline" && (
          <TimelineView tasks={projectTasks} onOpen={openTask} />
        )}
        {tab === "files" && <FileView tasks={projectTasks} />}
        {tab === "settings" && (
          <ProjectSettings
            project={project}
            onDelete={() => setConfirmDelete(true)}
          />
        )}
      </div>

      <Modal
        open={newStatus !== null}
        title="New task"
        onClose={() => setNewStatus(null)}
      >
        {newStatus && (
          <TaskForm
            defaultValues={{ status: newStatus }}
            submitLabel="Create task"
            onSubmit={handleCreateTask}
          />
        )}
      </Modal>

      <ConfirmDialog
        open={confirmDelete}
        title="Delete project?"
        message="This also deletes all of its tasks."
        onCancel={() => setConfirmDelete(false)}
        onConfirm={handleConfirmDelete}
      />

      <TaskDetailsHost />
    </>
  );
};

export default ProjectDetailsPage;
