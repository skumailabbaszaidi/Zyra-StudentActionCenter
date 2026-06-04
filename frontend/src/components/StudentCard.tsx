import { ChevronRight, Circle } from 'lucide-react';
import type { Student } from '../types';
import Avatar from './Avatar';
import StatusBadge from './StatusBadge';

const riskColor: Record<string, string> = {
  at_risk: 'text-danger',
  active: 'text-success',
};

function getRiskLabel(student: Student): string {
  if (student.enrollmentStatus !== 'at_risk') return 'Low risk';
  return student.gpa < 2.5 ? 'High risk' : 'Medium risk';
}

export default function StudentCard({
  student,
  onSelect,
  isLast,
}: {
  student: Student;
  onSelect: (id: string) => void;
  isLast: boolean;
}) {
  return (
    <div
      onClick={() => onSelect(student.id)}
      className={`group flex cursor-pointer items-center justify-between gap-4 px-5 py-4 transition-colors hover:bg-background ${
        !isLast ? 'border-b border-border' : ''
      }`}
    >
      <div className="flex min-w-0 items-center gap-4">
        <Avatar name={student.name} size="sm" />
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <p className="truncate text-sm font-semibold text-foreground">{student.name}</p>
            <span className="text-xs text-muted">&middot;</span>
            <p className="text-xs text-muted">{student.grade}th</p>
          </div>
          <p className="truncate text-xs text-muted">{student.email}</p>
        </div>
      </div>

      <div className="flex shrink-0 items-center gap-3">
        <span className="flex items-center gap-1.5 text-xs text-muted">
          <Circle
            className={`h-2 w-2 fill-current ${riskColor[student.enrollmentStatus]}`}
            strokeWidth={0}
          />
          {getRiskLabel(student)}
        </span>
        <StatusBadge status={student.enrollmentStatus} />
        <ChevronRight className="h-4 w-4 text-muted transition-transform group-hover:translate-x-0.5" />
      </div>
    </div>
  );
}
