'use client';

import { useState } from 'react';
import { Task } from '@/lib/types';
import { TASK_PRIORITIES } from '@/lib/constants';
import { Clock, Flag, User } from 'lucide-react';
import { formatDuration } from '@/lib/utils';

interface KanbanBoardProps {
  tasks: Task[];
  onTaskUpdate: (taskId: string, updates: Partial<Task>) => void;
  onTaskClick: (task: Task) => void;
}

const columns = [
  { id: 'todo', title: 'To Do', color: 'border-gray-400' },
  { id: 'in-progress', title: 'In Progress', color: 'border-yellow-400' },
  { id: 'completed', title: 'Completed', color: 'border-green-400' },
] as const;

export function KanbanBoard({ tasks, onTaskUpdate, onTaskClick }: KanbanBoardProps) {
  const [draggedTask, setDraggedTask] = useState<Task | null>(null);

  const handleDragStart = (task: Task) => {
    setDraggedTask(task);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const handleDrop = (e: React.DragEvent, status: Task['status']) => {
    e.preventDefault();
    if (draggedTask && draggedTask.status !== status) {
      onTaskUpdate(draggedTask.taskId, { status });
    }
    setDraggedTask(null);
  };

  const getTasksByStatus = (status: Task['status']) => {
    return tasks.filter(task => task.status === status);
  };

  return (
    <div className="flex gap-6 overflow-x-auto pb-4">
      {columns.map((column) => (
        <div
          key={column.id}
          className={`kanban-column border-t-4 ${column.color}`}
          onDragOver={handleDragOver}
          onDrop={(e) => handleDrop(e, column.id)}
        >
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-lg">{column.title}</h3>
            <span className="bg-surface px-2 py-1 rounded-full text-sm">
              {getTasksByStatus(column.id).length}
            </span>
          </div>

          <div className="space-y-3">
            {getTasksByStatus(column.id).map((task) => (
              <div
                key={task.taskId}
                className="task-card"
                draggable
                onDragStart={() => handleDragStart(task)}
                onClick={() => onTaskClick(task)}
              >
                <div className="flex items-start justify-between mb-2">
                  <h4 className="font-medium text-sm line-clamp-2">{task.title}</h4>
                  <div className={`w-2 h-2 rounded-full ${TASK_PRIORITIES[task.priority].bg}`} />
                </div>
                
                <p className="text-xs text-muted mb-3 line-clamp-2">{task.description}</p>
                
                <div className="flex items-center justify-between text-xs text-muted">
                  <div className="flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    <span>{formatDuration(task.estimatedMinutes)}</span>
                  </div>
                  
                  <div className="flex items-center gap-2">
                    <div className={`flex items-center gap-1 ${TASK_PRIORITIES[task.priority].color}`}>
                      <Flag className="w-3 h-3" />
                      <span className="capitalize">{task.priority}</span>
                    </div>
                    
                    {task.assignedToUserId && (
                      <div className="flex items-center gap-1">
                        <User className="w-3 h-3" />
                      </div>
                    )}
                  </div>
                </div>
                
                {task.dueDate && (
                  <div className="mt-2 pt-2 border-t border-border">
                    <span className="text-xs text-muted">
                      Due: {new Date(task.dueDate).toLocaleDateString()}
                    </span>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
