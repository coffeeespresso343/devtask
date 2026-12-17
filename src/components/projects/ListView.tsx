import { getUser } from "@/data/seed";
import { cn } from "@/lib/cn";
import {
  COLUMNS,
  PRIORITY_OPTIONS,
  TASK_STATUS_OPTIONS,
} from "@/lib/constants";
import { useDataStore } from "@/store/dataStore";
import { useToastStore } from "@/store/toastStore";
import type { Priority, Task, TaskStatus } from "@/types";
import EmptyState from "../ui/EmptyState";
import { ListX } from "lucide-react";
import { PriorityBadge } from "../ui/Badge";
import Avatar from "../ui/Avatar";
import DueDate from "../ui/DueDate";

interface Props {
  tasks: Task[];
  onOpen: (taskId: string) => void;
}

const TASK_HEADERS = [
  "#",
  "Task",
  "Status",
  "Priority",
  "Assignee",
  "Due",
  "Created at",
];

const sel =
  "w-full rounded-lg border border-line bg-bg-2 px-2 py-1 text-xs min-w-0 sm:text-sm";

const ListView = ({ tasks, onOpen }: Props) => {
  const updateTask = useDataStore((s) => s.updateTask);
  const showToast = useToastStore((s) => s.showToast);

  const statusSelect = (t: Task) => (
    <select
      value={t.status}
      onChange={(e) =>
        updateTask(t.id, { status: e.target.value as TaskStatus })
      }
      className={sel}
    >
      {TASK_STATUS_OPTIONS.map((o) => (
        <option key={o.value} value={o.value}>
          {o.label}
        </option>
      ))}
    </select>
  );

  const prioritySelect = (t: Task) => (
    <select
      value={t.priority}
      onChange={(e) =>
        updateTask(t.id, { priority: e.target.value as Priority })
      }
      className={sel}
    >
      {PRIORITY_OPTIONS.map((o) => (
        <option key={o.value} value={o.value}>
          {o.label}
        </option>
      ))}
    </select>
  );

  if (tasks.length === 0)
    return (
      <EmptyState
        icon={ListX}
        title="No tasks to show"
        message="Your added task will be drop here."
      />
    );

  return (
    <>
      <div className="space-y-3 md:hidden">
        {tasks.map((t) => {
          return (
            <div
              key={t.id}
              className="rounded-card border border-line bg-card p-4"
            >
              <div className="relative">
                <div className="flex items-start justify-between gap-3">
                  {onOpen ? (
                    <button
                      onClick={() => onOpen(t.id)}
                      className={cn(
                        "min-w-0 break-words text-left text-sm font-semibold hover:text-primary",
                        "after:absolute after:inset-0 after:content['']",
                      )}
                    >
                      {t.title}
                    </button>
                  ) : (
                    <p className="text-sm font-semibold">{t.title}</p>
                  )}

                  <PriorityBadge priority={t.priority} />
                </div>

                <div className="mt-2 flex items-center justify-between gap-2">
                  <div className="flex -space-x-1.5">
                    {t.assigneeIds.slice(0, 3).map((id) => {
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
                    {t.assigneeIds.length > 3 && (
                      <span className="flex size-6 items-center justify-center rounded-full bg-elevated text-[10px] font-bold ring-2 ring-elevated">
                        +{t.assigneeIds.length - 3}
                      </span>
                    )}
                  </div>

                  {t.dueDate ? (
                    <DueDate date={t.dueDate} showHint showIcon="yes" />
                  ) : (
                    <span className="-mt-1 font-semibold text-muted">-</span>
                  )}
                </div>
              </div>

              <div className="mt-3 flex gap-2">
                {statusSelect(t)}
                {prioritySelect(t)}
              </div>
            </div>
          );
        })}
      </div>

      <div
        className={cn(
          "bg-card pb-4 overflow-x-auto scrollbar-thin scrollbar-thumb-primary rounded-card border border-line",
          "hidden md:block",
        )}
      >
        <table className="w-full min-w-160 table-fixed text-left text-sm">
          <colgroup>
            <col className="w-12" />
            <col className="w-50" />
            <col className="w-40" />
            <col className="w-32" />
            <col className="w-50" />
            <col className="w-32" />
            <col className="w-32" />
          </colgroup>

          <thead className="text-xs border-b border-line tracking-wide text-muted bg-elevated">
            <tr className="divide-x divide-line">
              {TASK_HEADERS.map((h) => (
                <th
                  key={h}
                  scope="col"
                  className="whitespace-nowrap px-4 py-3.5 font-semibold"
                >
                  {h}
                </th>
              ))}
            </tr>
          </thead>

          <tbody className="divide-y divide-line">
            {tasks.map((t, i) => {
              // const assignees = t.assigneeIds
              //   .map((id) => getUser(id)?.name.split(" "))
              //   .filter(Boolean)
              //   .join(", ");

              const assignees = t.assigneeIds
                .map((id) => getUser(id)?.name)
                .filter(Boolean)
                .join(", ");

              return (
                <tr
                  key={t.id}
                  className={`divide-x divide-line transition-colors hover:bg-primary/8 ${
                    i % 2 === 0 && "bg-elevated/40"
                  }`}
                >
                  <td className="px-2 py-3 text-muted text-center text-xs font-semibold">
                    {i + 1}
                  </td>

                  <td className="px-4 py-3">
                    <button
                      onClick={() => onOpen(t.id)}
                      className="block w-full truncate font-semibold text-left cursor-pointer hover:text-primary "
                    >
                      {t.title}
                    </button>
                  </td>

                  <td className="px-4 py-3">
                    <select
                      value={t.status}
                      onChange={(e) => {
                        updateTask(t.id, {
                          status: e.target.value as TaskStatus,
                        });
                        showToast(`Task status updated`);
                      }}
                      className={sel}
                    >
                      {COLUMNS.map((c) => (
                        <option key={c.id} value={c.id}>
                          {c.title}
                        </option>
                      ))}
                    </select>
                  </td>

                  <td className="px-4 py-3">
                    <select
                      value={t.priority}
                      onChange={(e) => {
                        updateTask(t.id, {
                          priority: e.target.value as Priority,
                        });
                        showToast(`Task priority updated`);
                      }}
                      className={sel}
                    >
                      {PRIORITY_OPTIONS.map((p) => (
                        <option key={p.value} value={p.value}>
                          {p.label}
                        </option>
                      ))}
                    </select>
                  </td>

                  <td
                    onClick={() => onOpen(t.id)}
                    className="truncate px-4 py-3 text-muted"
                  >
                    {assignees || "-"}
                  </td>

                  <td
                    onClick={() => onOpen(t.id)}
                    className="px-4 py-3 whitespace-nowrap text-muted"
                  >
                    {t.dueDate ? (
                      <DueDate date={t.dueDate} decorateLabel />
                    ) : (
                      "-"
                    )}
                  </td>
                  <td
                    onClick={() => onOpen(t.id)}
                    className="px-4 py-3 whitespace-nowrap text-muted"
                  >
                    {t.createdAt ? <DueDate date={t.createdAt} /> : "-"}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </>
  );
};

export default ListView;
