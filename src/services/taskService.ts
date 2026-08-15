import { Task } from '../types/task';
import { supabase } from '../lib/supabase';
import { INITIAL_TASKS } from './mockData';

// ─── Helpers de mapeamento (snake_case DB ↔ camelCase TS) ────────────────────

interface TaskRow {
  id: string;
  title: string;
  description: string | null;
  category: string;
  priority: string;
  due_date: string | null;
  completed: boolean;
  created_at: string;
  updated_at: string | null;
  user_id: string;
}

function rowToTask(row: TaskRow): Task {
  return {
    id: row.id,
    title: row.title,
    description: row.description ?? undefined,
    category: row.category,
    priority: row.priority as Task['priority'],
    dueDate: row.due_date ?? '',
    completed: row.completed,
    createdAt: row.created_at,
    updatedAt: row.updated_at ?? undefined,
  };
}

/** Retorna o user_id do usuário autenticado (lança erro se não autenticado). */
async function getCurrentUserId(): Promise<string> {
  const { data } = await supabase.auth.getUser();
  if (!data.user) throw new Error('Usuário não autenticado.');
  return data.user.id;
}

// ─── Service ─────────────────────────────────────────────────────────────────

/**
 * Camada de abstração de serviço para tarefas (Data Repository).
 *
 * Persiste os dados no Supabase via supabase-js.
 * As RLS policies garantem isolamento por usuário autenticado.
 * Projeto: lista-tarefas-lalao (sa-east-1)
 */
export const taskService = {
  /**
   * Obtém todas as tarefas do usuário autenticado.
   * Se o banco estiver vazio para este usuário, inicializa com dados de demonstração.
   */
  async getTasks(): Promise<Task[]> {
    const { data, error } = await supabase
      .from('tasks')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) throw error;

    if (!data || data.length === 0) {
      return this.resetToSampleData();
    }

    return (data as TaskRow[]).map(rowToTask);
  },

  /**
   * Salva a lista completa de tarefas via upsert.
   * Usado no "desfazer exclusão".
   */
  async saveAll(tasks: Task[]): Promise<void> {
    const userId = await getCurrentUserId();

    const rows = tasks.map((t) => ({
      id: t.id,
      title: t.title,
      description: t.description ?? null,
      category: t.category,
      priority: t.priority,
      due_date: t.dueDate || null,
      completed: t.completed,
      created_at: t.createdAt,
      updated_at: t.updatedAt ?? null,
      user_id: userId,
    }));

    const { error } = await supabase.from('tasks').upsert(rows, { onConflict: 'id' });
    if (error) throw error;
  },

  /**
   * Cria uma nova tarefa vinculada ao usuário autenticado.
   */
  async createTask(newTaskData: Omit<Task, 'id' | 'createdAt'>): Promise<Task> {
    const userId = await getCurrentUserId();

    const newTask: Task = {
      ...newTaskData,
      id: 'task_' + Date.now() + '_' + Math.random().toString(36).substring(2, 7),
      createdAt: new Date().toISOString(),
    };

    const { error } = await supabase.from('tasks').insert({
      id: newTask.id,
      title: newTask.title,
      description: newTask.description ?? null,
      category: newTask.category,
      priority: newTask.priority,
      due_date: newTask.dueDate || null,
      completed: newTask.completed,
      created_at: newTask.createdAt,
      user_id: userId,
    });

    if (error) throw error;
    return newTask;
  },

  /**
   * Atualiza uma tarefa existente.
   */
  async updateTask(id: string, updates: Partial<Task>): Promise<Task> {
    const row: Record<string, unknown> = { updated_at: new Date().toISOString() };
    if (updates.title !== undefined) row.title = updates.title;
    if (updates.description !== undefined) row.description = updates.description ?? null;
    if (updates.category !== undefined) row.category = updates.category;
    if (updates.priority !== undefined) row.priority = updates.priority;
    if (updates.dueDate !== undefined) row.due_date = updates.dueDate || null;
    if (updates.completed !== undefined) row.completed = updates.completed;

    const { data, error } = await supabase
      .from('tasks')
      .update(row)
      .eq('id', id)
      .select()
      .single();

    if (error) throw error;
    if (!data) throw new Error(`Tarefa com ID ${id} não encontrada`);

    return rowToTask(data as TaskRow);
  },

  /**
   * Alterna o estado de conclusão de uma tarefa.
   */
  async toggleTask(id: string): Promise<Task> {
    const { data: current, error: fetchError } = await supabase
      .from('tasks')
      .select('completed')
      .eq('id', id)
      .single();

    if (fetchError) throw fetchError;

    return this.updateTask(id, { completed: !current.completed });
  },

  /**
   * Exclui uma tarefa por ID.
   */
  async deleteTask(id: string): Promise<void> {
    const { error } = await supabase.from('tasks').delete().eq('id', id);
    if (error) throw error;
  },

  /**
   * Restaura as tarefas de exemplo para o usuário atual.
   */
  async resetToSampleData(): Promise<Task[]> {
    const userId = await getCurrentUserId();

    await supabase.from('tasks').delete().neq('id', '');

    const rows = INITIAL_TASKS.map((t) => ({
      id: t.id,
      title: t.title,
      description: t.description ?? null,
      category: t.category,
      priority: t.priority,
      due_date: t.dueDate || null,
      completed: t.completed,
      created_at: t.createdAt,
      user_id: userId,
    }));

    const { error } = await supabase.from('tasks').insert(rows);
    if (error) throw error;

    return INITIAL_TASKS;
  },

  /**
   * Exporta tarefas em formato JSON para download.
   */
  exportTasksJSON(tasks: Task[]): void {
    const dataStr =
      'data:text/json;charset=utf-8,' + encodeURIComponent(JSON.stringify(tasks, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute('href', dataStr);
    downloadAnchor.setAttribute(
      'download',
      `taskflow_backup_${new Date().toISOString().slice(0, 10)}.json`
    );
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  },

  /**
   * Importa tarefas a partir de JSON.
   */
  async importTasks(newTasks: Task[]): Promise<Task[]> {
    await this.saveAll(newTasks);
    return newTasks;
  },
};
