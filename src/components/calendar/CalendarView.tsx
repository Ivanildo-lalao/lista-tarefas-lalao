import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Calendar as CalendarIcon, Plus } from 'lucide-react';
import { Task } from '../../types/task';
import {
  MONTH_NAMES_PT,
  WEEK_DAYS_SHORT_PT,
  getTodayDateString,
} from '../../utils/dateUtils';
import { TaskItem } from '../tasks/TaskItem';
import { Button } from '../ui/Button';

interface CalendarViewProps {
  tasks: Task[];
  onToggle: (id: string) => void;
  onEdit: (task: Task) => void;
  onDelete: (id: string) => void;
  onOpenNewTaskWithDate: (dateStr: string) => void;
}

export const CalendarView: React.FC<CalendarViewProps> = ({
  tasks,
  onToggle,
  onEdit,
  onDelete,
  onOpenNewTaskWithDate,
}) => {
  const todayStr = getTodayDateString();
  const [currentDate, setCurrentDate] = useState(() => new Date());
  const [selectedDateStr, setSelectedDateStr] = useState<string>(todayStr);

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  const handlePrevMonth = () => {
    setCurrentDate(new Date(year, month - 1, 1));
  };

  const handleNextMonth = () => {
    setCurrentDate(new Date(year, month + 1, 1));
  };

  const handleJumpToday = () => {
    const now = new Date();
    setCurrentDate(now);
    setSelectedDateStr(todayStr);
  };

  // Montagem da matriz de dias do mês
  const firstDayOfMonth = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  // Dias do mês anterior para preenchimento do grid
  const daysInPrevMonth = new Date(year, month, 0).getDate();
  const prevMonthDays = Array.from(
    { length: firstDayOfMonth },
    (_, i) => daysInPrevMonth - firstDayOfMonth + i + 1
  );

  // Dias do mês atual
  const currentMonthDays = Array.from({ length: daysInMonth }, (_, i) => i + 1);

  // Dias do próximo mês para completar 35 ou 42 células no grid
  const totalCells = Math.ceil((firstDayOfMonth + daysInMonth) / 7) * 7;
  const nextMonthDays = Array.from(
    { length: totalCells - (firstDayOfMonth + daysInMonth) },
    (_, i) => i + 1
  );

  // Tarefas da data selecionada
  const tasksForSelectedDate = tasks.filter((t) => t.dueDate === selectedDateStr);

  return (
    <div className="space-y-6 sm:space-y-8 animate-fade-in">
      {/* Calendar Header Card */}
      <div className="bg-white p-5 sm:p-6 rounded-3xl border border-slate-200/80 shadow-xs">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-indigo-50 flex items-center justify-center text-indigo-600">
              <CalendarIcon className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-slate-900">
                {MONTH_NAMES_PT[month]} <span className="text-slate-400 font-normal">{year}</span>
              </h2>
              <p className="text-xs text-slate-500">Visualize seus prazos organizados por dia</p>
            </div>
          </div>

          <div className="flex items-center gap-2 self-start sm:self-auto">
            <Button variant="secondary" size="sm" onClick={handleJumpToday}>
              Hoje
            </Button>
            <div className="flex items-center rounded-xl border border-slate-200 bg-slate-50 p-0.5">
              <button
                onClick={handlePrevMonth}
                className="p-1.5 text-slate-600 hover:text-slate-900 hover:bg-white rounded-lg transition-all cursor-pointer"
                aria-label="Mês anterior"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                onClick={handleNextMonth}
                className="p-1.5 text-slate-600 hover:text-slate-900 hover:bg-white rounded-lg transition-all cursor-pointer"
                aria-label="Próximo mês"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Days of Week Header */}
        <div className="grid grid-cols-7 gap-1 sm:gap-2 mb-2 text-center">
          {WEEK_DAYS_SHORT_PT.map((dayName, idx) => (
            <div
              key={idx}
              className={`text-xs font-bold py-2 ${
                idx === 0 || idx === 6 ? 'text-slate-400' : 'text-slate-600'
              }`}
            >
              {dayName}
            </div>
          ))}
        </div>

        {/* Calendar Days Grid */}
        <div className="grid grid-cols-7 gap-1 sm:gap-2">
          {/* Dias Mês Anterior */}
          {prevMonthDays.map((d) => (
            <div
              key={`prev-${d}`}
              className="min-h-[64px] sm:min-h-[80px] p-1.5 sm:p-2 rounded-xl bg-slate-50/50 text-slate-300 text-xs font-semibold flex flex-col justify-between cursor-not-allowed select-none"
            >
              <span>{d}</span>
            </div>
          ))}

          {/* Dias Mês Atual */}
          {currentMonthDays.map((dayNum) => {
            const formattedMonth = String(month + 1).padStart(2, '0');
            const formattedDay = String(dayNum).padStart(2, '0');
            const dayKey = `${year}-${formattedMonth}-${formattedDay}`;

            const isToday = dayKey === todayStr;
            const isSelected = dayKey === selectedDateStr;
            const dayTasks = tasks.filter((t) => t.dueDate === dayKey);
            const pendingDayTasks = dayTasks.filter((t) => !t.completed);

            return (
              <button
                key={dayKey}
                onClick={() => setSelectedDateStr(dayKey)}
                className={`min-h-[64px] sm:min-h-[80px] p-1.5 sm:p-2 rounded-xl text-left border flex flex-col justify-between transition-all cursor-pointer select-none ${
                  isSelected
                    ? 'border-indigo-600 bg-indigo-50/50 shadow-xs ring-2 ring-indigo-500'
                    : isToday
                    ? 'border-indigo-200 bg-indigo-50/20 hover:border-indigo-400'
                    : 'border-slate-100 hover:border-slate-300 bg-white hover:bg-slate-50/70'
                }`}
              >
                <div className="flex items-center justify-between w-full">
                  <span
                    className={`text-xs font-bold w-5 h-5 flex items-center justify-center rounded-full ${
                      isToday
                        ? 'bg-indigo-600 text-white'
                        : isSelected
                        ? 'text-indigo-700 font-extrabold'
                        : 'text-slate-700'
                    }`}
                  >
                    {dayNum}
                  </span>
                  {dayTasks.length > 0 && (
                    <span
                      className={`text-[10px] font-bold px-1.5 py-0.2 rounded-full ${
                        pendingDayTasks.length > 0
                          ? 'bg-amber-100 text-amber-800'
                          : 'bg-emerald-100 text-emerald-800'
                      }`}
                    >
                      {dayTasks.length}
                    </span>
                  )}
                </div>

                {/* Marcadores de tarefas */}
                <div className="flex items-center gap-1 mt-1 overflow-hidden">
                  {dayTasks.slice(0, 3).map((t, idx) => (
                    <span
                      key={idx}
                      className={`w-1.5 h-1.5 rounded-full shrink-0 ${
                        t.completed ? 'bg-emerald-500' : 'bg-indigo-500'
                      }`}
                    />
                  ))}
                  {dayTasks.length > 3 && (
                    <span className="text-[9px] text-slate-400 font-bold">+{dayTasks.length - 3}</span>
                  )}
                </div>
              </button>
            );
          })}

          {/* Dias Próximo Mês */}
          {nextMonthDays.map((d) => (
            <div
              key={`next-${d}`}
              className="min-h-[64px] sm:min-h-[80px] p-1.5 sm:p-2 rounded-xl bg-slate-50/50 text-slate-300 text-xs font-semibold flex flex-col justify-between cursor-not-allowed select-none"
            >
              <span>{d}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Lista de Tarefas do Dia Selecionado */}
      <div className="bg-white p-5 sm:p-6 rounded-3xl border border-slate-200/80 shadow-xs">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-100 mb-4">
          <div>
            <h3 className="text-base font-bold text-slate-900">
              Tarefas para {new Date(selectedDateStr + 'T00:00:00').toLocaleDateString('pt-BR', { dateStyle: 'full' })}
            </h3>
            <p className="text-xs text-slate-500">
              {tasksForSelectedDate.length} {tasksForSelectedDate.length === 1 ? 'tarefa' : 'tarefas'} nesta data
            </p>
          </div>

          <Button
            variant="outline"
            size="sm"
            icon={<Plus className="w-3.5 h-3.5 stroke-[2.5]" />}
            onClick={() => onOpenNewTaskWithDate(selectedDateStr)}
          >
            Adicionar neste dia
          </Button>
        </div>

        {tasksForSelectedDate.length === 0 ? (
          <div className="text-center py-10">
            <p className="text-sm font-semibold text-slate-700">Nenhuma tarefa agendada para este dia.</p>
            <p className="text-xs text-slate-400 mt-1">Clique no botão acima para adicionar uma nova tarefa.</p>
          </div>
        ) : (
          <div className="space-y-2.5">
            {tasksForSelectedDate.map((task) => (
              <TaskItem
                key={task.id}
                task={task}
                onToggle={onToggle}
                onEdit={onEdit}
                onDelete={onDelete}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
