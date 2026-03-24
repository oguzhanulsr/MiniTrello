"use client";

import { useState } from "react";
import { DragDropContext, type DropResult } from "@hello-pangea/dnd";
import KanbanColumn from "./KanbanColumn";
import {
  mockBoardData,
  type Board,
  type ColumnId,
} from "@/data/mockData";

export default function KanbanBoard() {
  const [board, setBoard] = useState<Board>(mockBoardData);

  const handleDragEnd = (result: DropResult) => {
    const { destination, source, draggableId } = result;

    if (!destination) return;

    if (
      destination.droppableId === source.droppableId &&
      destination.index === source.index
    ) {
      return;
    }

    setBoard((prev) => {
      const taskId = Number(draggableId);
      const tasks = [...prev.tasks];
      const taskIndex = tasks.findIndex((t) => t.id === taskId);

      if (taskIndex === -1) return prev;

      const task = tasks[taskIndex];
      const destColumnId = destination.droppableId as ColumnId;

      // Task'in kolon bilgisini güncelle
      const updatedTask = {
        ...task,
        status: destColumnId,
      };

      // Önce eski yerinden çıkar
      tasks.splice(taskIndex, 1);

      // Hedef kolondaki görevlerin mevcut sırasını bul
      const destTasks = tasks.filter((t) => t.status === destColumnId);

      let insertIndex = tasks.length;

      if (destTasks.length === 0) {
        // Kolonda hiç görev yoksa, dizinin sonuna ekle
        insertIndex = tasks.length;
      } else if (destination.index >= destTasks.length) {
        // Hedef index sonun ötesindeyse, kolondaki son görevin hemen sonrasına ekle
        const lastDestTaskId = destTasks[destTasks.length - 1]?.id;
        const lastDestIndex = tasks.findIndex((t) => t.id === lastDestTaskId);
        insertIndex = lastDestIndex === -1 ? tasks.length : lastDestIndex + 1;
      } else {
        // Kolondaki ilgili index'teki görevi bul ve onun öncesine ekle
        const targetTaskInDest = destTasks[destination.index];
        const targetIndex = tasks.findIndex(
          (t) => t.id === targetTaskInDest.id,
        );
        insertIndex = targetIndex === -1 ? tasks.length : targetIndex;
      }

      tasks.splice(insertIndex, 0, updatedTask);

      return {
        ...prev,
        tasks,
      };
    });
  };

  return (
    <DragDropContext onDragEnd={handleDragEnd}>
      <main className="flex flex-1 flex-col overflow-hidden px-4 pb-6 pt-4 sm:px-6 sm:pt-6">
        <div className="mb-4 flex items-center justify-between">
          <div>
            <h1 className="text-lg font-semibold text-slate-50 sm:text-xl">
              {board.title}
            </h1>
            {board.description ? (
              <p className="mt-1 text-xs text-slate-400 sm:text-sm">
                {board.description}
              </p>
            ) : null}
          </div>
          <span className="hidden rounded-full border border-slate-800 bg-slate-900 px-3 py-1 text-xs text-slate-300 sm:inline-flex">
            Taslak pano · yalnızca ön yüz
          </span>
        </div>

        <div className="flex flex-1 flex-col gap-4 overflow-x-auto pb-2 pt-1 sm:flex-row sm:items-start">
          <div className="flex gap-4 sm:flex-row">
            {board.columns.map((column) => {
              const columnTasks = board.tasks.filter(
                (task) => task.status === column.id,
              );
              return (
                <KanbanColumn
                  key={column.id}
                  id={column.id}
                  title={column.title}
                  accentColor={column.accentColor}
                  tasks={columnTasks}
                  taskCount={columnTasks.length}
                />
              );
            })}
          </div>
        </div>
      </main>
    </DragDropContext>
  );
}

