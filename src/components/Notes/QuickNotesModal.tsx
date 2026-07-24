import React, { useState } from 'react';
import { QuickNote } from '../../types';
import { Modal } from '../UI/Modal';
import { StickyNote, Plus, Trash2, Tag } from 'lucide-react';

interface QuickNotesModalProps {
  isOpen: boolean;
  onClose: () => void;
  notes: QuickNote[];
  onAddNote: (title: string, content: string, category: QuickNote['category']) => void;
  onDeleteNote: (noteId: string) => void;
}

export const QuickNotesModal: React.FC<QuickNotesModalProps> = ({
  isOpen,
  onClose,
  notes,
  onAddNote,
  onDeleteNote,
}) => {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [category, setCategory] = useState<QuickNote['category']>('general');
  const [isAdding, setIsAdding] = useState(false);

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    onAddNote(title.trim(), content.trim(), category);
    setTitle('');
    setContent('');
    setIsAdding(false);
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Módulo de Notas Rápidas & Documentação">
      <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
        {/* Header Action */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>
            Vincule anotações, requisitos de API e documentação rápida ao projeto.
          </div>
          {!isAdding && (
            <button className="btn btn-primary" onClick={() => setIsAdding(true)}>
              <Plus size={16} />
              <span>Nova Nota</span>
            </button>
          )}
        </div>

        {/* Add Note Form */}
        {isAdding && (
          <form
            onSubmit={handleCreate}
            style={{
              background: 'rgba(15, 23, 42, 0.6)',
              padding: '16px',
              borderRadius: 'var(--radius-md)',
              border: '1px solid var(--primary)',
              display: 'flex',
              flexDirection: 'column',
              gap: '12px',
            }}
          >
            <input
              type="text"
              className="input-field"
              placeholder="Título da nota ou documento..."
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />
            <textarea
              className="textarea-field"
              placeholder="Conteúdo detalhado, snippets de código ou lembretes..."
              value={content}
              onChange={(e) => setContent(e.target.value)}
            />
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Tag size={14} color="var(--text-muted)" />
                <select
                  className="select-field"
                  style={{ width: 'auto', padding: '6px 12px' }}
                  value={category}
                  onChange={(e) => setCategory(e.target.value as QuickNote['category'])}
                >
                  <option value="general">Geral</option>
                  <option value="ideas">Ideias & Insights</option>
                  <option value="documentation">Documentação API</option>
                  <option value="todo">Pendências</option>
                </select>
              </div>

              <div style={{ display: 'flex', gap: '8px' }}>
                <button type="button" className="btn btn-ghost" onClick={() => setIsAdding(false)}>
                  Cancelar
                </button>
                <button type="submit" className="btn btn-primary">
                  Salvar Nota
                </button>
              </div>
            </div>
          </form>
        )}

        {/* Notes Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '14px', maxHeight: '400px', overflowY: 'auto' }}>
          {notes.length === 0 ? (
            <div style={{ gridColumn: '1 / -1', textAlign: 'center', padding: '30px', color: 'var(--text-dim)' }}>
              Nenhuma nota cadastrada ainda. Clique em "Nova Nota" para registrar.
            </div>
          ) : (
            notes.map((note) => (
              <div
                key={note.id}
                style={{
                  background: 'rgba(18, 26, 43, 0.7)',
                  border: '1px solid var(--border-color)',
                  borderRadius: 'var(--radius-md)',
                  padding: '14px',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  gap: '10px',
                }}
              >
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '6px' }}>
                    <div style={{ fontWeight: 600, fontSize: '0.95rem', color: '#fff', display: 'flex', alignItems: 'center', gap: '6px' }}>
                      <StickyNote size={14} color="var(--primary)" />
                      {note.title}
                    </div>
                    <span style={{ fontSize: '0.7rem', padding: '2px 6px', borderRadius: '4px', background: 'rgba(255, 255, 255, 0.08)', color: 'var(--text-muted)' }}>
                      {note.category}
                    </span>
                  </div>
                  <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', whiteSpace: 'pre-wrap', lineHeight: '1.4' }}>
                    {note.content}
                  </p>
                </div>

                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid rgba(255,255,255,0.05)', paddingTop: '8px' }}>
                  <span style={{ fontSize: '0.7rem', color: 'var(--text-dim)' }}>
                    {new Date(note.created_at).toLocaleDateString('pt-BR')}
                  </span>
                  <button className="btn btn-ghost" style={{ padding: '4px' }} onClick={() => onDeleteNote(note.id)}>
                    <Trash2 size={14} color="var(--accent-rose)" />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </Modal>
  );
};
