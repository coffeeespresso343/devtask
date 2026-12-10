import { getUser } from "@/data/seed";
import type { Project } from "@/types";
import {
  Calendar,
  ChevronRight,
  MoreHorizontal,
  Plus,
  Settings,
  Trash2,
} from "lucide-react";
import { Link } from "react-router-dom";
import Avatar from "../ui/Avatar";
import { formatDate } from "@/utils/date";
import { Button } from "../ui/Button";
import { ProjectStatusBadge } from "../ui/Badge";
import { useEffect, useRef, useState } from "react";

interface Props {
  project: Project;
  onNewTask: () => void;
  onSettings: () => void;
  onDelete: () => void;
}

const ProjectHeader = ({ project, onNewTask, onSettings, onDelete }: Props) => {
  const [expanded, setExpanded] = useState(false);
  const [open, setOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;

    const onDown = (e: MouseEvent) => {
      if (!menuRef.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);

    document.addEventListener("mousedown", onDown);
    window.addEventListener("keydown", onKey);

    return () => {
      document.removeEventListener("mousedown", onDown);
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const longDescription = project.description.length > 120;

  return (
    <header className="space-y-3 border-b border-line pb-4">
      <nav
        aria-label="Breadcrumb"
        className="flex min-w-0 items-center gap-1 text-xs text-muted"
      >
        <Link to="/projects" className="shrink-0 hover:text-fg">
          Projects
        </Link>
        <ChevronRight size={12} className="shrink-0" />
        <span className="truncate text-fg" title={project.name}>
          {project.name}
        </span>
      </nav>

      <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <h1 className="min-w-0 break-words text-xl font-extrabold sm:text-2xl">
              {project.name}
            </h1>
            <ProjectStatusBadge status={project.status} />
          </div>
          {project.description && (
            <>
              <p
                className={`mt-1 break-words text-sm text-muted ${expanded ? "" : "line-clamp-2"}`}
              >
                {project.description}
              </p>
              {longDescription && (
                <button
                  onClick={() => setExpanded((e) => !e)}
                  aria-expanded={expanded}
                  className="mt-1 text-xs font-semibold text-primary hover:underline"
                >
                  {expanded ? "Show less" : "Show more"}
                </button>
              )}
            </>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-x-4 gap-y-3 lg:shrink-0 justify-between lg:justify-end">
          <div className="flex items-center gap-3">
            <div className="flex -space-x-2">
              {project.memberIds.slice(0, 4).map((id) => {
                const u = getUser(id);
                return u ? (
                  <Avatar
                    key={id}
                    name={u.name}
                    color={u.avatarColor}
                    size="sm"
                    className="ring-2 ring-bg"
                  />
                ) : null;
              })}
              {project.memberIds.length > 4 && (
                <span className="flex size-6 items-center justify-center rounded-full bg-elevated text-[10px] font-bold ring-2 ring-bg">
                  +{project.memberIds.length - 4}
                </span>
              )}
            </div>
            {project.dueDate && (
              <span className="flex items-center gap-1 whitespace-nowrap text-xs text-muted">
                <Calendar size={14} /> Due {formatDate(project.dueDate)}
              </span>
            )}
          </div>

          <div className="flex items-center gap-2">
            <Button onClick={onNewTask}>
              <Plus size={16} /> New Task
            </Button>
            <div ref={menuRef} className="relative">
              <button
                aria-label="More actions"
                aria-haspopup="menu"
                aria-expanded={open}
                onClick={() => setOpen((o) => !o)}
                className="rounded-xl bg-elevated p-3 hover:bg-line"
              >
                <MoreHorizontal size={18} />
              </button>
              {open && (
                <div
                  role="menu"
                  className="absolute right-0 z-20 mt-2 w-44 rounded-card border border-line bg-card p-2 text-sm shadow-xl"
                >
                  <button
                    role="menuitem"
                    className="w-full flex items-center gap-2 rounded-lg px-3 py-2 text-left cursor-pointer hover:bg-elevated"
                    onClick={() => {
                      setOpen(false);
                      onSettings();
                    }}
                  >
                    <Settings size={14} />
                    Project settings
                  </button>
                  <button
                    role="menuitem"
                    className="w-full flex items-center gap-2 rounded-lg px-3 py-2 text-left text-danger cursor-pointer hover:bg-danger/15"
                    onClick={() => {
                      setOpen(false);
                      onDelete();
                    }}
                  >
                    <Trash2 size={14} />
                    Delete project
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default ProjectHeader;
