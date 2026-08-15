import { useState, useEffect, useMemo } from 'react';
import confetti from 'canvas-confetti';
import {
  Task,
  FilterStatus,
  NavigationTab,
  TaskStats,
  ToastNotification,
  Priority,
} from './types/task';
import { taskService } from './services/taskService';
import { useAuth } from './contexts/AuthContext';
import { LoginPage } from './components/auth/LoginPage';
import { Navbar } from './components/layout/Navbar';
import { HeaderStats } from './components/layout/HeaderStats';
import { TaskFilters } from './components/tasks/TaskFilters';
import { TaskList } from './components/tasks/TaskList';
import { TaskModal } from './components/tasks/TaskModal';
import { AnalyticsView } from './components/analytics/AnalyticsView';
import { CalendarView } from './components/calendar/CalendarView';
import { LogoutModal } from './components/auth/LogoutModal';
import { ToastContainer } from './components/ui/Toast';
import { getTodayDateString } from './utils/dateUtils';
import { Download, RefreshCw } from 'lucide-react';

export function App() {
  const { user, isLoading: isAuthLoading, signOut } = useAuth();
  const [tasks, setTasks] = useState<Task[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // Navegação
  const [currentTab, setCurrentTab] = useState<NavigationTab>('TAREFAS');

  // Filtros
  const [statusFilter, setStatusFilter] = useState<FilterStatus>('TODAS');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [selectedPriority, setSelectedPriority] = useState('');
  const [sortBy, setSortBy] = useState<'dueDate' | 'priority' | 'createdAt'>('dueDate');

  // Modais
  const [isTaskModalOpen, setIsTaskModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const [isLogoutModalOpen, setIsLogoutModalOpen] = useState(false);

  // Toasts
  const [toasts, setToasts] = useState<ToastNotification[]>([]);

  // Carregar tarefas quando o usuário estiver autenticado
  useEffect(() => {
    if (!user) return;
    async function loadTasks() {
      try {
        setIsLoading(true);
        const data = await taskService.getTasks();
        setTasks(data);
      } catch (err) {
        console.error(err);
        showToast({
          type: 'error',
          title: 'Erro ao carregar tarefas',
          message: 'Não foi possível carregar os dados salvos.',
        });
      } finally {
        setIsLoading(false);
      }
    }
    loadTasks();
  }, [user]);

  // Adicionar Toast
  const showToast = (toastData: Omit<ToastNotification, 'id'>) => {
    const id = 'toast_' + Date.now() + '_' + Math.random().toString(36).substring(2, 5);
    const newToast = { ...toastData, id };
    setToasts((prev) => [...prev, newToast]);

    setTimeout(() => {
      dismissToast(id);
    }, 4000);
  };

  const dismissToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  // Efeito de celebração quando todas as tarefas são concluídas
  const triggerCelebration = () => {
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#4f46e5', '#10b981', '#f59e0b', '#ec4899'],
    });
  };

  // Handlers CRUD
  const handleSaveTask = async (taskData: Omit<Task, 'id' | 'createdAt'> | Task) => {
    try {
      if ('id' in taskData && taskData.id) {
        // Atualização
        const updated = await taskService.updateTask(taskData.id, taskData);
        setTasks((prev) => prev.map((t) => (t.id === updated.id ? updated : t)));
        showToast({
          type: 'success',
          title: 'Tarefa atualizada',
          message: `"${updated.title}" foi salva com sucesso.`,
        });
      } else {
        // Criação
        const created = await taskService.createTask(taskData);
        setTasks((prev) => [created, ...prev]);
        showToast({
          type: 'success',
          title: 'Tarefa criada!',
          message: `"${created.title}" foi adicionada à sua lista.`,
        });
      }
    } catch (err) {
      console.error(err);
      showToast({
        type: 'error',
        title: 'Erro ao salvar tarefa',
        message: 'Ocorreu um erro ao persistir as alterações.',
      });
    }
  };

  const handleToggleTask = async (id: string) => {
    try {
      const updated = await taskService.toggleTask(id);
      setTasks((prev) => {
        const next = prev.map((t) => (t.id === id ? updated : t));
        const allCompleted = next.length > 0 && next.every((t) => t.completed);
        if (updated.completed && allCompleted) {
          triggerCelebration();
        }
        return next;
      });

      showToast({
        type: updated.completed ? 'success' : 'info',
        title: updated.completed ? 'Tarefa concluída!' : 'Tarefa reaberta',
        message: `"${updated.title}" marcada como ${
          updated.completed ? 'concluída' : 'pendente'
        }.`,
      });
    } catch (err) {
      console.error(err);
      showToast({
        type: 'error',
        title: 'Erro ao alternar status',
      });
    }
  };

  const handleDeleteTask = async (id: string) => {
    const taskToDelete = tasks.find((t) => t.id === id);
    if (!taskToDelete) return;

    try {
      await taskService.deleteTask(id);
      setTasks((prev) => prev.filter((t) => t.id !== id));

      showToast({
        type: 'info',
        title: 'Tarefa excluída',
        message: `"${taskToDelete.title}" foi removida.`,
        action: {
          label: 'Desfazer',
          onClick: async () => {
            await taskService.saveAll([...tasks]);
            setTasks(tasks);
            showToast({
              type: 'success',
              title: 'Ação desfeita',
              message: 'Tarefa restaurada com sucesso.',
            });
          },
        },
      });
    } catch (err) {
      console.error(err);
      showToast({
        type: 'error',
        title: 'Erro ao excluir tarefa',
      });
    }
  };

  const handleOpenEdit = (task: Task) => {
    setEditingTask(task);
    setIsTaskModalOpen(true);
  };

  const handleOpenNewTask = () => {
    setEditingTask(null);
    setIsTaskModalOpen(true);
  };

  const handleOpenNewTaskWithDate = (dateStr: string) => {
    setEditingTask({
      id: '',
      title: '',
      category: 'Trabalho',
      priority: 'MEDIA',
      dueDate: dateStr,
      completed: false,
      createdAt: new Date().toISOString(),
    });
    setIsTaskModalOpen(true);
  };

  const handleResetSampleData = async () => {
    try {
      const reset = await taskService.resetToSampleData();
      setTasks(reset);
      setIsLogoutModalOpen(false);
      showToast({
        type: 'success',
        title: 'Dados restaurados',
        message: 'A lista foi preenchida com as tarefas de exemplo.',
      });
    } catch (err) {
      console.error(err);
    }
  };

  const handleConfirmLogout = async () => {
    setIsLogoutModalOpen(false);
    await signOut();
  };

  const handleClearFilters = () => {
    setStatusFilter('TODAS');
    setSearchQuery('');
    setSelectedCategory('');
    setSelectedPriority('');
  };

  // Cálculo de Estatísticas
  const stats: TaskStats = useMemo(() => {
    const total = tasks.length;
    const completed = tasks.filter((t) => t.completed).length;
    const pending = total - completed;
    const todayStr = getTodayDateString();
    const overdue = tasks.filter(
      (t) => !t.completed && t.dueDate && t.dueDate < todayStr
    ).length;
    const completionRate = total > 0 ? Math.round((completed / total) * 100) : 0;

    return { total, completed, pending, overdue, completionRate };
  }, [tasks]);

  // Filtragem e Ordenação das Tarefas
  const filteredTasks = useMemo(() => {
    return tasks
      .filter((task) => {
        // Filtro de Status
        if (statusFilter === 'PENDENTES' && task.completed) return false;
        if (statusFilter === 'CONCLUIDAS' && !task.completed) return false;

        // Filtro de Categoria
        if (
          selectedCategory &&
          task.category.toLowerCase() !== selectedCategory.toLowerCase()
        ) {
          return false;
        }

        // Filtro de Prioridade
        if (selectedPriority && task.priority !== selectedPriority) {
          return false;
        }

        // Filtro de Busca (Título ou Descrição)
        if (searchQuery.trim()) {
          const q = searchQuery.toLowerCase();
          const matchTitle = task.title.toLowerCase().includes(q);
          const matchDesc = task.description?.toLowerCase().includes(q) || false;
          if (!matchTitle && !matchDesc) return false;
        }

        return true;
      })
      .sort((a, b) => {
        if (sortBy === 'dueDate') {
          if (!a.dueDate) return 1;
          if (!b.dueDate) return -1;
          return a.dueDate.localeCompare(b.dueDate);
        }
        if (sortBy === 'priority') {
          const priorityWeights: Record<Priority, number> = {
            ALTA: 3,
            MEDIA: 2,
            BAIXA: 1,
          };
          return priorityWeights[b.priority] - priorityWeights[a.priority];
        }
        // createdAt
        return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
      });
  }, [tasks, statusFilter, selectedCategory, selectedPriority, searchQuery, sortBy]);

  const hasActiveFilters =
    statusFilter !== 'TODAS' ||
    searchQuery.trim() !== '' ||
    selectedCategory !== '' ||
    selectedPriority !== '';

  // Exibe tela de loading enquanto verifica a sessão
  if (isAuthLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin" />
          <p className="text-sm font-medium text-slate-500">Verificando sessão...</p>
        </div>
      </div>
    );
  }

  // Redireciona para login se não autenticado
  if (!user) {
    return <LoginPage />;
  }

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-800">
      {/* Header e Barra de Navegação */}
      <Navbar
        currentTab={currentTab}
        onTabChange={setCurrentTab}
        onOpenNewTaskModal={handleOpenNewTask}
        onOpenLogoutModal={() => setIsLogoutModalOpen(true)}
        pendingCount={stats.pending}
        userEmail={user.email}
      />

      {/* Conteúdo Principal */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        {/* Cards de Métricas e Produtividade */}
        <HeaderStats stats={stats} />

        {isLoading ? (
          <div className="flex flex-col items-center justify-center py-20">
            <div className="w-10 h-10 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin" />
            <p className="text-sm font-medium text-slate-500 mt-4">Carregando suas tarefas...</p>
          </div>
        ) : (
          <>
            {/* Visualização: TAREFAS */}
            {currentTab === 'TAREFAS' && (
              <div className="animate-fade-in">
                <TaskFilters
                  statusFilter={statusFilter}
                  onStatusChange={setStatusFilter}
                  searchQuery={searchQuery}
                  onSearchChange={setSearchQuery}
                  selectedCategory={selectedCategory}
                  onCategoryChange={setSelectedCategory}
                  selectedPriority={selectedPriority}
                  onPriorityChange={setSelectedPriority}
                  sortBy={sortBy}
                  onSortByChange={setSortBy}
                  counts={{
                    total: stats.total,
                    pending: stats.pending,
                    completed: stats.completed,
                  }}
                  onClearFilters={handleClearFilters}
                />

                <TaskList
                  tasks={filteredTasks}
                  hasFilters={hasActiveFilters}
                  onToggle={handleToggleTask}
                  onEdit={handleOpenEdit}
                  onDelete={handleDeleteTask}
                  onClearFilters={handleClearFilters}
                  onOpenNewTask={handleOpenNewTask}
                />
              </div>
            )}

            {/* Visualização: ANÁLISES */}
            {currentTab === 'ANALISES' && (
              <AnalyticsView tasks={tasks} stats={stats} />
            )}

            {/* Visualização: CALENDÁRIO */}
            {currentTab === 'CALENDARIO' && (
              <CalendarView
                tasks={tasks}
                onToggle={handleToggleTask}
                onEdit={handleOpenEdit}
                onDelete={handleDeleteTask}
                onOpenNewTaskWithDate={handleOpenNewTaskWithDate}
              />
            )}
          </>
        )}
      </main>

      {/* Rodapé Moderno */}
      <footer className="border-t border-slate-200/80 bg-white/80 py-6 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div className="flex items-center gap-2">
            <span className="font-bold text-slate-700">TaskFlow</span>
            <span>•</span>
            <span>Persistência na Nuvem</span>
            <span className="hidden sm:inline">•</span>
            <span className="hidden sm:inline bg-emerald-50 text-emerald-700 px-2 py-0.5 rounded-md font-semibold">
              ☁️ Supabase Conectado
            </span>
          </div>

          <div className="flex items-center gap-4">
            <button
              onClick={() => taskService.exportTasksJSON(tasks)}
              className="flex items-center gap-1 hover:text-indigo-600 font-medium transition-colors cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Exportar Backup (JSON)</span>
            </button>
            <button
              onClick={handleResetSampleData}
              className="flex items-center gap-1 hover:text-indigo-600 font-medium transition-colors cursor-pointer"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>Restaurar Padrão</span>
            </button>
          </div>
        </div>
      </footer>

      {/* Modal de Criação / Edição */}
      <TaskModal
        isOpen={isTaskModalOpen}
        onClose={() => setIsTaskModalOpen(false)}
        onSave={handleSaveTask}
        editingTask={editingTask}
      />

      {/* Modal de Logout / Sair */}
      <LogoutModal
        isOpen={isLogoutModalOpen}
        onClose={() => setIsLogoutModalOpen(false)}
        onConfirmLogout={handleConfirmLogout}
        onResetData={handleResetSampleData}
      />

      {/* Notificações Toast */}
      <ToastContainer toasts={toasts} onDismiss={dismissToast} />
    </div>
  );
}

export default App;
