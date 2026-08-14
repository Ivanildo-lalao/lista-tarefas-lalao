import React, { useState, useEffect } from 'react';
import { Task, Priority } from '../../types/task';
import { CATEGORIES, PRIORITY_CONFIG } from '../../utils/constants';
import { getTodayDateString } from '../../utils/dateUtils';
import { Modal } from '../ui/Modal';
import { Button } from '../ui/Button';
import { Calendar, Tag, AlertCircle } from 'lucide-react';

interface TaskModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (taskData: Omit<Task, 'id' | 'createdAt'> | Task) => void;
  editingTask?: Task | null;
}

export const TaskModal: React.FC<TaskModalProps> = ({
  isOpen,
  onClose,
  onSave,
  editingTask,
}) => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('Trabalho');
  const [priority, setPriority] = useState<Priority>('MEDIA');
  const [dueDate, setDueDate] = useState(getTodayDateString());
  const [errors, setErrors] = useState<{ title?: string; dueDate?: string }>({});

  useEffect(() => {
    if (editingTask) {
      setTitle(editingTask.title);
      setDescription(editingTask.description || '');
      setCategory(editingTask.category);
      setPriority(editingTask.priority);
      setDueDate(editingTask.dueDate || getTodayDateString());
    } else {
      setTitle('');
      setDescription('');
      setCategory('Trabalho');
      setPriority('MEDIA');
      setDueDate(getTodayDateString());
    }
    setErrors({});
  }, [editingTask, isOpen]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const newErrors: { title?: string; dueDate?: string } = {};
    if (!title.trim()) {
      newErrors.title = 'Por favor, informe o título da tarefa.';
    }
    if (!dueDate) {
      newErrors.dueDate = 'Por favor, selecione uma data de vencimento.';
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    if (editingTask) {
      onSave({
        ...editingTask,
        title: title.trim(),
        description: description.trim(),
        category,
        priority,
        dueDate,
      });
    } else {
      onSave({
        title: title.trim(),
        description: description.trim(),
        category,
        priority,
        dueDate,
        completed: false,
      });
    }

    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={editingTask ? 'Editar Tarefa' : 'Nova Tarefa'}
      subtitle={
        editingTask
          ? 'Altere as informações da sua tarefa'
          : 'Preencha os dados para criar uma nova tarefa'
      }
      maxWidth="lg"
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Título */}
        <div>
          <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
            Título da Tarefa <span className="text-rose-500">*</span>
          </label>
          <input
            type="text"
            placeholder="Ex: Concluir apresentação para reunião"
            value={title}
            onChange={(e) => {
              setTitle(e.target.value);
              if (errors.title) setErrors((prev) => ({ ...prev, title: undefined }));
            }}
            className={`w-full px-3.5 py-2.5 text-sm bg-slate-50 border rounded-xl focus:bg-white focus:outline-none transition-all ${
              errors.title
                ? 'border-rose-300 focus:ring-2 focus:ring-rose-400'
                : 'border-slate-200 focus:ring-2 focus:ring-indigo-500'
            }`}
            autoFocus
          />
          {errors.title && (
            <p className="text-xs text-rose-500 mt-1 flex items-center gap-1">
              <AlertCircle className="w-3.5 h-3.5" />
              {errors.title}
            </p>
          )}
        </div>

        {/* Descrição */}
        <div>
          <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
            Descrição / Detalhes (Opcional)
          </label>
          <textarea
            placeholder="Adicione notas, links ou instruções adicionais..."
            rows={3}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all resize-none"
          />
        </div>

        {/* Categoria e Prioridade (Grid) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {/* Categoria */}
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5 flex items-center gap-1">
              <Tag className="w-3.5 h-3.5 text-slate-400" />
              Categoria
            </label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl text-slate-800 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500 cursor-pointer transition-all"
            >
              {CATEGORIES.map((cat) => (
                <option key={cat.id} value={cat.id}>
                  {cat.label}
                </option>
              ))}
            </select>
          </div>

          {/* Prioridade */}
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
              Prioridade
            </label>
            <div className="grid grid-cols-3 gap-1.5">
              {(['BAIXA', 'MEDIA', 'ALTA'] as Priority[]).map((p) => {
                const isSelected = priority === p;
                const config = PRIORITY_CONFIG[p];
                return (
                  <button
                    key={p}
                    type="button"
                    onClick={() => setPriority(p)}
                    className={`py-2 px-2 text-xs font-bold rounded-xl border transition-all text-center cursor-pointer ${
                      isSelected
                        ? `${config.bg} ${config.text} ${config.border} ring-2 ring-indigo-500 shadow-xs`
                        : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100'
                    }`}
                  >
                    {config.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Data de Vencimento */}
        <div>
          <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5 flex items-center gap-1">
            <Calendar className="w-3.5 h-3.5 text-slate-400" />
            Data de Vencimento <span className="text-rose-500">*</span>
          </label>
          <input
            type="date"
            value={dueDate}
            onChange={(e) => {
              setDueDate(e.target.value);
              if (errors.dueDate) setErrors((prev) => ({ ...prev, dueDate: undefined }));
            }}
            className={`w-full px-3.5 py-2.5 text-sm bg-slate-50 border rounded-xl focus:bg-white focus:outline-none transition-all cursor-pointer ${
              errors.dueDate
                ? 'border-rose-300 focus:ring-2 focus:ring-rose-400'
                : 'border-slate-200 focus:ring-2 focus:ring-indigo-500'
            }`}
          />
          {errors.dueDate && (
            <p className="text-xs text-rose-500 mt-1 flex items-center gap-1">
              <AlertCircle className="w-3.5 h-3.5" />
              {errors.dueDate}
            </p>
          )}
        </div>

        {/* Botões de Ação */}
        <div className="flex items-center justify-end gap-2.5 pt-4 border-t border-slate-100">
          <Button type="button" variant="secondary" onClick={onClose}>
            Cancelar
          </Button>
          <Button type="submit" variant="primary">
            {editingTask ? 'Salvar Alterações' : 'Criar Tarefa'}
          </Button>
        </div>
      </form>
    </Modal>
  );
};
