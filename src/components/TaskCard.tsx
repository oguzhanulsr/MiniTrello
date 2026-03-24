"use client";

import { Draggable } from "@hello-pangea/dnd";
import type { Task } from "@/data/mockData";

type TaskCardProps = {
  task: Task;
  index: number;
};

export default function TaskCard({ task, index }: TaskCardProps) {
  return (
    <Draggable draggableId={task.id.toString()} index={index}>
      {(provided, snapshot) => (
        <article
          ref={provided.innerRef}
          {...provided.draggableProps}
          {...provided.dragHandleProps}
          className={`group rounded-xl border border-slate-800/80 bg-slate-900/90 p-3 text-sm text-slate-100 shadow-md shadow-black/40 transition hover:-translate-y-0.5 hover:border-indigo-500/70 hover:shadow-indigo-500/40 ${
            snapshot.isDragging ? "ring-2 ring-indigo-500/80" : ""
          }`}
          style={provided.draggableProps.style}
        >
          <div className="mb-1 flex items-center justify-between gap-2">
            <h3 className="text-xs font-semibold uppercase tracking-wide text-slate-200">
              {task.title}
            </h3>
            {task.tag ? (
              <span className="rounded-full bg-indigo-500/15 px-2 py-0.5 text-[10px] font-medium text-indigo-300 ring-1 ring-indigo-500/40">
                {task.tag}
              </span>
            ) : null}
          </div>
          {task.description ? (
            <p className="text-xs leading-relaxed text-slate-400">
              {task.description}
            </p>
          ) : null}
        </article>
      )}
    </Draggable>
  );
}

