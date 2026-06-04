import { create } from 'zustand';
import axios from 'axios';
import type { Student, ActionCenterData, TaskStatus, PaginatedResult } from './types';

const api = axios.create({ baseURL: import.meta.env.VITE_API_BASE_URL || '/api/v1' });

interface StoreState {
  students: Student[];
  currentActionCenter: ActionCenterData | null;
  isLoading: boolean;
  error: string | null;
  fetchStudents: () => Promise<void>;
  fetchActionCenter: (id: string) => Promise<void>;
  updateTaskStatus: (taskId: string, status: TaskStatus) => Promise<void>;
  clearCurrentStudent: () => void;
  clearError: () => void;
}

export const useStore = create<StoreState>((set, get) => ({
  students: [],
  currentActionCenter: null,
  isLoading: false,
  error: null,

  fetchStudents: async () => {
    set({ isLoading: true, error: null });
    try {
      const { data } = await api.get<PaginatedResult<Student>>('/students', {
        params: { limit: 50 },
      });
      set({ students: data.results, isLoading: false });
    } catch {
      set({ error: 'Failed to load students', isLoading: false });
    }
  },

  fetchActionCenter: async (id: string) => {
    set({ isLoading: true, error: null, currentActionCenter: null });
    try {
      const { data } = await api.get<ActionCenterData>(`/students/${id}/action-center`);
      set({ currentActionCenter: data, isLoading: false });
    } catch {
      set({ error: 'Failed to load student data', isLoading: false });
    }
  },

  updateTaskStatus: async (taskId: string, status: TaskStatus) => {
    try {
      await api.patch(`/tasks/${taskId}/status`, { status });
      const ac = get().currentActionCenter;
      if (!ac) return;
      set({
        currentActionCenter: {
          ...ac,
          tasks: ac.tasks.map((t) => (t.id === taskId ? { ...t, status } : t)),
        },
      });
    } catch {
      set({ error: 'Failed to update task' });
    }
  },

  clearCurrentStudent: () => set({ currentActionCenter: null }),
  clearError: () => set({ error: null }),
}));
