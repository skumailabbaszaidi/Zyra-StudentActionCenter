import { useMemo, useState, useEffect } from 'react';
import { Search, ChevronRight, Circle } from 'lucide-react';
import { useStore } from '../store';

const riskColor: Record<string, string> = {
  at_risk: 'text-danger',
  active: 'text-success',
};

export default function StudentDirectory({ onSelect }: { onSelect: (id: string) => void }) {
  const [q, setQ] = useState('');
  const { students, fetchStudents, isLoading } = useStore();

  useEffect(() => {
    fetchStudents();
  }, []);

  const filtered = useMemo(
    () =>
      students.filter((s) =>
        `${s.name} ${s.grade} ${s.email}`.toLowerCase().includes(q.toLowerCase()),
      ),
    [q, students],
  );

  const atRiskCount = students.filter((s) => s.enrollmentStatus === 'at_risk').length;

  if (isLoading && students.length === 0) {
    return (
      <div className="flex h-screen items-center justify-center">
        <div className="h-10 w-10 animate-spin rounded-full border-4 border-primary/30 border-t-primary" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="mx-auto max-w-[720px] px-6 py-12">
        {/* Header */}
        <header className="mb-8">
          <p className="text-xs font-semibold uppercase tracking-widest text-muted">
            Counselor Action Center
          </p>
          <h1 className="mt-1 text-3xl font-bold tracking-tight text-foreground">
            Students
          </h1>
          <p className="mt-2 text-sm text-muted">
            {students.length} students &middot; {atRiskCount} flagged at risk
          </p>
        </header>

        {/* Search */}
        <div className="relative mb-6">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search students..."
            className="w-full rounded-xl border border-border bg-card py-3 pl-10 pr-4 text-sm text-foreground shadow-sm outline-none placeholder:text-muted focus:border-primary focus:ring-2 focus:ring-primary/20"
          />
        </div>

        {/* Student list */}
        <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-sm">
          {filtered.map((s, i) => (
            <div
              key={s.id}
              onClick={() => onSelect(s.id)}
              className={`group flex cursor-pointer items-center justify-between gap-4 px-5 py-4 transition-colors hover:bg-background ${
                i !== filtered.length - 1 ? 'border-b border-border' : ''
              }`}
            >
              {/* Left: avatar + info */}
              <div className="flex min-w-0 items-center gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-accent text-sm font-semibold text-muted">
                  {s.name.split(' ').map((n) => n[0]).join('')}
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <p className="truncate text-sm font-semibold text-foreground">{s.name}</p>
                    <span className="text-xs text-muted">&middot;</span>
                    <p className="text-xs text-muted">{s.grade}th</p>
                  </div>
                  <p className="truncate text-xs text-muted">{s.email}</p>
                </div>
              </div>

              {/* Right: risk + status */}
              <div className="flex shrink-0 items-center gap-3">
                <span className="flex items-center gap-1.5 text-xs text-muted">
                  <Circle
                    className={`h-2 w-2 fill-current ${riskColor[s.enrollmentStatus]}`}
                    strokeWidth={0}
                  />
                  {s.enrollmentStatus === 'at_risk'
                    ? s.gpa < 2.5
                      ? 'High risk'
                      : 'Medium risk'
                    : 'Low risk'}
                </span>
                <span
                  className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${
                    s.enrollmentStatus === 'at_risk'
                      ? 'bg-danger/10 text-danger'
                      : 'bg-success/10 text-success'
                  }`}
                >
                  {s.enrollmentStatus === 'at_risk' ? 'At Risk' : 'Active'}
                </span>
                <ChevronRight className="h-4 w-4 text-muted transition-transform group-hover:translate-x-0.5" />
              </div>
            </div>
          ))}

          {filtered.length === 0 && (
            <div className="px-5 py-12 text-center text-sm text-muted">
              No students match "{q}"
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
