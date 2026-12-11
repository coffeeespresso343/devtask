import { getUser } from "@/data/seed";
import { cn } from "@/lib/cn";
import { COLUMNS, PRIORITY_OPTIONS } from "@/lib/constants";
import { useDataStore } from "@/store/dataStore";
import { useToastStore } from "@/store/toastStore";
import type { Priority, Task, TaskStatus } from "@/types";
import { formatDate } from "@/utils/date";
import EmptyState from "../ui/EmptyState";
import { ListX } from "lucide-react";

interface Props {
  tasks: Task[];
  onOpen: (taskId: string) => void;
}

const TASK_HEADERS = ["#", "Task", "Status", "Priority", "Assignee", "Due"];

const sel =
  "w-full rounded-lg border border-line bg-bg-2 px-2 py-1 text-xs min-w-0 sm:text-sm";

const ListView = ({ tasks, onOpen }: Props) => {
  const updateTask = useDataStore((s) => s.updateTask);
  const showToast = useToastStore((s) => s.showToast);

  if (tasks.length === 0)
    return (
      <EmptyState
        icon={ListX}
        title="No tasks to show"
        message="Your added task will be drop here."
      />
    );

  return (
    <div
      className={cn(
        "bg-card pb-4 overflow-x-auto scrollbar-thin scrollbar-thumb-primary rounded-card border border-line",
        "[mask-image:linear-gradient(to_right,#000_calc(100%-32px),transparent)] lg:[mask-image:none]",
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
                  {t.dueDate ? formatDate(t.dueDate) : "-"}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
};

export default ListView;
