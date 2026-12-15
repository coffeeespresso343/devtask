import ConfirmDialog from "@/components/ui/ConfirmDialog";
import type { Task } from "@/types";
import { motion } from "framer-motion";
import { FileText, Paperclip, Pencil, Trash2, Users2, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import TaskEditForm, { type Values } from "./TaskEditForm";
import { useToastStore } from "@/store/toastStore";
import DetailsList from "@/components/tasks/DetailsList";
import Card from "@/components/ui/Card";
import Avatar from "@/components/ui/Avatar";
import { cn } from "@/lib/cn";
import { Button } from "@/components/ui/Button";
import { useDataStore } from "@/store/dataStore";
import { calculateFileSize } from "@/utils/size";
import CommentSection from "@/components/tasks/CommentSection";
import { useDialogA11y } from "@/hooks/useDialogA11y";
import { useAuthStore } from "@/store/authStore";

interface Props {
  task: Task;
  onClose: () => void;
}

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
  const fileRef = useRef<HTMLInputElement>(null);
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

  const handleAddFiles = (files: FileList | null) => {
    if (!files?.length) return;
    const added = Array.from(files).map((f) => ({
      id: crypto.randomUUID(),
      name: f.name,
      size: f.size,
    }));
    updateTask(task.id, { attachments: [...task.attachments, ...added] });
    showToast(`${added.length} file${added.length > 1 ? "s" : ""} attached`);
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

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 flex justify-end bg-black/60"
    >
      <motion.aside
        ref={panelRef}
        tabIndex={-1}
        initial={{ x: "100%" }}
        animate={{ x: 0 }}
        transition={{ type: "tween", duration: 0.2 }}
        onClick={(e) => e.stopPropagation()}
        className="outline-none h-full w-full max-w-lg border-l-2 border-line flex flex-col bg-card p-5 pb-[calc(1.25rem+env(safe-area-inset-bottom))] overflow-y-auto scrollbar-thin scrollbar-thumb-primary"
      >
        <div className="mb-4 border-b border-line pb-4 flex items-start justify-between gap-3">
          {editing ? (
            <h2 className="text-lg font-bold">Edit task</h2>
          ) : (
            <h2 className="text-lg font-extrabold">{task.title}</h2>
          )}
          <div className="flex gap-1">
            {!editing && (
              <button
                onClick={() => setEditing(true)}
                className="rounded-lg p-2.5 text-muted bg-elevated/40 hover:text-fg hover:bg-elevated"
              >
                <Pencil size={16} />
              </button>
            )}
            <button
              onClick={() => setConfirm(true)}
              className="rounded-lg p-2.5 bg-danger/10 text-danger/90 hover:bg-danger/15 hover:text-danger"
            >
              <Trash2 size={16} />
            </button>
            <button
              onClick={onClose}
              className="rounded-lg p-2.5 text-muted hover:text-fg hover:bg-elevated"
            >
              <X size={16} />
            </button>
          </div>
        </div>

        {editing ? (
          <TaskEditForm
            task={task}
            onSubmit={handleSave}
            onCancel={() => setEditing(false)}
          />
        ) : (
          <Card>
            <p className="text-sm">
              {task.description || "No description yet."}
            </p>
          </Card>
        )}

        <DetailsList task={task} />

        <section className="mt-6">
          <h3 className="mb-2 flex gap-2 items-center text-sm font-bold">
            <Users2 size={14} className="text-primary" strokeWidth={2.5} />
            Assignees
          </h3>
          <div className="flex flex-wrap gap-2">
            {members.map((u) => {
              const on = task.assigneeIds.includes(u.id);
              return (
                <button
                  key={u.id}
                  className={cn(
                    "flex items-center gap-2 rounded-full border px-2.5 py-1.5 text-xs font-semibold transition hover:-translate-y-0.5 active:scale-98",
                    on
                      ? "border-primary bg-primary/15 text-fg"
                      : "border-line text-muted hover:text-fg",
                  )}
                  onClick={() => toggleAssignee(u.id)}
                >
                  <Avatar name={u.name} color={u.avatarColor} size="sm" />{" "}
                  {u.name}
                </button>
              );
            })}
          </div>
        </section>

        <section className="mt-6">
          <div className="flex mb-2 items-center justify-between">
            <h3 className="flex gap-2 items-center text-sm font-bold">
              <FileText size={14} className="text-warning" strokeWidth={2.5} />
              Attachments ({task.attachments.length})
            </h3>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => fileRef.current?.click()}
              className="min-h-10 bg-line/70 text-xs text-warning"
            >
              <Paperclip size={14} /> Upload
            </Button>

            <input
              ref={fileRef}
              type="file"
              multiple
              hidden
              onChange={(e) => {
                handleAddFiles(e.target.files);
                e.target.value = "";
              }}
            />
          </div>

          <ul className="space-y-2">
            {task.attachments.map((a) => (
              <li
                key={a.id}
                className="flex items-center gap-2 rounded-xl bg-elevated px-3 py-2 text-sm"
              >
                <Paperclip size={14} className="text-warning" />
                <span className="flex-1 truncate">{a.name}</span>
                <span className="text-xs text-muted">
                  {calculateFileSize(a.size)}
                </span>
                <button
                  className="text-muted hover:text-danger"
                  onClick={() =>
                    updateTask(task.id, {
                      attachments: task.attachments.filter(
                        (x) => x.id !== a.id,
                      ),
                    })
                  }
                >
                  <X size={14} />
                </button>
              </li>
            ))}
          </ul>
        </section>

        <div className="mt-6">
          <CommentSection comments={task.comments} onAdd={handleAddComment} />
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
