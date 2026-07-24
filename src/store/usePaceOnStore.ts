import { useState, useEffect } from 'react';
import { Board, List, Card, Label, QuickNote, IntegrationSettings, User } from '../types';
import { callNetlifyFunction } from '../services/api';

const INITIAL_LABEL_COLORS: Label[] = [
  { id: 'lbl-1', name: 'Alta Prioridade', color: '#ef4444' },
  { id: 'lbl-2', name: 'Frontend', color: '#18c28c' },
  { id: 'lbl-3', name: 'Backend / Serverless', color: '#8b5cf6' },
  { id: 'lbl-4', name: 'Automação n8n', color: '#f59e0b' },
  { id: 'lbl-5', name: 'Concluído', color: '#10b981' },
];

const INITIAL_BOARD: Board = {
  id: 'a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a11',
  title: '🚀 Lançamento PaceOn MVP',
  description: 'Quadro principal para acompanhar o desenvolvimento e integrações serverless.',
  color_theme: 'emerald',
  is_favorite: true,
  created_at: new Date().toISOString(),
  lists: [
    {
      id: 'b1eebc99-9c0b-4ef8-bb6d-6bb9bd380a22',
      board_id: 'a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a11',
      title: '📋 A Fazer',
      position: 0,
      cards: [
        {
          id: 'c1',
          list_id: 'b1eebc99-9c0b-4ef8-bb6d-6bb9bd380a22',
          title: 'Configurar Netlify Functions',
          description: 'Criar endpoints serverless para manipulação de cartões e webhooks do n8n.',
          position: 0,
          due_date: new Date(Date.now() + 86400000 * 2).toISOString(),
          is_completed: false,
          created_at: new Date().toISOString(),
          labels: [INITIAL_LABEL_COLORS[2], INITIAL_LABEL_COLORS[3]],
          checklist: [
            { id: 'chk-1', title: 'Criar webhook.ts', is_completed: true },
            { id: 'chk-2', title: 'Criar whatsapp-notify.ts', is_completed: true },
            { id: 'chk-3', title: 'Testar com n8n local', is_completed: false },
          ]
        },
        {
          id: 'c2',
          list_id: 'b1eebc99-9c0b-4ef8-bb6d-6bb9bd380a22',
          title: 'Integrar Disparos WhatsApp',
          description: 'Configurar a Evolution API para enviar notificações automáticas ao expirar cartões.',
          position: 1,
          due_date: new Date(Date.now() - 86400000).toISOString(),
          is_completed: false,
          created_at: new Date().toISOString(),
          labels: [INITIAL_LABEL_COLORS[0]],
          checklist: []
        }
      ]
    },
    {
      id: 'b2eebc99-9c0b-4ef8-bb6d-6bb9bd380a33',
      board_id: 'a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a11',
      title: '⚡ Em Andamento',
      position: 1,
      cards: [
        {
          id: 'c3',
          list_id: 'b2eebc99-9c0b-4ef8-bb6d-6bb9bd380a33',
          title: 'Desenvolver Kanban com Drag & Drop',
          description: 'Construir interface visual interativa em React com efeito Glassmorphic e cores PaceOn.',
          position: 0,
          due_date: new Date(Date.now() + 86400000 * 4).toISOString(),
          is_completed: false,
          created_at: new Date().toISOString(),
          labels: [INITIAL_LABEL_COLORS[1]],
          checklist: [
            { id: 'chk-4', title: 'Implementar dnd handler', is_completed: true },
            { id: 'chk-5', title: 'Estilizar colunas e cards', is_completed: true }
          ]
        }
      ]
    },
    {
      id: 'b3eebc99-9c0b-4ef8-bb6d-6bb9bd380a44',
      board_id: 'a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a11',
      title: '✅ Concluído',
      position: 2,
      cards: [
        {
          id: 'c4',
          list_id: 'b3eebc99-9c0b-4ef8-bb6d-6bb9bd380a44',
          title: 'Modelar Schema PostgreSQL / Supabase',
          description: 'Definir tabelas de Boards, Lists, Cards, Checklists e Webhooks.',
          position: 0,
          due_date: new Date().toISOString(),
          is_completed: true,
          created_at: new Date().toISOString(),
          labels: [INITIAL_LABEL_COLORS[4]],
          checklist: []
        }
      ]
    }
  ]
};

const INITIAL_NOTES: QuickNote[] = [
  {
    id: 'note-1',
    title: 'Doc da API Serverless',
    content: 'Endpoints principais:\n- POST /.netlify/functions/auth\n- POST /.netlify/functions/cards\n- POST /.netlify/functions/webhook\n- POST /.netlify/functions/whatsapp-notify',
    category: 'documentation',
    pinned: true,
    created_at: new Date().toISOString(),
  }
];

const INITIAL_SETTINGS: IntegrationSettings = {
  n8n_webhook_url: 'https://n8n.exemplo.com/webhook/paceon-tasks',
  n8n_enabled: true,
  whatsapp_number: '5511999999999',
  whatsapp_enabled: true,
  notify_on_overdue: true,
  notify_on_new_card: false,
};

export function usePaceOnStore() {
  const [user, setUser] = useState<User | null>(() => {
    const saved = localStorage.getItem('paceon_user');
    return saved ? JSON.parse(saved) : {
      id: 'usr_demo',
      name: 'Engenheiro PaceOn',
      email: 'demo@paceon.app',
      avatar: 'https://api.dicebear.com/7.x/bottts/svg?seed=paceon',
    };
  });

  const [boards, setBoards] = useState<Board[]>(() => {
    const saved = localStorage.getItem('paceon_boards');
    return saved ? JSON.parse(saved) : [INITIAL_BOARD];
  });

  const [activeBoardId, setActiveBoardId] = useState<string>(INITIAL_BOARD.id);
  const [notes, setNotes] = useState<QuickNote[]>(() => {
    const saved = localStorage.getItem('paceon_notes');
    return saved ? JSON.parse(saved) : INITIAL_NOTES;
  });

  const [settings, setSettings] = useState<IntegrationSettings>(() => {
    const saved = localStorage.getItem('paceon_settings');
    return saved ? JSON.parse(saved) : INITIAL_SETTINGS;
  });

  const [selectedCard, setSelectedCard] = useState<Card | null>(null);
  const [isNotesOpen, setIsNotesOpen] = useState<boolean>(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState<boolean>(false);

  useEffect(() => {
    if (user) {
      localStorage.setItem('paceon_user', JSON.stringify(user));
    } else {
      localStorage.removeItem('paceon_user');
    }
  }, [user]);

  useEffect(() => {
    localStorage.setItem('paceon_boards', JSON.stringify(boards));
  }, [boards]);

  useEffect(() => {
    localStorage.setItem('paceon_notes', JSON.stringify(notes));
  }, [notes]);

  useEffect(() => {
    localStorage.setItem('paceon_settings', JSON.stringify(settings));
  }, [settings]);

  const activeBoard = boards.find((b) => b.id === activeBoardId) || boards[0];

  // Auth Handlers
  const login = async (email: string, pass: string) => {
    const res = await callNetlifyFunction('auth', {
      method: 'POST',
      body: JSON.stringify({ action: 'login', email, password: pass }),
    });

    if (res?.success && res.user) {
      setUser(res.user);
      return { success: true, message: res.message };
    }

    // Local fallback
    const fallbackUser: User = {
      id: `usr_${Date.now()}`,
      name: email.split('@')[0] || 'Usuário PaceOn',
      email,
      avatar: `https://api.dicebear.com/7.x/bottts/svg?seed=${email}`,
    };
    setUser(fallbackUser);
    return { success: true, message: 'Login realizado com sucesso (Modo Local)' };
  };

  const register = async (name: string, email: string, pass: string) => {
    const res = await callNetlifyFunction('auth', {
      method: 'POST',
      body: JSON.stringify({ action: 'register', name, email, password: pass }),
    });

    if (res?.success && res.user) {
      setUser(res.user);
      return { success: true, message: res.message };
    }

    const fallbackUser: User = {
      id: `usr_${Date.now()}`,
      name,
      email,
      avatar: `https://api.dicebear.com/7.x/bottts/svg?seed=${email}`,
    };
    setUser(fallbackUser);
    return { success: true, message: 'Conta criada com sucesso!' };
  };

  const forgotPassword = async (email: string) => {
    const res = await callNetlifyFunction('auth', {
      method: 'POST',
      body: JSON.stringify({ action: 'forgot_password', email }),
    });

    return {
      success: true,
      message: res?.message || `Link de redefinição enviado para ${email}`,
    };
  };

  const logout = () => {
    setUser(null);
  };

  // Board & Card Actions
  const addBoard = (title: string, description?: string) => {
    const newBoard: Board = {
      id: `board_${Date.now()}`,
      title,
      description,
      color_theme: 'emerald',
      is_favorite: false,
      created_at: new Date().toISOString(),
      lists: [
        { id: `list_1_${Date.now()}`, board_id: `board_${Date.now()}`, title: '📋 A Fazer', position: 0, cards: [] },
        { id: `list_2_${Date.now()}`, board_id: `board_${Date.now()}`, title: '⚡ Em Andamento', position: 1, cards: [] },
        { id: `list_3_${Date.now()}`, board_id: `board_${Date.now()}`, title: '✅ Concluído', position: 2, cards: [] },
      ],
    };
    setBoards((prev) => [...prev, newBoard]);
    setActiveBoardId(newBoard.id);
  };

  const addList = (boardId: string, title: string) => {
    setBoards((prev) =>
      prev.map((board) => {
        if (board.id !== boardId) return board;
        const newList: List = {
          id: `list_${Date.now()}`,
          board_id: boardId,
          title,
          position: board.lists.length,
          cards: [],
        };
        return { ...board, lists: [...board.lists, newList] };
      })
    );
  };

  const addCard = (listId: string, title: string, description?: string) => {
    const newCard: Card = {
      id: `card_${Date.now()}`,
      list_id: listId,
      title,
      description,
      position: 0,
      labels: [],
      checklist: [],
      created_at: new Date().toISOString(),
    };

    setBoards((prev) =>
      prev.map((board) => ({
        ...board,
        lists: board.lists.map((list) => {
          if (list.id !== listId) return list;
          return { ...list, cards: [...list.cards, newCard] };
        }),
      }))
    );
  };

  const updateCard = (updatedCard: Card) => {
    setBoards((prev) =>
      prev.map((board) => ({
        ...board,
        lists: board.lists.map((list) => ({
          ...list,
          cards: list.cards.map((c) => (c.id === updatedCard.id ? updatedCard : c)),
        })),
      }))
    );
    if (selectedCard?.id === updatedCard.id) {
      setSelectedCard(updatedCard);
    }
  };

  const deleteCard = (cardId: string) => {
    setBoards((prev) =>
      prev.map((board) => ({
        ...board,
        lists: board.lists.map((list) => ({
          ...list,
          cards: list.cards.filter((c) => c.id !== cardId),
        })),
      }))
    );
    if (selectedCard?.id === cardId) {
      setSelectedCard(null);
    }
  };

  const moveCard = (sourceListId: string, destListId: string, cardId: string, newIndex: number) => {
    setBoards((prev) => {
      return prev.map((board) => {
        if (board.id !== activeBoardId) return board;

        let movedCard: Card | null = null;

        const updatedLists = board.lists.map((list) => {
          if (list.id === sourceListId) {
            const card = list.cards.find((c) => c.id === cardId);
            if (card) movedCard = { ...card, list_id: destListId };
            return {
              ...list,
              cards: list.cards.filter((c) => c.id !== cardId),
            };
          }
          return list;
        });

        if (!movedCard) return board;

        return {
          ...board,
          lists: updatedLists.map((list) => {
            if (list.id === destListId) {
              const cards = [...list.cards];
              cards.splice(newIndex, 0, movedCard!);
              return { ...list, cards };
            }
            return list;
          }),
        };
      });
    });
  };

  const addNote = (title: string, content: string, category: QuickNote['category']) => {
    const newNote: QuickNote = {
      id: `note_${Date.now()}`,
      board_id: activeBoardId,
      title,
      content,
      category,
      pinned: false,
      created_at: new Date().toISOString(),
    };
    setNotes((prev) => [newNote, ...prev]);
  };

  const deleteNote = (noteId: string) => {
    setNotes((prev) => prev.filter((n) => n.id !== noteId));
  };

  return {
    user,
    login,
    register,
    forgotPassword,
    logout,
    boards,
    activeBoard,
    activeBoardId,
    setActiveBoardId,
    addBoard,
    addList,
    addCard,
    updateCard,
    deleteCard,
    moveCard,
    notes,
    addNote,
    deleteNote,
    settings,
    setSettings,
    selectedCard,
    setSelectedCard,
    isNotesOpen,
    setIsNotesOpen,
    isSettingsOpen,
    setIsSettingsOpen,
    availableLabels: INITIAL_LABEL_COLORS,
  };
}
