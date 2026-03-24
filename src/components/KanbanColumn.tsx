"use client";

import { Droppable } from "@hello-pangea/dnd";
import TaskCard from "./TaskCard";
import type { Task, ColumnId } from "@/data/mockData";

type ColumnProps = {
  id: ColumnId;
  title: string;
  accentColor: string;
  tasks: Task[];
  /** Görev sayısı (üst bileşenden gelir, sayaç her zaman güncel kalsın diye) */
  taskCount: number;
};

export default function KanbanColumn({
  id,
  title,
  accentColor,
  tasks,
  taskCount,
}: ColumnProps) {
  return (
    <Droppable droppableId={id}>
      {(provided, snapshot) => (
        <section
          ref={provided.innerRef}
          {...provided.droppableProps}
          className={`flex min-h-[260px] w-full flex-col rounded-2xl border border-slate-800/80 bg-slate-900/80 p-4 shadow-lg shadow-black/40 sm:w-80 ${
            snapshot.isDraggingOver ? "border-indigo-500/70 bg-slate-900" : ""
          }`}
        >
          <div className="mb-3 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span
                className="h-2.5 w-2.5 rounded-full"
                style={{ backgroundColor: accentColor }}
              />
              <h2 className="text-sm font-semibold text-slate-100">{title}</h2>
            </div>
            <span className="rounded-full bg-slate-800/90 px-2 py-0.5 text-xs text-slate-300">
              {taskCount} görev
            </span>
          </div>

          <div className="space-y-3">
            {tasks.map((task, index) => (
              <TaskCard key={task.id} task={task} index={index} />
            ))}

            {taskCount === 0 ? (
              <div className="flex flex-1 items-center justify-center rounded-xl border border-dashed border-slate-800/80 bg-slate-900/40 p-3 text-xs text-slate-500">
                Henüz görev yok. İlkini ekle!
              </div>
            ) : null}

            {provided.placeholder}
          </div>
        </section>
      )}
    </Droppable>
  );
}


