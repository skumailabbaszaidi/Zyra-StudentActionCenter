import { useMemo, useState, useEffect } from 'react';
import { Search } from 'lucide-react';
import { useStore } from '../store';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorBanner from '../components/ErrorBanner';
import StudentCard from '../components/StudentCard';

export default function StudentDirectory({ onSelect }: { onSelect: (id: string) => void }) {
  const [q, setQ] = useState('');
  const { students, fetchStudents, isLoading, error, clearError } = useStore();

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
    return <LoadingSpinner />;
  }

  return (
    <div className="min-h-screen bg-background">
      {error && (
        <ErrorBanner message={error} onDismiss={clearError} />
      )}

      <div className="mx-auto max-w-[720px] px-6 py-12">
        <header className="mb-8">
          <p className="text-xs font-semibold uppercase tracking-widest text-muted">
            Counselor Action Center
          </p>
          <h1 className="mt-1 text-3xl font-bold tracking-tight text-foreground">
            Students
          </h1>
          <p className="mt-2 text-sm text-muted">
            {students.length} students &middot; <span className="text-danger">{atRiskCount} flagged at risk</span>
          </p>
        </header>

        <div className="relative mb-6">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search students..."
            className="w-full rounded-xl border border-border bg-card py-3 pl-10 pr-4 text-sm text-foreground shadow-sm outline-none placeholder:text-muted focus:border-primary focus:ring-2 focus:ring-primary/20"
          />
        </div>

        <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-sm">
          {filtered.map((s, i) => (
            <StudentCard
              key={s.id}
              student={s}
              onSelect={onSelect}
              isLast={i === filtered.length - 1}
            />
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
