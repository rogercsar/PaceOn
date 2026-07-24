import React from 'react';
import { Card } from '../../types';
import { Draggable } from '@hello-pangea/dnd';
import { DueDateBadge } from '../CardModal/DueDateBadge';
import { CheckSquare, AlignLeft, Paperclip } from 'lucide-react';

interface CardItemProps {
  card: Card;
  index: number;
  onSelectCard: (card: Card) => void;
}

export const CardItem: React.FC<CardItemProps> = ({ card, index, onSelectCard }) => {
  const completedChecklistCount = card.checklist?.filter((i) => i.is_completed).length || 0;
  const totalChecklistCount = card.checklist?.length || 0;
  const attachmentCount = card.attachments?.length || 0;

  return (
    <Draggable draggableId={card.id} index={index}>
      {(provided, snapshot) => (
        <div
          ref={provided.innerRef}
          {...provided.draggableProps}
          {...provided.dragHandleProps}
          className={`kanban-card ${snapshot.isDragging ? 'is-dragging' : ''}`}
          onClick={() => onSelectCard(card)}
        >
          {/* Labels */}
          {card.labels && card.labels.length > 0 && (
            <div className="card-labels">
              {card.labels.map((lbl) => (
                <span key={lbl.id} className="label-pill" style={{ backgroundColor: lbl.color }}>
                  {lbl.name}
                </span>
              ))}
            </div>
          )}

          {/* Card Title */}
          <div className="card-title">{card.title}</div>

          {/* Card Footer / Meta Info */}
          <div className="card-meta">
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              {card.description && <AlignLeft size={13} color="var(--text-muted)" />}
              {totalChecklistCount > 0 && (
                <div style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '0.75rem' }}>
                  <CheckSquare size={13} color={completedChecklistCount === totalChecklistCount ? 'var(--accent-emerald)' : 'var(--text-muted)'} />
                  <span>{completedChecklistCount}/{totalChecklistCount}</span>
                </div>
              )}
              {attachmentCount > 0 && (
                <div style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '0.75rem', color: 'var(--primary)' }}>
                  <Paperclip size={13} />
                  <span>{attachmentCount}</span>
                </div>
              )}
            </div>

            {card.due_date && <DueDateBadge dueDate={card.due_date} isCompleted={card.is_completed} />}
          </div>
        </div>
      )}
    </Draggable>
  );
};
