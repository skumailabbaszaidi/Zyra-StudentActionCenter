import { render, screen } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import StudentDirectory from '../pages/StudentDirectory';
import type { Student } from '../types';

const mockStudents: Student[] = [
  {
    id: '1',
    name: 'Alice Johnson',
    email: 'alice@school.edu',
    grade: 10,
    gpa: 3.8,
    enrollmentStatus: 'active',
  },
  {
    id: '2',
    name: 'Bob Martinez',
    email: 'bob@school.edu',
    grade: 11,
    gpa: 2.1,
    enrollmentStatus: 'at_risk',
  },
  {
    id: '3',
    name: 'Carol Chen',
    email: 'carol@school.edu',
    grade: 9,
    gpa: 3.2,
    enrollmentStatus: 'active',
  },
];

const mockFetchStudents = vi.fn();
const mockClearError = vi.fn();

vi.mock('../store', () => ({
  useStore: () => ({
    students: mockStudents,
    fetchStudents: mockFetchStudents,
    isLoading: false,
    error: null,
    clearError: mockClearError,
  }),
}));

describe('StudentDirectory', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('renders all students after data loads', () => {
    render(<StudentDirectory onSelect={() => {}} />);

    expect(screen.getByText('Alice Johnson')).toBeInTheDocument();
    expect(screen.getByText('Bob Martinez')).toBeInTheDocument();
    expect(screen.getByText('Carol Chen')).toBeInTheDocument();
  });

  it('renders student emails', () => {
    render(<StudentDirectory onSelect={() => {}} />);

    expect(screen.getByText('alice@school.edu')).toBeInTheDocument();
    expect(screen.getByText('bob@school.edu')).toBeInTheDocument();
    expect(screen.getByText('carol@school.edu')).toBeInTheDocument();
  });

  it('renders correct student count and at-risk count', () => {
    render(<StudentDirectory onSelect={() => {}} />);

    expect(screen.getByText(/3 students/)).toBeInTheDocument();
    expect(screen.getByText(/1 flagged at risk/)).toBeInTheDocument();
  });

  it('renders enrollment status badges', () => {
    render(<StudentDirectory onSelect={() => {}} />);

    const activeBadges = screen.getAllByText('Active');
    const atRiskBadges = screen.getAllByText('At Risk');

    expect(activeBadges).toHaveLength(2);
    expect(atRiskBadges).toHaveLength(1);
  });

  it('calls fetchStudents on mount', () => {
    render(<StudentDirectory onSelect={() => {}} />);

    expect(mockFetchStudents).toHaveBeenCalledOnce();
  });
});
