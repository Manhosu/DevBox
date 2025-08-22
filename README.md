# DevBox 🚀

Sistema web completo para desenvolvedores - Centralize suas ferramentas de desenvolvimento em um só lugar com design hacker elegante e dark mode.

![DevBox](https://img.shields.io/badge/DevBox-v1.0.0-00ff88?style=for-the-badge)
![React](https://img.shields.io/badge/React-18.2.0-61DAFB?style=for-the-badge&logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5.8.3-3178C6?style=for-the-badge&logo=typescript)
![Node.js](https://img.shields.io/badge/Node.js-20.9.0-339933?style=for-the-badge&logo=node.js)

## 🌟 Características

### Design Moderno
- **Dark Mode** predominante com tema hacker/terminal
- **Fonte monospace** JetBrains Mono para interface de desenvolvimento
- **Animações fluidas** com Framer Motion
- **Efeitos de glow** e design minimalista
- **Layout responsivo** com Tailwind CSS

### Funcionalidades Principais
- **Home Page** atrativa com animações de scroll
- **Sistema de autenticação** completo (login/cadastro)
- **Dashboard** com WebViews de ferramentas integradas
- **Editor Replit** embutido e funcional
- **Templates de projetos** prontos para usar
- **API REST** completa com TypeScript
- **Banco de dados** SQLite com Prisma ORM

## 🛠️ Tecnologias

### Frontend
- **React 18** + **TypeScript**
- **Vite** como bundler
- **Tailwind CSS** para styling
- **Framer Motion** para animações
- **Zustand** para gerenciamento de estado
- **React Hook Form** para formulários
- **Lucide React** para ícones
- **Axios** para requisições HTTP

### Backend
- **Node.js** + **Express** + **TypeScript**
- **Prisma ORM** com banco SQLite
- **JWT** para autenticação
- **bcrypt** para hash de senhas
- **CORS** e middleware de segurança

## 🚀 Instalação e Execução

### Pré-requisitos
- Node.js 20.9+ 
- npm ou yarn

### 1. Clone o repositório
```bash
git clone <repository-url>
cd DevBox
```

### 2. Instale as dependências
```bash
# Instalar dependências do projeto raiz
npm install

# Instalar dependências do frontend e backend
npm run install:all
```

### 3. Configure o banco de dados
```bash
cd backend
npx prisma generate
npx prisma db push
npx ts-node src/utils/seedDatabase.ts
```

### 4. Inicie a aplicação
```bash
# Volte para a raiz do projeto
cd ..

# Inicie frontend e backend simultaneamente
npm run dev
```

### 5. Acesse a aplicação
- **Frontend**: http://localhost:5173
- **Backend**: http://localhost:3001
- **Health Check**: http://localhost:3001/api/health

## 📁 Estrutura do Projeto

```
DevBox/
├── frontend/                 # React + Vite + TypeScript
│   ├── src/
│   │   ├── components/       # Componentes reutilizáveis
│   │   │   ├── Sidebar.tsx
│   │   │   ├── WebViewModal.tsx
│   │   │   ├── TemplateCard.tsx
│   │   │   └── ProtectedRoute.tsx
│   │   ├── pages/           # Páginas principais
│   │   │   ├── Home.tsx
│   │   │   ├── Login.tsx
│   │   │   ├── Register.tsx
│   │   │   └── Dashboard.tsx
│   │   ├── stores/          # Zustand stores
│   │   │   ├── authStore.ts
│   │   │   └── toolsStore.ts
│   │   ├── types/           # TypeScript types
│   │   ├── utils/           # Funções utilitárias
│   │   └── styles/          # CSS e Tailwind
│   ├── public/
│   └── package.json
│
├── backend/                 # Node.js + Express + TypeScript
│   ├── src/
│   │   ├── routes/          # Rotas da API
│   │   │   ├── auth.ts
│   │   │   ├── tools.ts
│   │   │   ├── templates.ts
│   │   │   └── projects.ts
│   │   ├── middleware/      # Middleware customizado
│   │   │   └── auth.ts
│   │   ├── utils/           # Funções utilitárias
│   │   │   └── seedDatabase.ts
│   │   └── index.ts         # Entrada principal
│   ├── prisma/              # Schema do banco
│   │   └── schema.prisma
│   └── package.json
│
└── package.json             # Scripts do projeto raiz
```

## 🎯 Funcionalidades Implementadas

### ✅ Home Page
- Design moderno com animações fluidas
- Seção hero com efeitos de glow
- Cards de features animados
- Footer elegante
- Call-to-action destacado

### ✅ Autenticação
- Formulários de login e cadastro
- Validação completa frontend/backend
- JWT tokens seguros
- Persistência de sessão
- Middleware de proteção de rotas

### ✅ Dashboard
- Sidebar navegável com estatísticas
- Grid de ferramentas com WebViews
- Seção de templates de projetos
- Editor Replit integrado
- Sistema de busca
- Modais fluidos para ferramentas

### ✅ WebViews Integradas
- **Replit**: Editor de código
- **GitHub**: Repositórios
- **Figma**: Design colaborativo
- **Vercel**: Deploy de aplicações
- **Supabase**: Backend as a Service
- **Railway**: Infraestrutura
- **Canva**: Design gráfico
- **Trae**: Assistente de código AI

### ✅ Templates de Projetos
- React App moderno
- Node.js API REST
- Blog NextJS
- E-commerce completo
- Dashboard administrativo
- Landing page responsiva

### ✅ Backend API
- Autenticação completa
- CRUD de ferramentas
- Sistema de favoritos
- Gerenciamento de templates
- Projetos do usuário
- Banco de dados populado

## 🎨 Design System

### Cores
- **Background**: #0a0a0a (dark-900)
- **Cards**: #111111 (dark-800)
- **Borders**: #262626 (dark-600)
- **Accent**: #00ff88 (terminal green)
- **Text**: #ffffff com variações

### Tipografia
- **Títulos**: JetBrains Mono (monospace)
- **Corpo**: Inter (sans-serif)
- **Efeitos**: Text shadows e glow

### Componentes
- **Buttons**: Primary e Secondary com animações
- **Cards**: Hover effects e borders gradient
- **Inputs**: Focus states com accent color
- **Modals**: Backdrop blur e animações

## 🔧 Scripts Disponíveis

```bash
# Desenvolvimento
npm run dev              # Inicia frontend e backend
npm run dev:frontend     # Apenas frontend
npm run dev:backend      # Apenas backend

# Build
npm run build            # Build completo
npm run build:frontend   # Build frontend
npm run build:backend    # Build backend

# Banco de dados
cd backend
npm run prisma:generate  # Gerar Prisma Client
npm run prisma:push      # Aplicar schema
npm run prisma:studio    # Interface visual do banco
```

## 🛡️ Segurança

- Autenticação JWT segura
- Hash de senhas com bcrypt
- Middleware de rate limiting
- Helmet para headers de segurança
- Validação de dados de entrada
- CORS configurado

## 🌐 API Endpoints

### Autenticação
- `POST /api/auth/login` - Login do usuário
- `POST /api/auth/register` - Cadastro do usuário

### Ferramentas
- `GET /api/tools` - Listar todas as ferramentas
- `GET /api/tools/favorites` - Ferramentas favoritas do usuário
- `POST /api/tools/favorites/:id` - Toggle favorito

### Templates
- `GET /api/templates` - Listar templates
- `GET /api/templates/:id` - Detalhes do template

### Projetos
- `GET /api/projects` - Projetos do usuário
- `POST /api/projects` - Criar novo projeto
- `PATCH /api/projects/:id/deploy` - Atualizar status de deploy

## 🎯 Próximos Passos

- [ ] Integração real com APIs das ferramentas
- [ ] Sistema de deploy automático
- [ ] Notificações em tempo real
- [ ] Modo colaborativo
- [ ] Temas personalizáveis
- [ ] Plugins e extensões
- [ ] Métricas e analytics
- [ ] PWA (Progressive Web App)

## 🤝 Contribuição

1. Fork o projeto
2. Crie uma branch para sua feature (`git checkout -b feature/AmazingFeature`)
3. Commit suas mudanças (`git commit -m 'Add some AmazingFeature'`)
4. Push para a branch (`git push origin feature/AmazingFeature`)
5. Abra um Pull Request

## 📄 Licença

Este projeto está sob a licença MIT. Veja o arquivo [LICENSE](LICENSE) para detalhes.

## 🎖️ Créditos

Desenvolvido com ❤️ por DevBox Team

---

**DevBox** - Centralize suas ferramentas de desenvolvimento 🚀