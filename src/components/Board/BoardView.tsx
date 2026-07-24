import React, { useState } from 'react';
import { Board, Card } from '../../types';
import { DragDropContext, DropResult } from '@hello-pangea/dnd';
import { KanbanList } from './KanbanList';
import { Plus, Sparkles } from 'lucide-react';

interface BoardViewProps {
  board: Board;
  onMoveCard: (sourceListId: string, destListId: string, cardId: string, newIndex: number) => void;
  onAddList: (boardId: string, title: string) => void;
  onAddCard: (listId: string, title: string) => void;
  onSelectCard: (card: Card) => void;
}

export const BoardView: React.FC<BoardViewProps> = ({
  board,
  onMoveCard,
  onAddList,
  onAddCard,
  onSelectCard,
}) => {
  const [isAddingList, setIsAddingList] = useState(false);
  const [newListTitle, setNewListTitle] = useState('');

  const handleDragEnd = (result: DropResult) => {
    const { source, destination, draggableId } = result;

    if (!destination) return;

    if (source.droppableId === destination.droppableId && source.index === destination.index) {
      return;
    }

    onMoveCard(source.droppableId, destination.droppableId, draggableId, destination.index);
  };

  const handleCreateList = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newListTitle.trim()) return;

    onAddList(board.id, newListTitle.trim());
    setNewListTitle('');
    setIsAddingList(false);
  };

  return (
    <div className="board-container">
      {/* Visual Header do Quadro */}
      <div className="board-header">
        <div>
          <h1 className="board-title">
            <span>{board.title}</span>
            <span style={{ fontSize: '0.8rem', background: 'rgba(99, 102, 241, 0.2)', color: '#a5b4fc', padding: '4px 10px', borderRadius: '999px', display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
              <Sparkles size={12} /> Serverless Sync Active
            </span>
          </h1>
          {board.description && (
            <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)', marginTop: '4px' }}>
              {board.description}
            </p>
          )}
        </div>
      </div>

      {/* Drag & Drop Area das Colunas */}
      <DragDropContext onDragEnd={handleDragEnd}>
        <div className="kanban-area">
          {board.lists.map((list) => (
            <KanbanList
              key={list.id}
              list={list}
              onAddCard={onAddCard}
              onSelectCard={onSelectCard}
            />
          ))}

          {/* Adicionar Nova Lista */}
          <div style={{ width: '320px', minWidth: '320px' }}>
            {isAddingList ? (
              <div
                style={{
                  background: 'var(--bg-list)',
                  padding: '16px',
                  borderRadius: 'var(--radius-lg)',
                  border: '1px solid var(--border-color)',
                }}
              >
                <form onSubmit={handleCreateList} style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  <input
                    type="text"
                    className="input-field"
                    placeholder="Nome da lista (ex: Em Revisão)..."
                    value={newListTitle}
                    onChange={(e) => setNewListTitle(e.target.value)}
                    autoFocus
                  />
                  <div style={{ display: 'flex', gap: '8px', justifyContent: 'flex-end' }}>
                    <button
                      type="button"
                      className="btn btn-ghost"
                      style={{ fontSize: '0.85rem' }}
                      onClick={() => setIsAddingList(false)}
                    >
                      Cancelar
                    </button>
                    <button type="submit" className="btn btn-primary" style={{ fontSize: '0.85rem' }}>
                      Criar Lista
                    </button>
                  </div>
                </form>
              </div>
            ) : (
              <button
                className="btn btn-secondary"
                style={{
                  width: '100%',
                  padding: '16px',
                  justifyContent: 'center',
                  background: 'rgba(15, 23, 42, 0.4)',
                  borderStyle: 'dashed',
                }}
                onClick={() => setIsAddingList(true)}
              >
                <Plus size={18} />
                <span>Adicionar Nova Lista</span>
              </button>
            )}
          </div>
        </div>
      </DragDropContext>
    </div>
  );
};
