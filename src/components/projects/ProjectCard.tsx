import { getUser } from "@/data/seed";
import type { Project, ProjectStatus } from "@/types";
import { Link } from "react-router-dom";
import Avatar from "../ui/Avatar";
import { Calendar, MoreHorizontal, Pencil, Trash2 } from "lucide-react";
import { formatDate } from "@/utils/date";

const statusTone: Record<ProjectStatus, string> = {
  active: "bg-success/15 text-success",
  "on-hold": "bg-warning/15 text-warning",
  completed: "bg-info/15 text-info",
};

interface ProjectCardProps {
  project: Project;
  progress: number;
  taskCount: number;
  onEdit: () => void;
  onDelete: () => void;
}

const ProjectCard = ({
  project,
  progress,
  taskCount,
  onEdit,
  onDelete,
}: ProjectCardProps) => {
  return (
    <article className="min-w-[85%] snap-start rounded-card border border-line bg-card p-5 transition hover:border-primary/40 hover:shadow-glow lg:min-w-0">
      <div className="flex items-start justify-between gap-2">
        <Link
          to={`/projects/${project.id}`}
          className="text-lg font-bold underline underline-offset-2 hover:text-primary"
        >
          {project.name}
        </Link>
        <span
          className={`rounded-full px-2.5 py-0.5 text-xs font-semibold capitalize ${statusTone[project.status]}`}
        >
          {project.status?.replace("-", " ")}
        </span>
      </div>

      <p className="mt-1 line-clamp-2 min-h-10 text-sm text-muted">
        {project.description}
      </p>
      <div className="mt-4">
        <div className="mb-1 flex justify-between text-xs text-muted">
          <span>{taskCount} tasks</span>
          <span>{progress}%</span>
        </div>
        <div className="h-1.5 rounded-full bg-elevated">
          <div
            className="h-full rounded-full bg-linear-to-r from-primary to-secondary"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      <div className="mt-4 flex items-center justify-between">
        <div className="flex -space-x-2">
          {project.memberIds.map((id) => {
            const u = getUser(id);
            return u ? (
              <Avatar
                key={u.id}
                name={u.name}
                color={u.avatarColor}
                size="sm"
                className="ring-2 ring-card"
              />
            ) : null;
          })}
          {project.memberIds.length > 3 && (
            <span className="flex size-6 items-center justify-center rounded-full bg-elevated text-[10px] font-bold ring-2 ring-card">
              +{project.memberIds.length - 3}
            </span>
          )}
        </div>

        <div className="flex items-center gap-1 text-xs text-muted">
          {project.dueDate && (
            <>
              <Calendar size={12} /> {formatDate(project.dueDate)}
            </>
          )}
          <button
            type="button"
            onClick={onEdit}
            title="Edit Project"
            className="ml-2 rounded-lg p-1.5 hover:bg-elevated hover:text-fg transition active:scale-95"
          >
            <Pencil size={14} />
          </button>

          <button
            type="button"
            onClick={onDelete}
            title="Delete Project"
            className="rounded-lg p-1.5 hover:bg-danger/15 hover:text-danger transition active:scale-95"
          >
            <Trash2 size={14} />
          </button>

          <Link
            to={`/projects/${project.id}`}
            className="rounded-lg p-1.5 hover:bg-elevated hover:text-fg transition active:scale-95"
          >
            <MoreHorizontal size={14} />
          </Link>
        </div>
      </div>
    </article>
  );
};

export default ProjectCard;
