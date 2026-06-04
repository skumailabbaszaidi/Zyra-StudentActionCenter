import { Clock } from 'lucide-react';
import type { Task, TaskStatus } from '../types';
import { dueLabel } from '../utils/date';

const statusStyle: Record<TaskStatus, string> = {
  todo: 'bg-gray-100 text-foreground',
  in_progress: 'bg-primary/10 text-primary',
  completed: 'bg-success/10 text-success',
};

export default function TaskCard({
  task,
  isLast,
  onStatusChange,
}: {
  task: Task;
  isLast: boolean;
  onStatusChange: (taskId: string, status: TaskStatus) => void;
}) {
  const isCompleted = task.status === 'completed';

  return (
    <div
      className={`flex items-start gap-4 p-4 ${!isLast ? 'border-b border-border' : ''} ${
        isCompleted ? 'opacity-50' : ''
      }`}
    >
      <div className="min-w-0 flex-1">
        <p
          className={`text-sm font-medium text-foreground ${isCompleted ? 'line-through' : ''}`}
        >
          {task.title}
        </p>
        <p className="mt-0.5 line-clamp-1 text-xs text-muted">{task.description}</p>
        <div className="mt-2 flex items-center gap-1 text-xs text-muted">
          <Clock className="h-3 w-3" />
          {dueLabel(task.dueDate)}
        </div>
      </div>
      <select
        value={task.status}
        onChange={(e) => onStatusChange(task.id, e.target.value as TaskStatus)}
        className={`shrink-0 cursor-pointer appearance-none rounded-md px-2.5 py-1 pr-6 text-xs font-medium outline-none ${statusStyle[task.status]}`}
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='%2364748b' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpolyline points='6 9 12 15 18 9'%3E%3C/polyline%3E%3C/svg%3E\")",
          backgroundRepeat: 'no-repeat',
          backgroundPosition: 'right 6px center',
        }}
      >
        <option value="todo">Todo</option>
        <option value="in_progress">In Progress</option>
        <option value="completed">Completed</option>
      </select>
    </div>
  );
}
