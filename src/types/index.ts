export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  token?: string;
}

export interface Label {
  id: string;
  name: string;
  color: string;
}

export interface ChecklistItem {
  id: string;
  title: string;
  is_completed: boolean;
}

export interface Attachment {
  id: string;
  card_id?: string;
  name: string;
  size: number;
  type: string;
  url: string;
  created_at: string;
}

export interface Card {
  id: string;
  list_id: string;
  title: string;
  description?: string;
  position: number;
  due_date?: string | null;
  is_completed?: boolean;
  labels: Label[];
  checklist: ChecklistItem[];
  attachments?: Attachment[];
  created_at: string;
}

export interface List {
  id: string;
  board_id: string;
  title: string;
  position: number;
  cards: Card[];
}

export interface Board {
  id: string;
  title: string;
  description?: string;
  color_theme: 'indigo' | 'emerald' | 'amber' | 'rose' | 'cyan' | 'slate';
  is_favorite: boolean;
  lists: List[];
  created_at: string;
}

export interface QuickNote {
  id: string;
  board_id?: string;
  title: string;
  content: string;
  category: 'general' | 'ideas' | 'documentation' | 'todo';
  pinned: boolean;
  attachments?: Attachment[];
  created_at: string;
}

export interface IntegrationSettings {
  n8n_webhook_url: string;
  n8n_enabled: boolean;
  whatsapp_number: string;
  whatsapp_enabled: boolean;
  notify_on_overdue: boolean;
  notify_on_new_card: boolean;
}
