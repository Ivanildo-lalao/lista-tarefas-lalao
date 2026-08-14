export type Priority = 'ALTA' | 'MEDIA' | 'BAIXA';

export type DefaultCategoryName = 'Trabalho' | 'Pessoal' | 'Estudos' | 'Saúde' | 'Finanças' | 'Geral';

export interface Task {
  id: string;
  title: string;
  description?: string;
  category: string;
  priority: Priority;
  dueDate: string; // Formato YYYY-MM-DD
  completed: boolean;
  createdAt: string; // ISO String
  updatedAt?: string;
}

export type FilterStatus = 'TODAS' | 'PENDENTES' | 'CONCLUIDAS';

export type NavigationTab = 'TAREFAS' | 'ANALISES' | 'CALENDARIO';

export interface CategoryOption {
  id: string;
  label: string;
  color: {
    bg: string;
    text: string;
    border: string;
    dot: string;
  };
}

export interface TaskStats {
  total: number;
  completed: number;
  pending: number;
  overdue: number;
  completionRate: number;
}

export interface ToastNotification {
  id: string;
  type: 'success' | 'info' | 'error' | 'warning';
  title: string;
  message?: string;
  action?: {
    label: string;
    onClick: () => void;
  };
}
