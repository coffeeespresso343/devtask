import { COLUMNS } from "@/lib/constants";
import type { Task, TaskStatus } from "@/types";
import {
  DndContext,
  DragOverlay,
  KeyboardSensor,
  PointerSensor,
  TouchSensor,
  useSensor,
  useSensors,
  type DragEndEvent,
  type DragStartEvent,
} from "@dnd-kit/core";
import KanbanColumn from "./KanbanColumn";
import { useDataStore } from "@/store/dataStore";
import { useState } from "react";
import { useToastStore } from "@/store/toastStore";
import { TaskCard } from "./TaskCard";

interface Props {
  tasks: Task[];
  onAdd: (status: TaskStatus) => void;
  onOpen: (id: string) => void;
}

const KanbanBoard = ({ tasks, onAdd, onOpen }: Props) => {
  const moveTask = useDataStore((s) => s.moveTask);

  const [activeId, setActiveId] = useState<string | null>(null);
  const showToast = useToastStore((s) => s.showToast);

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 6 } }),
    useSensor(TouchSensor, {
      activationConstraint: { delay: 200, tolerance: 6 },
    }),
    useSensor(KeyboardSensor),
  );

  const active = tasks.find((t) => t.status === activeId);

  const onDragStart = (e: DragStartEvent) => setActiveId(String(e.active.id));

  const onDragEnd = (e: DragEndEvent) => {
    setActiveId(null);
    const target = COLUMNS.find((c) => c.id === e.over?.id);
    const task = tasks.find((t) => t.id === e.active.id);

    if (target && task && task.status !== target.id) {
      moveTask(task.id, target.id);
      showToast(`Move to ${target.title}`, "info");
    }
  };

  return (
    <DndContext
      sensors={sensors}
      onDragStart={onDragStart}
      onDragEnd={onDragEnd}
      onDragCancel={() => setActiveId(null)}
    >
      <div className="flex snap-x gap-4 overflow-x-auto scrollbar-thin scrollbar-thumb-primary pb-2 [mask-image:linear-gradient(to_right,#000_calc(100%-32px),transparent)] lg:[mask-image:none]">
        {COLUMNS.map((c) => (
          <KanbanColumn
            key={c.id}
            id={c.id}
            title={c.title}
            tasks={tasks.filter((t) => t.status === c.id)}
            onAdd={onAdd}
            onOpen={onOpen}
          />
        ))}
      </div>

      <DragOverlay>
        {active ? <TaskCard task={active} dragging={true} /> : null}
      </DragOverlay>
    </DndContext>
  );
};

export default KanbanBoard;
