import { useDataStore } from "@/store/dataStore";
import { useNotificationStore } from "@/store/notificationStore";
import { useSettingsStore } from "@/store/settingsStore";
import { isOverDue } from "@/utils/tasks";
import { isToday, isTomorrow, parseISO } from "date-fns";
import { useMemo } from "react";

export interface AppNotifications {
  id: string;
  taskId: string;
  projectId: string;
  text: string;
  tone: "danger" | "warning";
}

export function useNotifications() {
  const tasks = useDataStore((s) => s.tasks);
  const readIds = useNotificationStore((s) => s.readIds);
  const markRead = useNotificationStore((s) => s.markRead);
  const markAll = useNotificationStore((s) => s.markAll);
  const enable = useSettingsStore((s) => s.dueReminders);

  const items = useMemo(() => {
    if (!enable) return [];
    const list: AppNotifications[] = [];

    for (const t of tasks) {
      if (t.status === "done" || !t.dueDate) continue;
      const base = { taskId: t.id, projectId: t.projectId };

      if (isOverDue(t)) {
        list.push({
          ...base,
          id: `overdue-${t.id}-${t.dueDate}`,
          text: `"${t.title}" is overdue`,
          tone: "danger",
        });
      } else {
        const due = parseISO(t.dueDate);
        if (isToday(due) || isTomorrow(due)) {
          list.push({
            ...base,
            id: `due-${t.id}-${t.dueDate}`,
            text: `"${t.title}" is due ${isToday(due) ? "today" : "tomorrow"}`,
            tone: "warning",
          });
        }
      }
    }

    return list.sort((a, b) =>
      a.tone === b.tone ? 0 : a.tone === "danger" ? -1 : 1,
    );
  }, [tasks, enable]);

  const unreadCount = items.filter((n) => !readIds.includes(n.id)).length;

  return {
    items,
    readIds,
    unreadCount,
    markRead,
    markAllRead: () => markAll(items.map((n) => n.id)),
  };
}
