import React from 'react';
import { LogOut, RotateCcw, AlertTriangle } from 'lucide-react';
import { Modal } from '../ui/Modal';
import { Button } from '../ui/Button';

interface LogoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirmLogout: () => void;
  onResetData: () => void;
}

export const LogoutModal: React.FC<LogoutModalProps> = ({
  isOpen,
  onClose,
  onConfirmLogout,
  onResetData,
}) => {
  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Encerrar Sessão"
      subtitle="Escolha como deseja prosseguir"
      maxWidth="sm"
    >
      <div className="space-y-4">
        <div className="flex items-start gap-3 p-3.5 bg-emerald-50 border border-emerald-100 rounded-xl text-emerald-800 text-xs">
          <AlertTriangle className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
          <p>
            Suas tarefas estão armazenadas com segurança na nuvem (Supabase) e estarão disponíveis
            no seu próximo acesso.
          </p>
        </div>

        <div className="space-y-2 pt-2">
          <Button
            variant="danger"
            size="md"
            className="w-full justify-center"
            icon={<LogOut className="w-4 h-4" />}
            onClick={onConfirmLogout}
          >
            Sair do Aplicativo
          </Button>

          <Button
            variant="secondary"
            size="md"
            className="w-full justify-center"
            icon={<RotateCcw className="w-4 h-4" />}
            onClick={onResetData}
          >
            Restaurar Tarefas de Exemplo
          </Button>

          <Button
            variant="ghost"
            size="md"
            className="w-full justify-center"
            onClick={onClose}
          >
            Voltar
          </Button>
        </div>
      </div>
    </Modal>
  );
};
