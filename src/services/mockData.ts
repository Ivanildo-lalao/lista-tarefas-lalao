import { Task } from '../types/task';
import { getTodayDateString } from '../utils/dateUtils';

const today = new Date();
const addDays = (days: number) => {
  const d = new Date(today);
  d.setDate(d.getDate() + days);
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
};

export const INITIAL_TASKS: Task[] = [
  {
    id: 'task-1',
    title: 'Finalizar relatório financeiro mensal',
    description: 'Consolidar as planilhas de receitas e despesas do último trimestre para apresentação da diretoria.',
    category: 'Trabalho',
    priority: 'ALTA',
    dueDate: getTodayDateString(),
    completed: false,
    createdAt: new Date(Date.now() - 3600000 * 24).toISOString(),
  },
  {
    id: 'task-2',
    title: 'Revisar módulo de React e TypeScript',
    description: 'Estudar padrões avançados de custom hooks e otimização de renderização.',
    category: 'Estudos',
    priority: 'MEDIA',
    dueDate: addDays(1),
    completed: false,
    createdAt: new Date(Date.now() - 3600000 * 48).toISOString(),
  },
  {
    id: 'task-3',
    title: 'Treino funcional e corrida no parque',
    description: 'Fazer 45 minutos de corrida moderada e alongamento.',
    category: 'Saúde',
    priority: 'BAIXA',
    dueDate: getTodayDateString(),
    completed: true,
    createdAt: new Date(Date.now() - 3600000 * 12).toISOString(),
  },
  {
    id: 'task-4',
    title: 'Planejar viagem de férias em família',
    description: 'Pesquisar passagens aéreas, pousadas e roteiros gastronômicos.',
    category: 'Pessoal',
    priority: 'MEDIA',
    dueDate: addDays(4),
    completed: false,
    createdAt: new Date(Date.now() - 3600000 * 72).toISOString(),
  },
  {
    id: 'task-5',
    title: 'Organizar faturas e investimentos',
    description: 'Pagar boleto da internet e aplicar reserva no Tesouro Direto.',
    category: 'Finanças',
    priority: 'ALTA',
    dueDate: addDays(2),
    completed: false,
    createdAt: new Date(Date.now() - 3600000 * 10).toISOString(),
  },
];
