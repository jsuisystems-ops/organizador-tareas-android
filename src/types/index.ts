export type Priority = 'urgent' | 'normal' | 'later' | 'memo';

export interface Task {
  id: string;
  name: string;
  description: string;
  priority: Priority;
  completed: boolean;
  created_at: string;
}

export const PRIORITY_ORDER: Record<Priority, number> = {
  urgent: 0,
  normal: 1,
  later: 2,
  memo: 3,
};

export const PRIORITY_LABELS: Record<Priority, string> = {
  urgent: 'Urgente',
  normal: 'Normal',
  later: 'Puede esperar',
  memo: 'Solo para que no se me olvide',
};

export const PRIORITY_COLORS: Record<Priority, { text: string; bg: string }> = {
  urgent: { text: '#EF4444', bg: '#FEF2F2' },
  normal: { text: '#F59E0B', bg: '#FFFBEB' },
  later: { text: '#3B82F6', bg: '#EFF6FF' },
  memo: { text: '#9CA3AF', bg: '#F9FAFB' },
};
