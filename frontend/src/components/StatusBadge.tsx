import type { EnrollmentStatus } from '../types';

export default function StatusBadge({ status }: { status: EnrollmentStatus }) {
  const isAtRisk = status === 'at_risk';
  return (
    <span
      className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${
        isAtRisk ? 'bg-danger/10 text-danger' : 'bg-success/10 text-success'
      }`}
    >
      {isAtRisk ? 'At Risk' : 'Active'}
    </span>
  );
}
