import React, { useState } from 'react';
import { List, Card } from '../../types';
import { Droppable } from '@hello-pangea/dnd';
import { CardItem } from './CardItem';
import { Plus, MoreHorizontal } from 'lucide-react';

interface KanbanListProps {
  list: List;
  onAddCard: (listId: string, title: string) => void;
  onSelectCard: (card: Card) => void;
}

export const KanbanList: React.FC<KanbanListProps> = ({ list, onAddCard, onSelectCard }) => {
  const [isAdding, setIsAdding] = useState(false);
  const [newCardTitle, setNewCardTitle] = useState('');

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCardTitle.trim()) return;
    onAddCard(list.id, newCardTitle.trim());
    setNewCardTitle('');
    setIsAdding(false);
  };

  return (
    <div className="kanban-list">
      {/* Header da Coluna */}
      <div className="kanban-list-header">
        <div className="kanban-list-title">
          <span>{list.title}</span>
          <span className="card-count-badge">{list.cards.length}</span>
        </div>
        <button className="btn btn-ghost" style={{ padding: '4px' }}>
          <MoreHorizontal size={16} />
        </button>
      </div>

      {/* Área Droppable de Cartões */}
      <Droppable droppableId={list.id}>
        {(provided, snapshot) => (
          <div
            ref={provided.innerRef}
            {...provided.droppableProps}
            className="kanban-cards-wrapper"
            style={{
              backgroundColor: snapshot.isDraggingOver ? 'rgba(99, 102, 241, 0.08)' : 'transparent',
              transition: 'background-color 0.2s ease',
            }}
          >
            {list.cards.map((card, index) => (
              <CardItem key={card.id} card={card} index={index} onSelectCard={onSelectCard} />
            ))}
            {provided.placeholder}
          </div>
        )}
      </Droppable>

      {/* Formulário / Botão de Adicionar Cartão */}
      <div style={{ padding: '12px', borderTop: '1px solid rgba(255, 255, 255, 0.05)' }}>
        {isAdding ? (
          <form onSubmit={handleCreate} style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <input
              type="text"
              className="input-field"
              placeholder="Digite o título da tarefa..."
              value={newCardTitle}
              onChange={(e) => setNewCardTitle(e.target.value)}
              autoFocus
            />
            <div style={{ display: 'flex', gap: '8px', justifyContent: 'flex-end' }}>
              <button
                type="button"
                className="btn btn-ghost"
                style={{ fontSize: '0.8rem' }}
                onClick={() => setIsAdding(false)}
              >
                Cancelar
              </button>
              <button type="submit" className="btn btn-primary" style={{ fontSize: '0.8rem', padding: '6px 12px' }}>
                Adicionar
              </button>
            </div>
          </form>
        ) : (
          <button
            className="btn btn-ghost"
            style={{ width: '100%', justifyContent: 'flex-start', color: 'var(--text-muted)' }}
            onClick={() => setIsAdding(true)}
          >
            <Plus size={16} />
            <span>Adicionar Cartão</span>
          </button>
        )}
      </div>
    </div>
  );
};
