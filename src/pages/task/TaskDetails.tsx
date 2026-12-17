import ConfirmDialog from "@/components/ui/ConfirmDialog";

import type { Task } from "@/types";
import { motion } from "framer-motion";
import {
  Check,
  CheckCheck,
  Pencil,
  Text,
  Trash2,
  Users2,
  X,
} from "lucide-react";
import { useEffect, useState } from "react";
import TaskEditForm, { type Values } from "./TaskEditForm";
import { useToastStore } from "@/store/toastStore";
import DetailsList from "@/components/tasks/DetailsList";
import Card from "@/components/ui/Card";
import Avatar from "@/components/ui/Avatar";
import { cn } from "@/lib/cn";
import { useDataStore } from "@/store/dataStore";
import CommentSection from "@/components/task-details/CommentSection";
import { useDialogA11y } from "@/hooks/useDialogA11y";
import { useAuthStore } from "@/store/authStore";
import AttachmentsSection from "@/components/task-details/AttachmentsSection";
import { CategoryBadge, TaskStatusBadge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";

interface Props {
  task: Task;
  onClose: () => void;
}

type Tab = "details" | "files" | "comments";

export const iconBtn =
  "grid size-11 shrink-0 place-items-center rounded-lg transition md:size-10";

const TaskDetails = ({ task, onClose }: Props) => {
  const users = useDataStore((s) => s.users);
  const project = useDataStore((s) =>
    s.projects.find((p) => p.id === task.projectId),
  );
  const me = useAuthStore((s) => s.user?.id ?? "");
  const members = users.filter((u) => project?.memberIds.includes(u.id));

  const { updateTask, deleteTask } = useDataStore();
  const [confirm, setConfirm] = useState(false);
  const [editing, setEditing] = useState(false);
  const [tab, setTab] = useState<Tab>("details");
  const [isMobile] = useState(
    () => window.matchMedia("(max-width: 767px)").matches,
  );

  const panelRef = useDialogA11y<HTMLElement>(true);

  const showToast = useToastStore((s) => s.showToast);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) =>
      e.key === "Escape" && !confirm && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose, confirm]);

  const removeTask = () => {
    deleteTask(task.id);
    showToast("Task deleted", "info");
    onClose();
  };

  const handleSave = (v: Values) => {
    updateTask(task.id, {
      title: v.title,
      description: v.description,
      category: v.category,
      dueDate: v.dueDate || undefined,
      estimateHours: v.estimate === "" ? undefined : Number(v.estimate),
    });

    showToast("Task updated");
    setEditing(false);
  };

  const toggleAssignee = (id: string) => {
    const next = task.assigneeIds.includes(id)
      ? task.assigneeIds.filter((a) => a !== id)
      : [...task.assigneeIds, id];

    updateTask(task.id, { assigneeIds: next });
  };

  const handleAddComment = (body: string) => {
    updateTask(task.id, {
      comments: [
        ...task.comments,
        {
          id: crypto.randomUUID(),
          authorId: me,
          body: body,
          createdAt: new Date().toISOString(),
        },
      ],
    });

    showToast("Added a new comment");
  };

  const show = (t: Tab, display: "block" | "flex" = "block") =>
    tab === t ? display : "hidden";

  const tabs: { id: Tab; label: string; count?: number }[] = [
    { id: "details", label: "Details" },
    { id: "files", label: "Files", count: task.attachments.length },
    { id: "comments", label: "Comments", count: task.comments.length },
  ];

  return (
    <div
      onClick={onClose}
      className={cn(
        "fixed inset-0 z-50 flex items-end justify-center bg-black/60",
        "md:items-stretch md:justify-end",
      )}
    >
      <motion.aside
        ref={panelRef}
        tabIndex={-1}
        initial={isMobile ? { y: "100%" } : { x: "100%" }}
        animate={{ x: 0, y: 0 }}
        transition={{ type: "tween", duration: 0.2 }}
        onClick={(e) => e.stopPropagation()}
        className={cn(
          "flex h-[92dvh] w-full flex-col rounded-t-2xl border-t border-line bg-card outline-none",
          "md:h-full md:max-w-2xl md:rounded-none md:border-t-0 lg:max-w-4xl",
        )}
      >
        <header className="border-b border-line px-5 pb-4 pt-3 md:px-7 md:pt-5">
          <div className="mx-auto mb-2 h-1 w-9 rounded-full bg-line md:hidden" />

          <div className="flex items-center justify-between gap-3">
            <p className="min-w-0 truncate text-sm text-muted">
              {project?.name}
            </p>

            <div className="flex shrink-0 gap-0.5">
              {!editing && (
                <button
                  type="button"
                  title="Edit task"
                  onClick={() => setEditing(true)}
                  className={cn(
                    iconBtn,
                    "text-muted hover:bg-elevated hover:text-fg",
                  )}
                >
                  <Pencil size={16} />
                </button>
              )}
              <button
                type="button"
                title="Delete task"
                onClick={() => setConfirm(true)}
                className={cn(
                  iconBtn,
                  "text-danger/90 hover:bg-danger/15 hover:text-danger",
                )}
              >
                <Trash2 size={16} />
              </button>
              <button
                type="button"
                title="Close (Esc)"
                onClick={onClose}
                className={cn(
                  iconBtn,
                  "text-muted hover:bg-elevated hover:text-fg",
                )}
              >
                <X size={16} />
              </button>
            </div>
          </div>

          <div className="flex flex-wrap gap-2 items-center">
            <h2 className="mt-2 text-lg font-extrabold leading-snug md:text-xl">
              {editing ? "Edit task" : task.title}
            </h2>
            {!editing && (
              <div className="mt-3 flex flex-wrap  gap-2">
                {task.category && (
                  <CategoryBadge category={task.category} size="sm" />
                )}
                {task.status && (
                  <TaskStatusBadge
                    status={task.status}
                    label
                    ghost={false}
                    size="xs"
                  />
                )}
              </div>
            )}
          </div>
        </header>

        {/* Mobile tabs */}
        <div className="mx-5 mt-3 flex gap-1 rounded-xl bg-elevated p-1 md:hidden">
          {tabs.map((t) => (
            <button
              key={t.id}
              type="button"
              role="tab"
              onClick={() => setTab(t.id)}
              className={cn(
                "flex h-11 flex-1 items-center justify-center gap-1.5 rounded-lg text-sm font-semibold transition",
                tab === t.id ? "bg-card text-fg" : "text-muted hover:text-fg",
              )}
            >
              {t.label}
              {t.count !== undefined && (
                <span className="rounded-full bg-line px-1.5 text-xs">
                  {t.count}
                </span>
              )}
            </button>
          ))}
        </div>

        {/* Body */}
        <div
          className={cn(
            "min-h-0 flex-1 overflow-y-auto px-5 py-5 pb-[calc(1.25rem+env(safe-area-inset-bottom))] scrollbar-thin scrollbar-thumb-accent md:px-7",
          )}
        >
          <div
            className={cn(
              "flex flex-col gap-6",
              "lg:grid lg:grid-cols-[minmax(0,1fr)_16rem] lg:items-start lg:gap-7",
            )}
          >
            {/* Main Column */}
            <div className="flex min-w-0 flex-col gap-6">
              <section className={cn(show("details"), "md:block")}>
                {editing ? (
                  <TaskEditForm
                    task={task}
                    onSubmit={handleSave}
                    onCancel={() => setEditing(false)}
                  />
                ) : (
                  <Card>
                    <h3 className="flex mb-2 gap-2 items-center text-sm font-bold">
                      <Text
                        size={14}
                        className="text-muted"
                        strokeWidth={2.5}
                      />
                      Description
                    </h3>
                    {task.description ? (
                      <p className="text-sm leading-relaxed">
                        {task.description}
                      </p>
                    ) : (
                      <p className="text-sm text-muted text-center">
                        No description yet.
                      </p>
                    )}
                  </Card>
                )}
              </section>

              <section className={cn(show("files"), "md:block")}>
                <AttachmentsSection
                  attachments={task.attachments}
                  projectId={task.projectId}
                  taskId={task.id}
                  taskName={task.title}
                />
              </section>

              <div className={cn(show("comments"), "md:block")}>
                <CommentSection
                  comments={task.comments}
                  onAdd={handleAddComment}
                />
              </div>
            </div>

            {/* Sidebar: first on tablet, right col on desktop */}
            <div
              className={cn(
                show("details", "flex"),
                "flex-col gap-5 md:order-first md:flex lg:order-0",
              )}
            >
              <section className="border border-line p-5 rounded-card">
                <div className="mb-2 flex items-center justify-between">
                  <h3 className="flex gap-2 items-center text-sm font-bold">
                    <Users2
                      size={14}
                      className="text-primary"
                      strokeWidth={2.5}
                    />
                    Assignees
                  </h3>
                  <span className="text-xs text-muted">
                    {task.assigneeIds.length} of {members.length}
                  </span>
                </div>

                <div className="flex flex-wrap gap-2">
                  {members.map((u) => {
                    const on = task.assigneeIds.includes(u.id);
                    return (
                      <button
                        type="button"
                        key={u.id}
                        className={cn(
                          "flex min-h-10 md:min-h-8 items-center gap-2 rounded-xl border px-2.5 py-1.5 text-xs font-semibold transition hover:-translate-y-0.5 active:scale-98",
                          on
                            ? "border-primary bg-primary/15 text-fg"
                            : "border-line text-muted hover:bg-elevated hover:text-fg",
                        )}
                        onClick={() => toggleAssignee(u.id)}
                      >
                        <Avatar name={u.name} color={u.avatarColor} size="sm" />{" "}
                        {u.name}
                        {on && (
                          <Check
                            size={14}
                            strokeWidth={2.5}
                            className="text-primary"
                          />
                        )}
                      </button>
                    );
                  })}
                </div>
              </section>
              <DetailsList task={task} />
              <div className="border-t border-line py-2">
                {task.status === "done" ? (
                  <div className="w-full bg-success/15 border border-success/20 text-success  inline-flex min-h-10 items-center justify-center gap-2 rounded-xl px-4 text-sm font-semibold">
                    <CheckCheck size={18} />
                    Completed
                  </div>
                ) : (
                  <Button
                    onClick={() => updateTask(task.id, { status: "done" })}
                    className="w-full"
                  >
                    <CheckCheck size={18} />
                    Mark as done
                  </Button>
                )}
              </div>
            </div>
          </div>
        </div>

        <ConfirmDialog
          open={confirm}
          title="Delete task?"
          message="This can't be undone."
          onCancel={() => setConfirm(false)}
          onConfirm={removeTask}
        />
      </motion.aside>
    </div>
  );
};

export default TaskDetails;
