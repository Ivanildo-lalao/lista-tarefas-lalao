import { describe, it, expect, beforeEach } from 'vitest';
import { taskService } from './taskService';
import { STORAGE_KEY } from '../utils/constants';

describe('taskService - Camada de Dados e Persistência', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('deve inicializar com as tarefas de demonstração quando o storage estiver vazio', async () => {
    const tasks = await taskService.getTasks();
    expect(tasks.length).toBeGreaterThan(0);
    expect(localStorage.getItem(STORAGE_KEY)).not.toBeNull();
  });

  it('deve criar uma nova tarefa e persisti-la com ID único', async () => {
    const newTask = await taskService.createTask({
      title: 'Tarefa de Teste Automatizado',
      description: 'Descrição do teste',
      category: 'Trabalho',
      priority: 'ALTA',
      dueDate: '2026-08-20',
      completed: false,
    });

    expect(newTask.id).toBeDefined();
    expect(newTask.title).toBe('Tarefa de Teste Automatizado');
    expect(newTask.createdAt).toBeDefined();

    const tasks = await taskService.getTasks();
    const found = tasks.find((t) => t.id === newTask.id);
    expect(found).toBeDefined();
    expect(found?.title).toBe('Tarefa de Teste Automatizado');
  });

  it('deve atualizar uma tarefa existente', async () => {
    const created = await taskService.createTask({
      title: 'Tarefa Original',
      category: 'Estudos',
      priority: 'BAIXA',
      dueDate: '2026-08-25',
      completed: false,
    });

    const updated = await taskService.updateTask(created.id, {
      title: 'Tarefa Editada com Sucesso',
      priority: 'ALTA',
    });

    expect(updated.title).toBe('Tarefa Editada com Sucesso');
    expect(updated.priority).toBe('ALTA');
    expect(updated.updatedAt).toBeDefined();
  });

  it('deve alternar o status de conclusão da tarefa', async () => {
    const created = await taskService.createTask({
      title: 'Tarefa Toggle',
      category: 'Pessoal',
      priority: 'MEDIA',
      dueDate: '2026-08-15',
      completed: false,
    });

    expect(created.completed).toBe(false);

    const toggled = await taskService.toggleTask(created.id);
    expect(toggled.completed).toBe(true);

    const toggledBack = await taskService.toggleTask(created.id);
    expect(toggledBack.completed).toBe(false);
  });

  it('deve excluir uma tarefa por ID', async () => {
    const created = await taskService.createTask({
      title: 'Tarefa para Exclusão',
      category: 'Finanças',
      priority: 'ALTA',
      dueDate: '2026-08-18',
      completed: false,
    });

    await taskService.deleteTask(created.id);
    const tasks = await taskService.getTasks();
    const found = tasks.find((t) => t.id === created.id);
    expect(found).toBeUndefined();
  });
});
