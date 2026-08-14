import { Task } from '../types/task';
import { STORAGE_KEY } from '../utils/constants';
import { INITIAL_TASKS } from './mockData';

/**
 * Camada de abstração de serviço para tarefas (Data Repository).
 * 
 * Atualmente gerencia os dados através do LocalStorage do navegador.
 * Pronta para substituição direta por Supabase Client (ex: supabase.from('tasks').select('*')).
 */
export const taskService = {
  /**
   * Obtém todas as tarefas persistidas
   */
  async getTasks(): Promise<Task[]> {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (!stored) {
        // Inicializa com dados de demonstração
        localStorage.setItem(STORAGE_KEY, JSON.stringify(INITIAL_TASKS));
        return INITIAL_TASKS;
      }
      return JSON.parse(stored) as Task[];
    } catch (error) {
      console.error('Erro ao ler tarefas do LocalStorage:', error);
      return INITIAL_TASKS;
    }
  },

  /**
   * Salva a lista completa de tarefas
   */
  async saveAll(tasks: Task[]): Promise<void> {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
    } catch (error) {
      console.error('Erro ao salvar tarefas no LocalStorage:', error);
      throw error;
    }
  },

  /**
   * Cria uma nova tarefa
   */
  async createTask(newTaskData: Omit<Task, 'id' | 'createdAt'>): Promise<Task> {
    const tasks = await this.getTasks();
    const newTask: Task = {
      ...newTaskData,
      id: 'task_' + Date.now() + '_' + Math.random().toString(36).substring(2, 7),
      createdAt: new Date().toISOString(),
    };
    const updated = [newTask, ...tasks];
    await this.saveAll(updated);
    return newTask;
  },

  /**
   * Atualiza uma tarefa existente
   */
  async updateTask(id: string, updates: Partial<Task>): Promise<Task> {
    const tasks = await this.getTasks();
    let updatedTask: Task | null = null;

    const updated = tasks.map((task) => {
      if (task.id === id) {
        updatedTask = {
          ...task,
          ...updates,
          updatedAt: new Date().toISOString(),
        };
        return updatedTask;
      }
      return task;
    });

    if (!updatedTask) {
      throw new Error(`Tarefa com ID ${id} não encontrada`);
    }

    await this.saveAll(updated);
    return updatedTask;
  },

  /**
   * Alterna o estado de conclusão de uma tarefa
   */
  async toggleTask(id: string): Promise<Task> {
    const tasks = await this.getTasks();
    const target = tasks.find((t) => t.id === id);
    if (!target) {
      throw new Error(`Tarefa com ID ${id} não encontrada`);
    }

    return this.updateTask(id, { completed: !target.completed });
  },

  /**
   * Exclui uma tarefa por ID
   */
  async deleteTask(id: string): Promise<void> {
    const tasks = await this.getTasks();
    const updated = tasks.filter((t) => t.id !== id);
    await this.saveAll(updated);
  },

  /**
   * Restaura os dados para o conjunto inicial de exemplo
   */
  async resetToSampleData(): Promise<Task[]> {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(INITIAL_TASKS));
    return INITIAL_TASKS;
  },

  /**
   * Exporta tarefas em formato JSON para download
   */
  exportTasksJSON(tasks: Task[]): void {
    const dataStr = 'data:text/json;charset=utf-8,' + encodeURIComponent(JSON.stringify(tasks, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute('href', dataStr);
    downloadAnchor.setAttribute('download', `taskflow_backup_${new Date().toISOString().slice(0, 10)}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  },

  /**
   * Importa tarefas a partir de JSON
   */
  async importTasks(newTasks: Task[]): Promise<Task[]> {
    await this.saveAll(newTasks);
    return newTasks;
  },
};
