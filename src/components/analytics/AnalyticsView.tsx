import React from 'react';
import { Task, TaskStats } from '../../types/task';
import { CATEGORIES } from '../../utils/constants';
import {
  Clock,
  AlertTriangle,
  TrendingUp,
  PieChart,
  BarChart,
  Award,
  Zap,
} from 'lucide-react';

interface AnalyticsViewProps {
  tasks: Task[];
  stats: TaskStats;
}

export const AnalyticsView: React.FC<AnalyticsViewProps> = ({ tasks, stats }) => {
  // Distribuição por Categoria
  const categoryData = CATEGORIES.map((cat) => {
    const catTasks = tasks.filter(
      (t) => t.category.toLowerCase() === cat.id.toLowerCase()
    );
    const total = catTasks.length;
    const completed = catTasks.filter((t) => t.completed).length;
    const percentage = stats.total > 0 ? Math.round((total / stats.total) * 100) : 0;
    return {
      ...cat,
      total,
      completed,
      percentage,
    };
  }).filter((c) => c.total > 0);

  // Distribuição por Prioridade
  const priorityData = [
    {
      id: 'ALTA',
      label: 'Alta',
      total: tasks.filter((t) => t.priority === 'ALTA').length,
      completed: tasks.filter((t) => t.priority === 'ALTA' && t.completed).length,
      color: 'bg-rose-500',
      lightBg: 'bg-rose-50',
      textColor: 'text-rose-700',
    },
    {
      id: 'MEDIA',
      label: 'Média',
      total: tasks.filter((t) => t.priority === 'MEDIA').length,
      completed: tasks.filter((t) => t.priority === 'MEDIA' && t.completed).length,
      color: 'bg-amber-500',
      lightBg: 'bg-amber-50',
      textColor: 'text-amber-700',
    },
    {
      id: 'BAIXA',
      label: 'Baixa',
      total: tasks.filter((t) => t.priority === 'BAIXA').length,
      completed: tasks.filter((t) => t.priority === 'BAIXA' && t.completed).length,
      color: 'bg-sky-500',
      lightBg: 'bg-sky-50',
      textColor: 'text-sky-700',
    },
  ];

  return (
    <div className="space-y-6 sm:space-y-8 animate-fade-in">
      {/* Header com mensagem motivacional */}
      <div className="bg-gradient-to-r from-indigo-600 via-indigo-700 to-slate-800 rounded-3xl p-6 sm:p-8 text-white shadow-lg relative overflow-hidden">
        <div className="relative z-10 max-w-xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/15 backdrop-blur-xs text-xs font-semibold mb-3">
            <Zap className="w-3.5 h-3.5 text-amber-300" />
            <span>Dashboard de Desempenho</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            Análises e Métricas de Produtividade
          </h2>
          <p className="text-indigo-100 text-sm mt-2 leading-relaxed">
            Acompanhe o progresso das suas entregas, identifique gargalos e veja como seu tempo
            está distribuído entre diferentes categorias.
          </p>
        </div>
        <div className="absolute right-6 bottom-4 sm:bottom-6 opacity-10 sm:opacity-20 pointer-events-none">
          <TrendingUp className="w-48 h-48" />
        </div>
      </div>

      {/* Grid de 4 Cards de Métricas */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Total */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs">
          <div className="flex items-center justify-between text-slate-500">
            <span className="text-xs font-bold uppercase tracking-wider">Volume Total</span>
            <TrendingUp className="w-4 h-4 text-indigo-500" />
          </div>
          <p className="text-3xl font-black text-slate-900 mt-2">{stats.total}</p>
          <p className="text-xs text-slate-400 mt-1">tarefas cadastradas</p>
        </div>

        {/* Taxa de Conclusão */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs">
          <div className="flex items-center justify-between text-slate-500">
            <span className="text-xs font-bold uppercase tracking-wider">Taxa de Sucesso</span>
            <Award className="w-4 h-4 text-emerald-500" />
          </div>
          <p className="text-3xl font-black text-slate-900 mt-2">{stats.completionRate}%</p>
          <p className="text-xs text-emerald-600 font-medium mt-1">
            {stats.completed} de {stats.total} finalizadas
          </p>
        </div>

        {/* Em Aberto */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs">
          <div className="flex items-center justify-between text-slate-500">
            <span className="text-xs font-bold uppercase tracking-wider">Foco Atual</span>
            <Clock className="w-4 h-4 text-amber-500" />
          </div>
          <p className="text-3xl font-black text-slate-900 mt-2">{stats.pending}</p>
          <p className="text-xs text-amber-600 font-medium mt-1">tarefas pendentes</p>
        </div>

        {/* Atrasadas */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs">
          <div className="flex items-center justify-between text-slate-500">
            <span className="text-xs font-bold uppercase tracking-wider">Atenção</span>
            <AlertTriangle className="w-4 h-4 text-rose-500" />
          </div>
          <p className="text-3xl font-black text-slate-900 mt-2">{stats.overdue}</p>
          <p className="text-xs text-rose-600 font-medium mt-1">com prazo expirado</p>
        </div>
      </div>

      {/* Gráficos de Categorias e Prioridades */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Distribuição por Categoria */}
        <div className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-xs">
          <div className="flex items-center justify-between mb-5">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-indigo-50 flex items-center justify-center text-indigo-600">
                <PieChart className="w-4 h-4" />
              </div>
              <h3 className="text-base font-bold text-slate-900">Distribuição por Categoria</h3>
            </div>
            <span className="text-xs text-slate-400 font-medium">{categoryData.length} categorias ativas</span>
          </div>

          {categoryData.length === 0 ? (
            <p className="text-xs text-slate-400 text-center py-8">Nenhuma tarefa para exibir estatísticas.</p>
          ) : (
            <div className="space-y-4">
              {categoryData.map((cat) => (
                <div key={cat.id} className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs font-semibold">
                    <span className="flex items-center gap-2 text-slate-700">
                      <span className={`w-2.5 h-2.5 rounded-full ${cat.color.dot}`} />
                      {cat.label}
                    </span>
                    <span className="text-slate-500">
                      {cat.completed}/{cat.total} concluídas ({cat.percentage}%)
                    </span>
                  </div>
                  <div className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden flex">
                    <div
                      className={`${cat.color.dot} h-full rounded-full transition-all duration-500`}
                      style={{ width: `${cat.percentage}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Distribuição por Nível de Prioridade */}
        <div className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-xs">
          <div className="flex items-center justify-between mb-5">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-indigo-50 flex items-center justify-center text-indigo-600">
                <BarChart className="w-4 h-4" />
              </div>
              <h3 className="text-base font-bold text-slate-900">Status por Prioridade</h3>
            </div>
          </div>

          <div className="space-y-4">
            {priorityData.map((p) => {
              const completionRate = p.total > 0 ? Math.round((p.completed / p.total) * 100) : 0;
              return (
                <div key={p.id} className="p-4 rounded-2xl bg-slate-50 border border-slate-100">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <span className={`w-2.5 h-2.5 rounded-full ${p.color}`} />
                      <span className="text-xs font-bold text-slate-800 uppercase">
                        Prioridade {p.label}
                      </span>
                    </div>
                    <span className="text-xs font-bold text-slate-700">
                      {p.completed} de {p.total} ({completionRate}%)
                    </span>
                  </div>
                  <div className="w-full bg-slate-200 h-2 rounded-full overflow-hidden">
                    <div
                      className={`${p.color} h-full rounded-full transition-all duration-500`}
                      style={{ width: `${completionRate}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
