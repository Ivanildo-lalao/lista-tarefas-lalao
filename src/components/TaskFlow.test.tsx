import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import App from '../App';

// Mock do confetti para evitar chamadas de canvas em jsdom
vi.mock('canvas-confetti', () => ({
  default: vi.fn(),
}));

describe('TaskFlow - Testes de Integração e Interface do Usuário', () => {
  it('deve renderizar a aplicação e as estatísticas iniciais', async () => {
    render(<App />);

    await waitFor(() => {
      expect(screen.getByText(/Total de Tarefas/i)).toBeInTheDocument();
      expect(screen.getByText(/Pendentes/i)).toBeInTheDocument();
      expect(screen.getByText(/Concluídas/i)).toBeInTheDocument();
    });
  });

  it('deve abrir o modal de nova tarefa e cadastrar com sucesso', async () => {
    render(<App />);

    // Clica no botão "+ Nova Tarefa"
    const newBtn = screen.getByRole('button', { name: /Nova Tarefa/i });
    fireEvent.click(newBtn);

    expect(screen.getByText(/Criar Tarefa/i)).toBeInTheDocument();

    // Preenche o formulário
    const titleInput = screen.getByPlaceholderText(/Ex: Concluir apresentação para reunião/i);
    fireEvent.change(titleInput, { target: { value: 'Comprar materiais de escritório' } });

    // Submete o formulário
    const submitBtn = screen.getByRole('button', { name: /Criar Tarefa/i });
    fireEvent.click(submitBtn);

    // Verifica se a nova tarefa aparece na tela
    await waitFor(() => {
      expect(screen.getByText('Comprar materiais de escritório')).toBeInTheDocument();
    });
  });

  it('deve alternar a conclusão de uma tarefa ao clicar no título ou checkbox', async () => {
    render(<App />);

    await waitFor(() => {
      expect(screen.getByText('Finalizar relatório financeiro mensal')).toBeInTheDocument();
    });

    const taskTitle = screen.getByText('Finalizar relatório financeiro mensal');
    fireEvent.click(taskTitle);

    // Aguarda a re-renderização e verifica que a classe line-through foi aplicada
    await waitFor(() => {
      const updatedTitle = screen.getByText('Finalizar relatório financeiro mensal');
      expect(updatedTitle).toHaveClass('line-through');
    });
  });

  it('deve navegar entre as abas Tarefas, Análises e Calendário', async () => {
    render(<App />);

    // Clica na aba "Análises"
    const analisesBtns = screen.getAllByText('Análises');
    fireEvent.click(analisesBtns[0]);

    await waitFor(() => {
      expect(screen.getByText(/Análises e Métricas de Produtividade/i)).toBeInTheDocument();
      expect(screen.getByText(/Distribuição por Categoria/i)).toBeInTheDocument();
    });

    // Clica na aba "Calendário"
    const calendarioBtns = screen.getAllByText('Calendário');
    fireEvent.click(calendarioBtns[0]);

    await waitFor(() => {
      expect(screen.getByText(/Visualize seus prazos organizados por dia/i)).toBeInTheDocument();
    });

    // Volta para a aba "Tarefas"
    const tarefasBtns = screen.getAllByText('Tarefas');
    fireEvent.click(tarefasBtns[0]);

    await waitFor(() => {
      expect(screen.getByPlaceholderText(/Pesquisar por título ou descrição.../i)).toBeInTheDocument();
    });
  });

  it('deve filtrar as tarefas ao digitar na barra de pesquisa', async () => {
    render(<App />);

    await waitFor(() => {
      expect(screen.getByText('Finalizar relatório financeiro mensal')).toBeInTheDocument();
    });

    const searchInput = screen.getByPlaceholderText(/Pesquisar por título ou descrição.../i);
    fireEvent.change(searchInput, { target: { value: 'financeiro' } });

    await waitFor(() => {
      expect(screen.getByText('Finalizar relatório financeiro mensal')).toBeInTheDocument();
      expect(screen.queryByText('Revisar módulo de React e TypeScript')).not.toBeInTheDocument();
    });
  });
});
