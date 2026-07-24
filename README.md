# 🚀 PaceOn — Plataforma Web de Gerenciamento de Projetos e Tarefas

O **PaceOn** é uma plataforma moderna e responsiva inspirada no Trello, otimizada para hospedagem e deploy serverless na **Netlify** com **Netlify Functions**. A aplicação combina uma interface Kanban intuitiva e altamente fluida (Drag and Drop) com ganchos nativos para automações externas via **n8n** e notificações de tarefas via **WhatsApp API (Evolution API / Meta Cloud API)**.

---

## 📁 1. Estrutura Completa de Pastas

```
paceon/
├── db/
│   └── schema.sql                 # Schema PostgreSQL/Supabase com tabelas, índices e dados iniciais
├── netlify/
│   └── functions/
│       ├── boards.ts              # Function Serverless: CRUD e busca de quadros
│       ├── cards.ts               # Function Serverless: Manipulação de cartões e acionamento de eventos
│       ├── webhook.ts             # Function Serverless: Endpoint para receber webhooks externos (n8n)
│       └── whatsapp-notify.ts     # Function Serverless: Disparo de notificações via WhatsApp
├── public/
│   └── favicon.svg                # Favicon vetorial oficial da marca
├── src/
│   ├── components/
│   │   ├── Board/
│   │   │   ├── BoardView.tsx      # Quadro visual Kanban e suporte a Drag and Drop
│   │   │   ├── KanbanList.tsx     # Colunas dinâmicas (A Fazer, Em Andamento, Concluído)
│   │   │   └── CardItem.tsx       # Item individual do cartão com badges e etiquetas
│   │   ├── CardModal/
│   │   │   ├── CardModal.tsx      # Modal de edição completa (detalhes, prazos e automações)
│   │   │   ├── ChecklistSection.tsx # Lista de verificação com barra de progresso
│   │   │   ├── DueDateBadge.tsx   # Badge inteligente de prazos (com alerta de atraso)
│   │   │   └── LabelPicker.tsx    # Seletor de etiquetas coloridas
│   │   ├── Integrations/
│   │   │   └── AutomationSettingsModal.tsx # Painel de configuração n8n & WhatsApp
│   │   ├── Notes/
│   │   │   └── QuickNotesModal.tsx # Módulo de documentação e notas rápidas vinculadas
│   │   └── UI/
│   │       ├── Header.tsx         # Barra superior com logo e botões de ação
│   │       ├── Modal.tsx          # Wrapper genérico para janelas modais
│   │       └── Sidebar.tsx        # Navegação entre múltiplos quadros
│   ├── services/
│   │   ├── api.ts                 # Cliente de comunicação com Netlify Functions
│   │   ├── webhookService.ts      # Serviço de disparo de webhooks para o n8n
│   │   └── whatsappService.ts     # Serviço de notificação via WhatsApp
│   ├── store/
│   │   └── usePaceOnStore.ts      # Estado global da aplicação com sincronização em LocalStorage
│   ├── styles/
│   │   └── main.css               # Design System com Glassmorphism, Dark Mode e variáveis CSS
│   ├── types/
│   │   └── index.ts               # Tipagens TypeScript completas da aplicação
│   ├── App.tsx                    # Componente raiz da aplicação
│   └── main.tsx                   # Ponto de entrada React
├── .env.example                   # Modelo de variáveis de ambiente
├── index.html                     # HTML principal com carregamento de fontes do Google
├── netlify.toml                   # Configuração de build, redirects e funções Netlify
├── package.json                   # Dependências do projeto e scripts de execução
├── tsconfig.json                  # Configuração do compilador TypeScript
└── vite.config.ts                 # Configuração do bundler Vite com proxy para serverless
```

---

## ⚡ 2. Funcionalidades Principais (Core)

### Quadros e Colunas Customizáveis
- Criação e gerenciamento de múltiplos quadros de projeto.
- Criação dinâmica de listas/colunas (ex: *A Fazer*, *Em Andamento*, *Em Revisão*, *Concluído*).

### Cartões & Drag-and-Drop Fluido
- Arrraste e solte cartões livremente entre colunas com feedback visual imediato (`@hello-pangea/dnd`).
- Ordenação de posição mantida em tempo real.

### Detalhes Avançados do Cartão
- **Descrições ricas** com suporte a textos longos e instruções.
- **Checklists dinâmicas** com cálculo e exibição de porcentagem de progresso.
- **Data Limite (Due Date)** com badges visuais que mudam de cor se a tarefa estiver próxima de vencer ou atrazada.
- **Etiquetas Coloridas** personalizáveis para categorização por prioridade ou área técnica.

### Módulo de Notas Rápidas & Documentação
- Módulo integrado para gravar anotações, ideias, diretrizes de API e especificações técnicas vinculadas ao projeto.

---

## 🔌 3. Arquitetura Extensível (n8n & WhatsApp)

O PaceOn foi desenvolvido com desacoplamento total entre o frontend e a lógica de integrações:

1. **n8n Webhook Trigger (`netlify/functions/webhook.ts`):**
   - Endpoints configurados para disparar eventos como `card.created`, `card.moved` ou `card.manual_trigger` diretamente para o n8n.
   - Permite que o n8n execute fluxos complexos como criar tarefas no Google Calendar, enviar e-mails ou sincronizar com o CRM.

2. **Notificações via WhatsApp (`netlify/functions/whatsapp-notify.ts`):**
   - Função pronta para integração com a **Evolution API** ou **Meta Cloud API**.
   - Envia alertas automáticos para o número de WhatsApp configurado quando uma tarefa for marcada como urgente ou estiver atrasada.

---

## 🗄️ 4. Configuração do Banco de Dados Relacional (Supabase / Postgres / Neon)

1. Acesse o painel do **Supabase** (ou outro provedor PostgreSQL).
2. Vá até o **SQL Editor** e execute o script contido no arquivo `db/schema.sql`.
3. O script criará as tabelas `boards`, `lists`, `cards`, `labels`, `checklist_items`, `notes` e `automation_logs`, além de popular os dados iniciais do MVP.

---

## 🔑 5. Variáveis de Ambiente necessárias (`.env`)

Crie um arquivo `.env` na raiz baseado no `.env.example`:

| Variável | Descrição | Exemplo |
| :--- | :--- | :--- |
| `SUPABASE_URL` | URL do seu projeto Supabase | `https://xyz.supabase.co` |
| `SUPABASE_ANON_KEY` | Chave pública do Supabase | `eyJhbGci...` |
| `N8N_WEBHOOK_URL` | Endpoint do fluxo n8n | `https://n8n.dominio.com/webhook/paceon` |
| `WHATSAPP_API_URL` | Endpoint da Evolution API / WhatsApp | `https://wa.dominio.com/message/sendText/instancia` |
| `WHATSAPP_API_KEY` | Chave de autenticação da API de WhatsApp | `sua_chave_secret` |
| `WHATSAPP_DEFAULT_RECIPIENT` | Número padrão para alertas | `5511999999999` |

---

## 🌐 6. Guia de Deploy na Netlify

### Opção A: Deploy Automático via Repositório Git (Recomendado)

1. Envie o projeto para um repositório no **GitHub**, **GitLab** ou **Bitbucket**.
2. Acesse o painel da [Netlify](https://app.netlify.com/) e clique em **"Add new site" > "Import an existing project"**.
3. Selecione o seu repositório.
4. O arquivo `netlify.toml` já configurou os parâmetros de build automaticamente:
   - **Build command:** `npm run build`
   - **Publish directory:** `dist`
   - **Functions directory:** `netlify/functions`
5. Em **"Site settings" > "Environment variables"**, adicione as variáveis de ambiente necessárias.
6. Clique em **"Deploy site"**. O deploy do frontend e das Netlify Functions será concluído em menos de 1 minuto!

### Opção B: Deploy via Netlify CLI

1. Instale a CLI da Netlify globalmente:
   ```bash
   npm install -g netlify-cli
   ```
2. Realize o login no seu terminal:
   ```bash
   netlify login
   ```
3. Execute o comando de deploy para produção:
   ```bash
   netlify deploy --build --prod
   ```

---

## 🛠️ 7. Execução Local para Desenvolvimento

Para rodar o projeto localmente junto com a simulação das Netlify Functions:

```bash
# 1. Instalar dependências
npm install

# 2. Rodar ambiente de desenvolvimento (com suporte a Netlify CLI se instalado)
npm run netlify:dev
# Ou simplesmente:
npm run dev
```

Acesse a aplicação em `http://localhost:3000`.
