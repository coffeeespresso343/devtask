import { useDialogA11y } from "@/hooks/useDialogA11y";
import { cn } from "@/lib/cn";
import { useDataStore } from "@/store/dataStore";
import {
  ArrowUpRightFromSquare,
  FolderKanban,
  ListTodo,
  Search,
  SearchX,
} from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { createPortal } from "react-dom";
import { useNavigate } from "react-router-dom";

interface Result {
  id: string;
  label: string;
  hint: string;
  to: string;
  kind: "project" | "task";
}

const CommandPalette = ({ onClose }: { onClose: () => void }) => {
  const ref = useDialogA11y<HTMLDivElement>(true);
  const navigate = useNavigate();
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const { projects, tasks } = useDataStore();

  const results = useMemo<Result[]>(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    const names = new Map(projects.map((p) => [p.id, p.name]));

    const ps = projects
      .filter((p) => p.name.toLowerCase().includes(q))
      .slice(0, 3)
      .map<Result>((p) => ({
        id: `p-${p.id}`,
        label: p.name,
        hint: "Project",
        to: `/projects/${p.id}`,
        kind: "project",
      }));

    const ts = tasks
      .filter(
        (t) =>
          t.title.toLowerCase().includes(q) ||
          t.category.toLowerCase().includes(q),
      )
      .slice(0, 6)
      .map<Result>((t) => ({
        id: `t-${t.id}`,
        label: t.title,
        hint: names.get(t.projectId) ?? "Task",
        to: `/projects/${t.projectId}?task=${t.id}`,
        kind: "task",
      }));

    return [...ps, ...ts];
  }, [query, projects, tasks]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);

    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  const go = (r: Result | undefined) => {
    if (!r) return;
    onClose();
    navigate(r.to);
  };

  const onInputKey = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActive((i) => Math.min(i + 1, results.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((i) => Math.max(i - 1, 0));
    } else if (e.key === "Enter") {
      e.preventDefault();
      go(results[active]);
    }
  };

  return createPortal(
    <div
      onClick={onClose}
      className="fixed inset-0 z-[55] flex items-start justify-center bg-black/60 p-4 pt-[12dvh]"
    >
      <div
        ref={ref}
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-lg overflow-hidden rounded-card border border-line bg-card shadow-2xl outline-none"
      >
        <div className="flex items-center gap-2 border-b border-line px-4 py-2">
          <Search size={18} className="text-muted" />
          <input
            tabIndex={-1}
            value={query}
            onKeyDown={onInputKey}
            onChange={(e) => {
              setQuery(e.target.value);
              setActive(0);
            }}
            placeholder="Search tasks, projects..."
            className="min-h-12 w-full rounded-xl bg-transparent text-fg outline-none placeholder:text-muted"
          />
        </div>

        <ul className="space-y-3 max-h-[50dvh] overflow-y-auto no-scrollbar p-2">
          {results.map((r, i) => (
            <li key={r.id} id={`opt-${r.id}`}>
              <button
                type="button"
                tabIndex={-1}
                onMouseEnter={() => setActive(i)}
                onClick={() => go(r)}
                className={cn(
                  "flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm",
                  i === active && "bg-elevated",
                  "group",
                )}
              >
                {r.kind === "project" ? (
                  <FolderKanban size={16} className="text-accent" />
                ) : (
                  <ListTodo size={16} className="text-info" />
                )}
                <span className="min-w-0 flex-1 truncate font-semibold">
                  {r.label}
                </span>
                <span className="shrink-0 text-xs text-muted">{r.hint}</span>
                <span>
                  <ArrowUpRightFromSquare
                    size={12}
                    className="text-muted opacity-60 group-hover:opacity-100"
                  />
                </span>
              </button>
            </li>
          ))}
          {query.trim() && results.length === 0 && (
            <div className="px-4 py-5 flex flex-col items-center gap-2 text-muted">
              <span className="p-2 bg-elevated rounded-lg">
                <SearchX size={18} />
              </span>
              <p className="text-sm">No results match</p>
            </div>
          )}
          {!query.trim() && (
            <p className="px-4 py-5 text-center text-sm text-muted">
              Type to search projects and tasks.
            </p>
          )}
        </ul>
      </div>
    </div>,
    document.body,
  );
};

export default CommandPalette;
