import React from 'react';
import { ClipboardList, Plus, Sparkles } from 'lucide-react';
import { Button } from '../ui/Button';

interface EmptyStateProps {
  hasFilters: boolean;
  onClearFilters: () => void;
  onOpenNewTask: () => void;
}

export const EmptyState: React.FC<EmptyStateProps> = ({
  hasFilters,
  onClearFilters,
  onOpenNewTask,
}) => {
  return (
    <div className="bg-white rounded-3xl border border-slate-200/80 p-8 sm:p-12 text-center shadow-xs flex flex-col items-center justify-center max-w-lg mx-auto my-8">
      <div className="w-16 h-16 rounded-2xl bg-indigo-50 border border-indigo-100 flex items-center justify-center text-indigo-600 mb-4 shadow-inner">
        {hasFilters ? (
          <ClipboardList className="w-8 h-8 stroke-[1.5]" />
        ) : (
          <Sparkles className="w-8 h-8 stroke-[1.5]" />
        )}
      </div>

      <h3 className="text-lg font-bold text-slate-900 mb-1">
        {hasFilters ? 'Nenhuma tarefa encontrada' : 'Tudo limpo por aqui!'}
      </h3>
      <p className="text-sm text-slate-500 max-w-sm mb-6 leading-relaxed">
        {hasFilters
          ? 'Não encontramos nenhuma tarefa correspondente aos filtros e termos de busca selecionados.'
          : 'Você não possui tarefas pendentes nesta visualização. Que tal criar uma nova para planejar o seu dia?'}
      </p>

      {hasFilters ? (
        <Button variant="secondary" size="md" onClick={onClearFilters}>
          Limpar Filtros de Busca
        </Button>
      ) : (
        <Button
          variant="primary"
          size="md"
          icon={<Plus className="w-4 h-4 stroke-[2.5]" />}
          onClick={onOpenNewTask}
        >
          Criar Primeira Tarefa
        </Button>
      )}
    </div>
  );
};
