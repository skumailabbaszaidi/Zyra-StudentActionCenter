import { useMemo, useEffect } from 'react';
import {
  ArrowLeft,
  Mail,
  CheckCircle2,
  AlertTriangle,
  MessageSquare,
  ListTodo,
} from 'lucide-react';
import { useStore } from '../store';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorBanner from '../components/ErrorBanner';
import Avatar from '../components/Avatar';
import Badge from '../components/Badge';
import StatusBadge from '../components/StatusBadge';
import KpiCard from '../components/KpiCard';
import TaskCard from '../components/TaskCard';
import MessageCard from '../components/MessageCard';

const priorityBadge: Record<string, string> = {
  Urgent: 'bg-danger/10 text-danger',
  High: 'bg-warning/15 text-warning',
  Normal: 'bg-gray-100 text-muted',
};

export default function ActionCenter({
  studentId,
  onBack,
}: {
  studentId: string;
  onBack: () => void;
}) {
  const { currentActionCenter, fetchActionCenter, updateTaskStatus, isLoading, error, clearError } =
    useStore();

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
    return <LoadingSpinner />;
  }

  if (!currentActionCenter) {
    return (
      <div className="min-h-screen bg-background">
        {error && <ErrorBanner message={error} onDismiss={clearError} />}
        <div className="mx-auto max-w-[960px] px-6 py-8">
          <button
            onClick={onBack}
            className="mb-6 inline-flex items-center gap-1.5 text-sm text-muted transition-colors hover:text-foreground"
          >
            <ArrowLeft className="h-4 w-4" />
            All students
          </button>
          <div className="rounded-xl border border-dashed border-border p-10 text-center text-sm text-muted">
            Could not load student data. Please try again.
          </div>
        </div>
      </div>
    );
  }

  const { student, tasks, messages, unreadMessagesCount } = currentActionCenter;
  const totalTasks = tasks.length;
  const urgentTasks = tasks.filter((t) => t.priority === 'urgent' && t.status !== 'completed').length;
  const completionRate =
    totalTasks === 0 ? 0 : Math.round((tasks.filter((t) => t.status === 'completed').length / totalTasks) * 100);

  return (
    <div className="min-h-screen bg-background">
      {error && <ErrorBanner message={error} onDismiss={clearError} />}

      <div className="mx-auto max-w-[960px] px-6 py-8">
        <button
          onClick={onBack}
          className="mb-6 inline-flex items-center gap-1.5 text-sm text-muted transition-colors hover:text-foreground"
        >
          <ArrowLeft className="h-4 w-4" />
          All students
        </button>

        <header className="flex flex-wrap items-start justify-between gap-6 border-b border-border pb-8">
          <div className="flex items-center gap-4">
            <Avatar name={student.name} size="md" />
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
            <StatusBadge status={student.enrollmentStatus} />
          </div>
        </header>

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

        <div className="mt-10 grid gap-8 lg:grid-cols-[1.6fr_1fr]">
          <section>
            <h2 className="mb-4 text-sm font-semibold uppercase tracking-wider text-muted">
              Tasks
            </h2>
            <div className="space-y-6">
              {grouped.map((g) => (
                <div key={g.label}>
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

                  <div className="overflow-hidden rounded-xl border border-border bg-card shadow-sm">
                    {g.items.map((t, i) => (
                      <TaskCard
                        key={t.id}
                        task={t}
                        isLast={i === g.items.length - 1}
                        onStatusChange={updateTaskStatus}
                      />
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
                <MessageCard
                  key={m.id}
                  message={m}
                  isLast={i === messages.length - 1}
                />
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
