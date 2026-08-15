<div align="center">

# ✅ TaskFlow

**Gerenciador Moderno de Tarefas & Produtividade com Autenticação e Nuvem**

![React](https://img.shields.io/badge/React-18.3-61DAFB?style=for-the-badge&logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5.7-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-6.2-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![TailwindCSS](https://img.shields.io/badge/Tailwind_CSS-4.0-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)
![Supabase](https://img.shields.io/badge/Supabase-Database%20%26%20Auth-3ECF8E?style=for-the-badge&logo=supabase&logoColor=white)

</div>

---

## 📋 Sobre o Projeto

O **TaskFlow** é uma aplicação web completa e moderna para gerenciamento de tarefas, controle de prazos e acompanhamento de produtividade pessoal e profissional.

O projeto conta com autenticação robusta (Email e Senha) e sincronização em nuvem em tempo real através do **Supabase**, utilizando políticas de segurança de linha (**Row Level Security - RLS**) no PostgreSQL para garantir que cada usuário tenha acesso estritamente aos seus próprios dados.

---

## ✨ Funcionalidades

| Recurso | Descrição |
|---|---|
| 🔐 **Autenticação Segura** | Cadastro, login e persistência de sessão com Supabase Auth |
| 🛡️ **Isolamento de Dados (RLS)** | Políticas no banco PostgreSQL que isolam as tarefas por `user_id` |
| ➕ **CRUD Completo** | Criar, editar, marcar como concluída e excluir tarefas |
| 🏷️ **Categorias Personalizadas** | Trabalho, Estudos, Saúde, Pessoal, Finanças e Geral |
| 🚦 **Prioridades com Badges** | Alta, Média e Baixa — com diferenciação visual e ordenação |
| 📅 **Controle de Vencimentos** | Alertas visuais para tarefas vencidas ou para hoje |
| 🔍 **Filtros e Busca em Tempo Real** | Filtragem combinada por status, categoria, prioridade e texto |
| 📊 **Dashboard de Analytics** | Gráficos interativos, taxa de conclusão e progresso |
| 🗓️ **Visualização em Calendário** | Calendário mensal com distribuição de tarefas por data |
| 🎉 **Feedback & Celebração** | Efeito com confetti ao concluir todas as tarefas e notificações Toast |
| 💾 **Backup JSON** | Exportação dos dados para arquivo local a qualquer momento |
| 📱 **Design Responsivo & Fluido** | Interface otimizada para dispositivos móveis, tablets e desktops |

---

## 🛠️ Stack Tecnológica

- **Frontend Core:** [React 18](https://react.dev/) + [TypeScript 5](https://www.typescriptlang.org/)
- **Build Tool:** [Vite 6](https://vitejs.dev/)
- **Estilização:** [Tailwind CSS v4](https://tailwindcss.com/)
- **Backend & Auth:** [Supabase](https://supabase.com/) (`@supabase/supabase-js`)
- **Ícones:** [Lucide React](https://lucide.dev/)
- **Micro-interações:** [Canvas Confetti](https://www.npmjs.com/package/canvas-confetti)
- **Testes:** [Vitest](https://vitest.dev/) + [Testing Library](https://testing-library.com/)

---

## 🚀 Como Executar Localmente

### 1. Pré-requisitos
- [Node.js](https://nodejs.org/) (versão 18 ou superior)
- [npm](https://www.npmjs.com/) ou [pnpm](https://pnpm.io/)
- Uma conta no [Supabase](https://supabase.com/) com um projeto configurado

### 2. Clonar o Repositório
```bash
git clone https://github.com/Ivanildo-lalao/lista-tarefas-lalao.git
cd lista-tarefas-lalao
```

### 3. Instalar Dependências
```bash
npm install
```

### 4. Configurar Variáveis de Ambiente
Crie um arquivo `.env` na raiz do projeto baseado no `.env.example`:

```bash
cp .env.example .env
```

Preencha as variáveis com as credenciais do seu projeto Supabase:
```env
VITE_APP_NAME=TaskFlow
VITE_APP_VERSION=1.0.0
VITE_SUPABASE_URL=https://seu-projeto.supabase.co
VITE_SUPABASE_ANON_KEY=sua-chave-anon-publica
```

### 5. Executar em Modo de Desenvolvimento
```bash
npm run dev
```
Acesse a aplicação em `http://localhost:5173`.

---

## 🗄️ Estrutura do Banco de Dados (Supabase)

Caso deseje replicar a tabela e as regras de segurança no seu banco de dados:

```sql
-- Criação da tabela de tarefas
CREATE TABLE IF NOT EXISTS tasks (
  id TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  description TEXT,
  category TEXT NOT NULL DEFAULT 'Geral',
  priority TEXT NOT NULL CHECK (priority IN ('ALTA', 'MEDIA', 'BAIXA')) DEFAULT 'MEDIA',
  due_date TEXT,
  completed BOOLEAN NOT NULL DEFAULT FALSE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL
);

-- Habilitação do Row Level Security
ALTER TABLE tasks ENABLE ROW LEVEL SECURITY;

-- Políticas de RLS por usuário autenticado
CREATE POLICY "users_select_own" ON tasks FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "users_insert_own" ON tasks FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "users_update_own" ON tasks FOR UPDATE USING (auth.uid() = user_id);
CREATE POLICY "users_delete_own" ON tasks FOR DELETE USING (auth.uid() = user_id);
```

---

## 🧪 Scripts Disponíveis

```bash
# Servidor de desenvolvimento
npm run dev

# Verificação de tipos e build de produção
npm run build

# Pré-visualizar build localmente
npm run preview

# Executar testes unitários
npm test
```

---

## 🗂️ Estrutura do Projeto

```
lista-tarefas-lalao/
├── src/
│   ├── components/
│   │   ├── analytics/         # Visualizações de dados e gráficos
│   │   ├── auth/              # Tela de Login/Cadastro e Modal de Logout
│   │   ├── calendar/          # Visão mensal de calendário
│   │   ├── layout/            # Navbar, Header e rodapé
│   │   ├── tasks/             # Lista, Cards, Modais e Filtros de Tarefas
│   │   └── ui/                # Componentes base (Botões, Toasts, Badges)
│   ├── contexts/
│   │   └── AuthContext.tsx    # Provedor global de autenticação e sessão
│   ├── lib/
│   │   └── supabase.ts        # Cliente singleton do Supabase
│   ├── services/
│   │   ├── taskService.ts     # Data Repository desacoplado
│   │   └── mockData.ts        # Conjunto inicial de dados
│   ├── types/
│   │   └── task.ts            # Definições de tipos TypeScript
│   ├── utils/                 # Formatadores e helpers de data
│   ├── App.tsx                # Gerenciamento de rotas autenticadas e estado
│   ├── main.tsx               # Bootstrap com AuthProvider
│   └── index.css              # Design System Tailwind CSS
├── .env.example               # Template limpo de variáveis de ambiente
├── .gitignore                 # Regras de exclusão de arquivos sensíveis/build
├── package.json               # Dependências e scripts
└── tsconfig.json              # Configurações do compilador TypeScript
```

---

## 📄 Licença

Este projeto é distribuído sob a licença **MIT**.

---

<div align="center">

Desenvolvido com 💜 por **[Ivanildo Lalão](https://github.com/Ivanildo-lalao)**

</div>
