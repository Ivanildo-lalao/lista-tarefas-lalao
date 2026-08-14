<div align="center">

# ✅ TaskFlow

**Gerenciador Moderno de Tarefas** — Organize, priorize e acompanhe sua produtividade com estilo.

![React](https://img.shields.io/badge/React-18.3-61DAFB?style=for-the-badge&logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5.7-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-6.2-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![TailwindCSS](https://img.shields.io/badge/Tailwind_CSS-4.0-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)

</div>

---

## 📋 Sobre o Projeto

O **TaskFlow** é uma aplicação web de gerenciamento de tarefas moderna, desenvolvida com foco em produtividade, performance e experiência do usuário. Os dados são persistidos localmente via **LocalStorage**, sem necessidade de backend ou cadastro — o que garante privacidade total e funcionamento 100% offline.

A arquitetura foi planejada para futura migração transparente para **Supabase** (banco de dados em nuvem), com a camada de serviço (`taskService`) já abstraída como um Data Repository.

---

## ✨ Funcionalidades

| Recurso | Descrição |
|---|---|
| ➕ **CRUD Completo** | Criar, editar, visualizar e excluir tarefas |
| 🏷️ **Categorias** | Trabalho, Estudos, Saúde, Pessoal, Finanças |
| 🚦 **Prioridades** | Alta, Média e Baixa — com indicadores visuais |
| 📅 **Datas de Vencimento** | Alertas de tarefas em atraso |
| 🔍 **Busca e Filtros** | Filtrar por status, categoria, prioridade e texto |
| 📊 **Analytics** | Métricas de produtividade com gráficos e taxas de conclusão |
| 🗓️ **Calendário** | Visualização mensal de tarefas com navegação |
| 🎉 **Celebração** | Animação de confetti ao concluir todas as tarefas |
| 💾 **Exportar JSON** | Backup local de todas as tarefas |
| ↩️ **Desfazer Exclusão** | Toast com ação de restaurar tarefa excluída |
| 📱 **Responsivo** | Layout adaptado para mobile, tablet e desktop |

---

## 🛠️ Stack Tecnológica

- **[React 18](https://react.dev/)** — UI reativa com Hooks
- **[TypeScript 5](https://www.typescriptlang.org/)** — Tipagem estática e segurança de código
- **[Vite 6](https://vitejs.dev/)** — Build ultrarrápido e dev server com HMR
- **[Tailwind CSS v4](https://tailwindcss.com/)** — Estilização utilitária moderna
- **[Lucide React](https://lucide.dev/)** — Biblioteca de ícones SVG
- **[Canvas Confetti](https://www.npmjs.com/package/canvas-confetti)** — Animação de celebração
- **[Vitest](https://vitest.dev/)** + **[Testing Library](https://testing-library.com/)** — Testes unitários

---

## 🚀 Como Executar Localmente

### Pré-requisitos

- [Node.js](https://nodejs.org/) v18 ou superior
- [npm](https://www.npmjs.com/) v9 ou superior

### Instalação

```bash
# 1. Clone o repositório
git clone https://github.com/Ivanildo-lalao/lista-tarefas-lalao.git

# 2. Acesse a pasta do projeto
cd lista-tarefas-lalao

# 3. Instale as dependências
npm install

# 4. Inicie o servidor de desenvolvimento
npm run dev
```

Abra [http://localhost:5173](http://localhost:5173) no seu navegador.

---

## 🧪 Testes

```bash
# Executar todos os testes
npm test

# Executar testes em modo watch
npm run test -- --watch

# Cobertura de código
npm run test -- --coverage
```

---

## 📦 Build de Produção

```bash
# Gerar bundle otimizado na pasta /dist
npm run build

# Pré-visualizar o build localmente
npm run preview
```

---

## 🗂️ Estrutura do Projeto

```
lista-tarefas-lalao/
├── public/                    # Arquivos estáticos públicos
├── src/
│   ├── components/            # Componentes React reutilizáveis
│   │   ├── analytics/         # Gráficos e métricas
│   │   ├── auth/              # Modal de logout/sessão
│   │   ├── calendar/          # Visualização de calendário
│   │   ├── layout/            # Navbar, Header de Stats
│   │   ├── tasks/             # CRUD de tarefas
│   │   └── ui/                # Toast, botões, inputs
│   ├── services/
│   │   ├── taskService.ts     # Data Repository (LocalStorage → Supabase-ready)
│   │   └── mockData.ts        # Dados de exemplo iniciais
│   ├── types/
│   │   └── task.ts            # Tipos e interfaces TypeScript
│   ├── utils/
│   │   ├── constants.ts       # Constantes globais
│   │   └── dateUtils.ts       # Helpers de data
│   ├── App.tsx                # Componente raiz + estado global
│   ├── main.tsx               # Ponto de entrada da aplicação
│   └── index.css              # Estilos globais
├── .env.example               # Template de variáveis de ambiente
├── .gitignore                 # Arquivos ignorados pelo Git
├── index.html                 # HTML raiz do Vite
├── package.json               # Dependências e scripts
├── tsconfig.json              # Configuração TypeScript
├── vite.config.ts             # Configuração do Vite
└── vitest.config.ts           # Configuração de testes
```

---

## 🔮 Roadmap (Próximas Funcionalidades)

- [ ] 🔐 Autenticação com Supabase Auth
- [ ] ☁️ Sincronização em nuvem via Supabase Database
- [ ] 🔔 Notificações push para tarefas com prazo
- [ ] 🌙 Modo escuro (Dark Mode)
- [ ] 🔁 Tarefas recorrentes
- [ ] 👥 Compartilhamento de listas com equipes
- [ ] 📤 Importar tarefas via arquivo JSON

---

## 🤝 Contribuindo

Contribuições são bem-vindas! Siga os passos:

1. Faça um **fork** do projeto
2. Crie uma branch: `git checkout -b feature/minha-feature`
3. Faça seus commits: `git commit -m 'feat: adiciona minha feature'`
4. Envie para o GitHub: `git push origin feature/minha-feature`
5. Abra um **Pull Request**

---

## 📄 Licença

Este projeto está sob a licença **MIT**. Veja o arquivo [LICENSE](LICENSE) para mais detalhes.

---

<div align="center">

Desenvolvido por **[Ivanildo Lalão](https://github.com/Ivanildo-lalao)** • 2026

⭐ Se este projeto te ajudou, deixe uma estrela!

</div>
