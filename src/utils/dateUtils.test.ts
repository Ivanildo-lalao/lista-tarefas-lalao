import { describe, it, expect } from 'vitest';
import {
  formatDatePtBR,
  getRelativeDueDateStatus,
  getTodayDateString,
} from './dateUtils';

describe('dateUtils - Utilitários de Data em pt-BR', () => {
  it('deve formatar data YYYY-MM-DD em pt-BR', () => {
    const formatted = formatDatePtBR('2026-12-25');
    expect(formatted).toContain('25');
    expect(formatted).toContain('2026');
  });

  it('deve identificar corretamente a data de "Hoje"', () => {
    const todayStr = getTodayDateString();
    const status = getRelativeDueDateStatus(todayStr);

    expect(status.isToday).toBe(true);
    expect(status.label).toBe('Hoje');
    expect(status.isOverdue).toBe(false);
  });

  it('deve identificar corretamente tarefas atrasadas', () => {
    const status = getRelativeDueDateStatus('2020-01-01');
    expect(status.isOverdue).toBe(true);
    expect(status.label).toContain('Atrasada');
  });
});
