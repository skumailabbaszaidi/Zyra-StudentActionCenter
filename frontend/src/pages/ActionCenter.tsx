import { useMemo, useEffect } from 'react';
import {
  ArrowLeft,
  Mail,
  CheckCircle2,
  Clock,
  AlertTriangle,
  MessageSquare,
  ListTodo,
} from 'lucide-react';
import { useStore } from '../store';
import type { TaskStatus } from '../types';

/* ── helpers ── */

function relativeTime(dateStr: string): string {
  const ms = Date.now() - new Date(dateStr).getTime();
  const min = Math.floor(ms / 60000);
  const hr = Math.floor(ms / 3600000);
  const day = Math.floor(ms / 86400000);
  if (min < 1) return 'Just now';
  if (min < 60) return `${min}m ago`;
  if (hr < 24) return `${hr}h ago`;
  if (day === 1) return 'Yesterday';
  return new Date(dateStr).toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
}

function dueLabel(dateStr: string): string {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const due = new Date(dateStr);
  due.setHours(0, 0, 0, 0);
  const diff = Math.round((due.getTime() - today.getTime()) / 86400000);
  if (diff === 0) return 'Today';
  if (diff === 1) return 'Tomorrow';
  if (diff === -1) return 'Yesterday';
  return new Date(dateStr).toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
}

/* ── style maps ── */

const priorityBadge: Record<string, string> = {
  Urgent: 'bg-danger/10 text-danger',
  High: 'bg-warning/15 text-warning',
  Normal: 'bg-gray-100 text-muted',
};

const statusStyle: Record<TaskStatus, string> = {
  todo: 'bg-gray-100 text-foreground',
  in_progress: 'bg-primary/10 text-primary',
  completed: 'bg-success/10 text-success',
};

/* ── component ── */

export default function ActionCenter({
  studentId,
  onBack,
}: {
  studentId: string;
  onBack: () => void;
}) {
  const { currentActionCenter, fetchActionCenter, updateTaskStatus, isLoading } = useStore();

  useEffect(() => {
    fetchActionCenter(studentId);
  }, [studentId]);

  const grouped = useMemo(() => {
    if (!currentActionCenter) return [];
    const t = currentActionCenter.tasks;
    return [
      { label: 'Urgent', items: t.filter((x) => x.priority === 'urgent') },
      { label: 'High', items: t.filter((x) => x.priority === 'high') },
      { label: 'Normal', items: t.filter((x) => x.priority === 'medium' || x.priority === 'low') },
    ].filter((g) => g.items.length > 0);
  }, [currentActionCenter]);

  if (isLoading && !currentActionCenter) {
    return (
      <div className="flex h-screen items-center justify-center">
        <div className="h-10 w-10 animate-spin rounded-full border-4 border-primary/30 border-t-primary" />
      </div>
    );
  }

  if (!currentActionCenter) return null;

  const { student, tasks, messages, unreadMessagesCount } = currentActionCenter;
  const totalTasks = tasks.length;
  const urgentTasks = tasks.filter((t) => t.priority === 'urgent' && t.status !== 'completed').length;
  const completionRate =
    totalTasks === 0 ? 0 : Math.round((tasks.filter((t) => t.status === 'completed').length / totalTasks) * 100);

  return (
    <div className="min-h-screen bg-background">
      <div className="mx-auto max-w-[960px] px-6 py-8">
        {/* Back */}
        <button
          onClick={onBack}
          className="mb-6 inline-flex items-center gap-1.5 text-sm text-muted transition-colors hover:text-foreground"
        >
          <ArrowLeft className="h-4 w-4" />
          All students
        </button>

        {/* Header */}
        <header className="flex flex-wrap items-start justify-between gap-6 border-b border-border pb-8">
          <div className="flex items-center gap-4">
            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-accent text-base font-semibold text-muted">
              {student.name.split(' ').map((n) => n[0]).join('')}
            </div>
            <div>
              <h1 className="text-2xl font-bold tracking-tight text-foreground">{student.name}</h1>
              <a
                href={`mailto:${student.email}`}
                className="mt-0.5 flex items-center gap-1.5 text-sm text-muted hover:text-foreground"
              >
                <Mail className="h-3.5 w-3.5" />
                {student.email}
              </a>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <Badge>Grade {student.grade}th</Badge>
            <Badge>GPA {student.gpa.toFixed(1)}</Badge>
            <span
              className={`rounded-full px-3 py-1 text-xs font-medium ${
                student.enrollmentStatus === 'at_risk'
                  ? 'bg-danger/10 text-danger'
                  : 'bg-success/10 text-success'
              }`}
            >
              {student.enrollmentStatus === 'at_risk' ? 'At Risk' : 'Active'}
            </span>
          </div>
        </header>

        {/* KPI cards */}
        <section className="mt-8 grid grid-cols-2 gap-3 md:grid-cols-4">
          <KpiCard
            icon={<MessageSquare className="h-4 w-4" />}
            label="Unread Messages"
            value={unreadMessagesCount}
            accent="text-primary"
          />
          <KpiCard icon={<ListTodo className="h-4 w-4" />} label="Total Tasks" value={totalTasks} />
          <KpiCard
            icon={<AlertTriangle className="h-4 w-4" />}
            label="Urgent Tasks"
            value={urgentTasks}
            accent="text-danger"
          />
          <KpiCard
            icon={<CheckCircle2 className="h-4 w-4" />}
            label="Completion"
            value={`${completionRate}%`}
            accent="text-success"
          />
        </section>

        {/* Two-column: tasks + messages */}
        <div className="mt-10 grid gap-8 lg:grid-cols-[1.6fr_1fr]">
          {/* Tasks */}
          <section>
            <h2 className="mb-4 text-sm font-semibold uppercase tracking-wider text-muted">
              Tasks
            </h2>
            <div className="space-y-6">
              {grouped.map((g) => (
                <div key={g.label}>
                  {/* priority badge + count */}
                  <div className="mb-2 flex items-center gap-2">
                    <span
                      className={`rounded-md px-2 py-0.5 text-xs font-semibold ${priorityBadge[g.label]}`}
                    >
                      {g.label}
                    </span>
                    <span className="text-xs text-muted">
                      {g.items.length} {g.items.length === 1 ? 'task' : 'tasks'}
                    </span>
                  </div>

                  {/* task cards */}
                  <div className="overflow-hidden rounded-xl border border-border bg-card shadow-sm">
                    {g.items.map((t, i) => (
                      <div
                        key={t.id}
                        className={`flex items-start gap-4 p-4 ${
                          i !== g.items.length - 1 ? 'border-b border-border' : ''
                        } ${t.status === 'completed' ? 'opacity-50' : ''}`}
                      >
                        <div className="min-w-0 flex-1">
                          <p
                            className={`text-sm font-medium text-foreground ${
                              t.status === 'completed' ? 'line-through' : ''
                            }`}
                          >
                            {t.title}
                          </p>
                          <p className="mt-0.5 line-clamp-1 text-xs text-muted">{t.description}</p>
                          <div className="mt-2 flex items-center gap-1 text-xs text-muted">
                            <Clock className="h-3 w-3" />
                            {dueLabel(t.dueDate)}
                          </div>
                        </div>
                        <select
                          value={t.status}
                          onChange={(e) => updateTaskStatus(t.id, e.target.value as TaskStatus)}
                          className={`shrink-0 cursor-pointer appearance-none rounded-md px-2.5 py-1 pr-6 text-xs font-medium outline-none ${statusStyle[t.status]}`}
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
                    ))}
                  </div>
                </div>
              ))}

              {grouped.length === 0 && (
                <div className="rounded-xl border border-dashed border-border p-10 text-center text-sm text-muted">
                  No tasks yet.
                </div>
              )}
            </div>
          </section>

          {/* Messages */}
          <section>
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-sm font-semibold uppercase tracking-wider text-muted">
                Messages
              </h2>
              {unreadMessagesCount > 0 && (
                <span className="rounded-full bg-primary/10 px-2.5 py-0.5 text-xs font-medium text-primary">
                  {unreadMessagesCount} unread
                </span>
              )}
            </div>
            <div className="overflow-hidden rounded-xl border border-border bg-card shadow-sm">
              {messages.map((m, i) => (
                <div
                  key={m.id}
                  className={`relative cursor-pointer p-4 transition-colors hover:bg-background ${
                    i !== messages.length - 1 ? 'border-b border-border' : ''
                  } ${!m.read ? 'bg-primary/[0.03]' : ''}`}
                >
                  {!m.read && (
                    <span className="absolute left-1.5 top-1/2 h-1.5 w-1.5 -translate-y-1/2 rounded-full bg-primary" />
                  )}
                  <div className="flex items-baseline justify-between gap-2 pl-2">
                    <p
                      className={`truncate text-sm ${
                        !m.read ? 'font-semibold text-foreground' : 'font-medium text-foreground'
                      }`}
                    >
                      {m.from}
                    </p>
                    <span className="shrink-0 text-xs text-muted">{relativeTime(m.receivedAt)}</span>
                  </div>
                  <p
                    className={`pl-2 text-xs ${
                      !m.read ? 'font-medium text-foreground' : 'text-muted'
                    }`}
                  >
                    {m.subject}
                  </p>
                  <p className="mt-1 line-clamp-1 pl-2 text-xs text-muted">{m.preview}</p>
                </div>
              ))}
              {messages.length === 0 && (
                <div className="p-10 text-center text-sm text-muted">No messages.</div>
              )}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}

/* ── sub-components ── */

function Badge({ children }: { children: React.ReactNode }) {
  return (
    <span className="rounded-md border border-border bg-card px-2.5 py-1 text-xs font-medium text-foreground">
      {children}
    </span>
  );
}

function KpiCard({
  icon,
  label,
  value,
  accent = 'text-foreground',
}: {
  icon: React.ReactNode;
  label: string;
  value: number | string;
  accent?: string;
}) {
  return (
    <div className="rounded-xl border border-border bg-card p-4 shadow-sm">
      <div className="flex items-center gap-1.5 text-xs font-medium text-muted">
        <span className={accent}>{icon}</span>
        {label}
      </div>
      <p className={`mt-2 text-2xl font-semibold tracking-tight ${accent}`}>{value}</p>
    </div>
  );
}
