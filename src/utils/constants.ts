import { CategoryOption, Priority } from '../types/task';

export const CATEGORIES: CategoryOption[] = [
  {
    id: 'Trabalho',
    label: 'TRABALHO',
    color: {
      bg: 'bg-blue-50',
      text: 'text-blue-700',
      border: 'border-blue-200',
      dot: 'bg-blue-600',
    },
  },
  {
    id: 'Pessoal',
    label: 'PESSOAL',
    color: {
      bg: 'bg-emerald-50',
      text: 'text-emerald-700',
      border: 'border-emerald-200',
      dot: 'bg-emerald-600',
    },
  },
  {
    id: 'Estudos',
    label: 'ESTUDOS',
    color: {
      bg: 'bg-amber-50',
      text: 'text-amber-800',
      border: 'border-amber-200',
      dot: 'bg-amber-600',
    },
  },
  {
    id: 'Saúde',
    label: 'SAÚDE',
    color: {
      bg: 'bg-rose-50',
      text: 'text-rose-700',
      border: 'border-rose-200',
      dot: 'bg-rose-600',
    },
  },
  {
    id: 'Finanças',
    label: 'FINANÇAS',
    color: {
      bg: 'bg-purple-50',
      text: 'text-purple-700',
      border: 'border-purple-200',
      dot: 'bg-purple-600',
    },
  },
  {
    id: 'Geral',
    label: 'GERAL',
    color: {
      bg: 'bg-slate-100',
      text: 'text-slate-700',
      border: 'border-slate-300',
      dot: 'bg-slate-500',
    },
  },
];

export const PRIORITY_CONFIG: Record<
  Priority,
  { label: string; bg: string; text: string; border: string; dot: string }
> = {
  ALTA: {
    label: 'ALTA',
    bg: 'bg-rose-50',
    text: 'text-rose-700',
    border: 'border-rose-200',
    dot: 'bg-rose-500',
  },
  MEDIA: {
    label: 'MÉDIA',
    bg: 'bg-amber-50',
    text: 'text-amber-700',
    border: 'border-amber-200',
    dot: 'bg-amber-500',
  },
  BAIXA: {
    label: 'BAIXA',
    bg: 'bg-sky-50',
    text: 'text-sky-700',
    border: 'border-sky-200',
    dot: 'bg-sky-500',
  },
};

export const STORAGE_KEY = 'taskflow_tasks_v1';
