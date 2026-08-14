import React from 'react';
import { Search, X, SlidersHorizontal, ArrowUpDown } from 'lucide-react';
import { FilterStatus } from '../../types/task';
import { CATEGORIES } from '../../utils/constants';

interface TaskFiltersProps {
  statusFilter: FilterStatus;
  onStatusChange: (status: FilterStatus) => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
  selectedCategory: string;
  onCategoryChange: (cat: string) => void;
  selectedPriority: string;
  onPriorityChange: (prio: string) => void;
  sortBy: 'dueDate' | 'priority' | 'createdAt';
  onSortByChange: (sort: 'dueDate' | 'priority' | 'createdAt') => void;
  counts: {
    total: number;
    pending: number;
    completed: number;
  };
  onClearFilters: () => void;
}

export const TaskFilters: React.FC<TaskFiltersProps> = ({
  statusFilter,
  onStatusChange,
  searchQuery,
  onSearchChange,
  selectedCategory,
  onCategoryChange,
  selectedPriority,
  onPriorityChange,
  sortBy,
  onSortByChange,
  counts,
  onClearFilters,
}) => {
  const hasActiveFilters =
    searchQuery.trim() !== '' || selectedCategory !== '' || selectedPriority !== '';

  const filterTabs: { id: FilterStatus; label: string; count: number }[] = [
    { id: 'TODAS', label: 'Todas', count: counts.total },
    { id: 'PENDENTES', label: 'Pendentes', count: counts.pending },
    { id: 'CONCLUIDAS', label: 'Concluídas', count: counts.completed },
  ];

  return (
    <div className="bg-white p-4 sm:p-5 rounded-2xl border border-slate-200/80 shadow-xs space-y-4 mb-6">
      {/* Top row: Status Tabs & Search Input */}
      <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-3.5">
        {/* Status Filter Buttons */}
        <div className="inline-flex p-1 bg-slate-100/90 rounded-xl border border-slate-200/60 self-start sm:self-auto w-full sm:w-auto overflow-x-auto">
          {filterTabs.map((tab) => {
            const isActive = statusFilter === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => onStatusChange(tab.id)}
                className={`flex-1 sm:flex-none flex items-center justify-center gap-2 px-3.5 sm:px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-all cursor-pointer select-none whitespace-nowrap ${
                  isActive
                    ? 'bg-white text-indigo-600 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/40'
                }`}
              >
                <span>{tab.label}</span>
                <span
                  className={`px-1.5 py-0.2 text-[11px] font-bold rounded-full ${
                    isActive ? 'bg-indigo-50 text-indigo-600' : 'bg-slate-200 text-slate-600'
                  }`}
                >
                  {tab.count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Search Bar */}
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            placeholder="Pesquisar por título ou descrição..."
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            className="w-full pl-9.5 pr-8 py-2 text-sm bg-slate-50 border border-slate-200 rounded-xl text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-white transition-all"
          />
          {searchQuery && (
            <button
              onClick={() => onSearchChange('')}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-slate-600 cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* Bottom row: Secondary Filters (Category, Priority, Sorting) */}
      <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-slate-100">
        <div className="flex flex-wrap items-center gap-2.5">
          <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-500">
            <SlidersHorizontal className="w-3.5 h-3.5" />
            <span>Filtros:</span>
          </div>

          {/* Categoria */}
          <select
            value={selectedCategory}
            onChange={(e) => onCategoryChange(e.target.value)}
            className="text-xs font-medium bg-slate-50 hover:bg-slate-100 border border-slate-200 text-slate-700 rounded-lg px-2.5 py-1.5 focus:outline-none focus:ring-2 focus:ring-indigo-500 cursor-pointer transition-colors"
          >
            <option value="">Todas as Categorias</option>
            {CATEGORIES.map((cat) => (
              <option key={cat.id} value={cat.id}>
                {cat.label}
              </option>
            ))}
          </select>

          {/* Prioridade */}
          <select
            value={selectedPriority}
            onChange={(e) => onPriorityChange(e.target.value)}
            className="text-xs font-medium bg-slate-50 hover:bg-slate-100 border border-slate-200 text-slate-700 rounded-lg px-2.5 py-1.5 focus:outline-none focus:ring-2 focus:ring-indigo-500 cursor-pointer transition-colors"
          >
            <option value="">Todas as Prioridades</option>
            <option value="ALTA">Alta Prioridade</option>
            <option value="MEDIA">Média Prioridade</option>
            <option value="BAIXA">Baixa Prioridade</option>
          </select>

          {/* Botão de Limpar Filtros se ativo */}
          {hasActiveFilters && (
            <button
              onClick={onClearFilters}
              className="text-xs font-semibold text-rose-600 hover:text-rose-700 hover:underline flex items-center gap-1 px-2 py-1 cursor-pointer"
            >
              <X className="w-3 h-3" />
              Limpar filtros
            </button>
          )}
        </div>

        {/* Ordenação */}
        <div className="flex items-center gap-1.5 text-xs font-medium text-slate-600 ml-auto">
          <ArrowUpDown className="w-3.5 h-3.5 text-slate-400" />
          <span className="hidden sm:inline">Ordenar:</span>
          <select
            value={sortBy}
            onChange={(e) =>
              onSortByChange(e.target.value as 'dueDate' | 'priority' | 'createdAt')
            }
            className="text-xs font-medium bg-transparent border-0 text-slate-800 focus:outline-none focus:ring-0 cursor-pointer font-semibold"
          >
            <option value="dueDate">Data de Vencimento</option>
            <option value="priority">Nível de Prioridade</option>
            <option value="createdAt">Mais Recentes</option>
          </select>
        </div>
      </div>
    </div>
  );
};
