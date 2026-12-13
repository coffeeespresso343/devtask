import { TaskCard } from "@/components/projects/TaskCard";
import TaskDetailsHost from "@/components/tasks/TaskDetailsHost";
import EmptyState from "@/components/ui/EmptyState";
import { cn } from "@/lib/cn";
import { useDataStore } from "@/store/dataStore";
import type { Task } from "@/types";
import {
  addMonths,
  eachDayOfInterval,
  endOfMonth,
  endOfWeek,
  format,
  isSameMonth,
  isToday,
  startOfMonth,
  startOfWeek,
  subMonths,
} from "date-fns";
import { Calendar, ChevronLeft, ChevronRight, ListX } from "lucide-react";
import { useMemo, useRef, useState } from "react";
import { useSearchParams } from "react-router-dom";

const DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const KEY = "yyyy-MM-dd";
const dot = { high: "bg-danger", medium: "bg-warning", low: "bg-success" };

const CalendarPage = () => {
  const [, setParams] = useSearchParams();
  const tasks = useDataStore((s) => s.tasks);
  const [month, setMonth] = useState(() => startOfMonth(new Date()));
  const [selected, setSelected] = useState(() => format(new Date(), KEY));
  const refDiv = useRef<HTMLDivElement>(null);

  const days = useMemo(
    () =>
      eachDayOfInterval({
        start: startOfWeek(month),
        end: endOfWeek(endOfMonth(month)),
      }),
    [month],
  );

  const byDay = useMemo(() => {
    const map = new Map<string, Task[]>();

    for (const task of tasks) {
      if (!task.dueDate) continue;
      map.set(task.dueDate, [...(map.get(task.dueDate) ?? []), task]);
    }

    return map;
  }, [tasks]);

  const selectedDayTasks = byDay.get(selected) ?? [];
  const openTask = (id: string) =>
    setParams((p) => {
      p.set("task", id);
      return p;
    });

  const updateScroll = () =>
    refDiv.current?.scrollIntoView({ behavior: "smooth", block: "start" });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <span className="h-12 w-12 flex items-center justify-center rounded-xl bg-bg-2 p-2">
            <Calendar size={26} className="text-info" />
          </span>
          <h2 className="hidden lg:block text-2xl font-extrabold">Calendar</h2>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setMonth((m) => subMonths(m, 1))}
            className="rounded-xl bg-elevated p-2 active:scale-97"
          >
            <ChevronLeft size={18} />
          </button>
          <span className="w-28 sm:w-32 text-center font-semibold text-sm">
            {format(month, "MMMM yyyy")}
          </span>
          <button
            onClick={() => setMonth((m) => addMonths(m, 1))}
            className="rounded-xl bg-elevated p-2 active:scale-97"
          >
            <ChevronRight size={18} />
          </button>
          <button
            onClick={() => {
              setMonth(startOfMonth(new Date()));
              setSelected(format(new Date(), KEY));
              updateScroll();
            }}
            className="rounded-xl text-sm font-semibold px-3 py-2 bg-elevated p-2 active:scale-97"
          >
            Today
          </button>
        </div>
      </div>

      {/* Calendar */}
      <div className="bg-card rounded-card border border-line overflow-hidden">
        <div className="grid grid-cols-7 border-b border-line text-xs text-muted text-center">
          {DAYS.map((d) => (
            <div key={d} className="py-2 lg:py-4">
              {d}
            </div>
          ))}
        </div>
        <div className="grid grid-cols-7">
          {days.map((day) => {
            const key = format(day, KEY);
            const list = byDay.get(key) ?? [];

            return (
              <button
                key={key}
                onClick={() => {
                  setSelected(key);
                  updateScroll();
                }}
                className={cn(
                  "flex min-h-14 flex-col items-center text-left gap-1 hover:bg-elevated p-1.5 border-r border-b border-line",
                  "lg:p-2 lg:items-start lg:min-h-24 active:scale-97",
                  !isSameMonth(day, month) && "opacity-40",
                  selected === key && "bg-info/10 ring-1 ring-info",
                )}
              >
                <span
                  className={cn(
                    "flex size-6 items-center justify-center rounded-full text-muted text-xs font-semibold",
                    isToday(day) && "bg-info text-white",
                  )}
                >
                  {format(day, "d")}
                </span>
                <span className="flex gap-0.5 lg:hidden">
                  {list.slice(0, 3).map((l) => (
                    <span
                      key={l.id}
                      className={`size-1.5 rounded-full ${dot[l.priority]}`}
                    />
                  ))}
                </span>

                <span className="hidden lg:block w-full space-y-0.5">
                  {list.slice(0, 2).map((l) => (
                    <span
                      key={l.id}
                      className="block rounded truncate text-[11px] px-1.5 py-0.5 bg-elevated"
                    >
                      {l.title}
                    </span>
                  ))}

                  {list.length > 2 && (
                    <span className="text-muted text-[11px] block">
                      +{list.length - 2} more
                    </span>
                  )}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Tasks */}
      <section ref={refDiv} className="scroll-mt-24">
        <h2 className="font-bold mb-3">
          {format(new Date(`${selected}T00:00:00`), "EEEE, MMMM d")}
        </h2>

        {selectedDayTasks.length === 0 ? (
          <EmptyState
            icon={ListX}
            title="Empty tasks!"
            message="Nothing due on this day"
          />
        ) : (
          <ul className="grid grid-cols-1 lg:grid-cols-2 gap-2">
            {selectedDayTasks.map((t) => (
              <li key={t.id} onClick={() => openTask(t.id)}>
                <TaskCard key={t.id} task={t} />
              </li>
            ))}
          </ul>
        )}
      </section>

      <TaskDetailsHost />
    </div>
  );
};

export default CalendarPage;
