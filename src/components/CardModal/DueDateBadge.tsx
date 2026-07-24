import React from 'react';
import { Clock } from 'lucide-react';

interface DueDateBadgeProps {
  dueDate?: string | null;
  isCompleted?: boolean;
}

export const DueDateBadge: React.FC<DueDateBadgeProps> = ({ dueDate, isCompleted }) => {
  if (!dueDate) return null;

  const due = new Date(dueDate);
  const now = new Date();
  const isOverdue = due < now && !isCompleted;
  const isSoon = due.getTime() - now.getTime() < 86400000 * 2 && !isOverdue && !isCompleted;

  let badgeClass = 'normal';
  if (isOverdue) badgeClass = 'overdue';
  else if (isSoon) badgeClass = 'warning';

  const formattedDate = due.toLocaleDateString('pt-BR', { day: '2-digit', month: 'short' });

  return (
    <div className={`due-date-badge ${badgeClass}`}>
      <Clock size={12} />
      <span>{formattedDate}</span>
    </div>
  );
};
