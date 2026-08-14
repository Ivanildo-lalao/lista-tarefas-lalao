import React from 'react';
import {
  Calendar,
  Trash2,
  Edit3,
  Check,
  AlertCircle,
} from 'lucide-react';
import { Task } from '../../types/task';
import { CATEGORIES, PRIORITY_CONFIG } from '../../utils/constants';
import { getRelativeDueDateStatus } from '../../utils/dateUtils';
import { Badge } from '../ui/Badge';

interface TaskItemProps {
  task: Task;
  onToggle: (id: string) => void;
  onEdit: (task: Task) => void;
  onDelete: (id: string) => void;
}

export const TaskItem: React.FC<TaskItemProps> = ({
  task,
  onToggle,
  onEdit,
  onDelete,
}) => {
  // Configurações de Categoria
  const categoryConfig = CATEGORIES.find(
    (c) => c.id.toLowerCase() === task.category.toLowerCase()
  ) || {
    id: task.category,
    label: task.category.toUpperCase(),
    color: {
      bg: 'bg-slate-100',
      text: 'text-slate-700',
      border: 'border-slate-200',
      dot: 'bg-slate-400',
    },
  };

  // Configurações de Prioridade
  const priorityConfig = PRIORITY_CONFIG[task.priority] || PRIORITY_CONFIG.MEDIA;

  // Status da Data de Vencimento
  const dueStatus = getRelativeDueDateStatus(task.dueDate);

  return (
    <div
      className={`group relative flex flex-col sm:flex-row items-start sm:items-center justify-between p-4 sm:p-4.5 bg-white rounded-2xl border transition-all duration-200 hover:shadow-md ${
        task.completed
          ? 'bg-slate-50/80 border-slate-200/60 opacity-65'
          : dueStatus.isOverdue
          ? 'border-rose-200 hover:border-rose-300 shadow-xs'
          : 'border-slate-200/90 hover:border-indigo-200 shadow-xs'
      }`}
    >
      {/* Lado Esquerdo: Checkbox + Título + Metadados */}
      <div className="flex items-start gap-3.5 w-full sm:w-auto flex-1 min-w-0">
        {/* Custom Checkbox */}
        <button
          type="button"
          onClick={() => onToggle(task.id)}
          aria-label={task.completed ? 'Desmarcar tarefa' : 'Marcar como concluída'}
          className={`mt-0.5 sm:mt-0 w-6 h-6 rounded-lg flex items-center justify-center shrink-0 border-2 transition-all duration-200 cursor-pointer focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 ${
            task.completed
              ? 'bg-emerald-600 border-emerald-600 text-white shadow-xs'
              : 'border-slate-300 hover:border-indigo-600 bg-white hover:bg-indigo-50/30'
          }`}
        >
          {task.completed && <Check className="w-3.5 h-3.5 stroke-[3] animate-check" />}
        </button>

        {/* Informações da Tarefa */}
        <div className="flex-1 min-w-0 pr-2">
          <div className="flex flex-wrap items-center gap-2 mb-1.5">
            {/* Tag Categoria */}
            <Badge
              label={categoryConfig.label}
              bgClass={categoryConfig.color.bg}
              textClass={categoryConfig.color.text}
              borderClass={categoryConfig.color.border}
              dotColor={categoryConfig.color.dot}
            />

            {/* Tag Prioridade */}
            <Badge
              label={priorityConfig.label}
              bgClass={priorityConfig.bg}
              textClass={priorityConfig.text}
              borderClass={priorityConfig.border}
              dotColor={priorityConfig.dot}
            />
          </div>

          {/* Título da Tarefa em Destaque */}
          <h3
            onClick={() => onToggle(task.id)}
            className={`text-base font-bold text-slate-900 leading-snug cursor-pointer transition-colors ${
              task.completed ? 'line-through text-slate-400 font-normal' : 'hover:text-indigo-600'
            }`}
          >
            {task.title}
          </h3>

          {/* Descrição Opcional */}
          {task.description && (
            <p
              className={`text-xs text-slate-500 mt-1 line-clamp-2 leading-relaxed ${
                task.completed ? 'line-through text-slate-400' : ''
              }`}
            >
              {task.description}
            </p>
          )}

          {/* Data de Vencimento */}
          {task.dueDate && (
            <div className="flex items-center gap-1.5 mt-2 text-xs font-medium">
              <Calendar
                className={`w-3.5 h-3.5 ${
                  task.completed
                    ? 'text-slate-400'
                    : dueStatus.isOverdue
                    ? 'text-rose-500'
                    : dueStatus.isToday
                    ? 'text-amber-500'
                    : 'text-slate-500'
                }`}
              />
              <span
                className={
                  task.completed
                    ? 'text-slate-400'
                    : dueStatus.isOverdue
                    ? 'text-rose-600 font-semibold'
                    : dueStatus.isToday
                    ? 'text-amber-600 font-semibold'
                    : 'text-slate-600'
                }
              >
                {dueStatus.label}
              </span>
              {dueStatus.isOverdue && !task.completed && (
                <span className="inline-flex items-center text-rose-500" title="Tarefa atrasada">
                  <AlertCircle className="w-3.5 h-3.5 ml-0.5" />
                </span>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Lado Direito: Ações (Editar e Lixeira) */}
      <div className="flex items-center gap-1 mt-3 sm:mt-0 self-end sm:self-center shrink-0 pt-2 sm:pt-0 border-t sm:border-t-0 border-slate-100 w-full sm:w-auto justify-end">
        {/* Botão Editar */}
        <button
          type="button"
          onClick={() => onEdit(task)}
          className="p-2 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-xl transition-colors cursor-pointer"
          title="Editar tarefa"
          aria-label="Editar tarefa"
        >
          <Edit3 className="w-4 h-4" />
        </button>

        {/* Ícone de Lixeira no canto direito */}
        <button
          type="button"
          onClick={() => onDelete(task.id)}
          className="p-2 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-xl transition-colors cursor-pointer"
          title="Excluir tarefa"
          aria-label="Excluir tarefa"
        >
          <Trash2 className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
