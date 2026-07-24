import React, { useState } from 'react';
import { ChecklistItem } from '../../types';
import { CheckSquare, Plus, Trash2 } from 'lucide-react';

interface ChecklistSectionProps {
  checklist: ChecklistItem[];
  onUpdateChecklist: (checklist: ChecklistItem[]) => void;
}

export const ChecklistSection: React.FC<ChecklistSectionProps> = ({ checklist, onUpdateChecklist }) => {
  const [newItemTitle, setNewItemTitle] = useState('');

  const completedCount = checklist.filter((i) => i.is_completed).length;
  const progressPercent = checklist.length > 0 ? Math.round((completedCount / checklist.length) * 100) : 0;

  const handleAddItem = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newItemTitle.trim()) return;

    const newItem: ChecklistItem = {
      id: `chk_${Date.now()}`,
      title: newItemTitle.trim(),
      is_completed: false,
    };

    onUpdateChecklist([...checklist, newItem]);
    setNewItemTitle('');
  };

  const handleToggleItem = (id: string) => {
    onUpdateChecklist(
      checklist.map((item) => (item.id === id ? { ...item, is_completed: !item.is_completed } : item))
    );
  };

  const handleDeleteItem = (id: string) => {
    onUpdateChecklist(checklist.filter((item) => item.id !== id));
  };

  return (
    <div>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '10px' }}>
        <div style={{ fontSize: '0.9rem', fontWeight: 600, color: 'var(--text-main)', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <CheckSquare size={16} color="var(--primary)" />
          <span>Checklist de Tarefas Subordinadas</span>
        </div>
        <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
          {completedCount} de {checklist.length} ({progressPercent}%)
        </span>
      </div>

      {/* Progress Bar */}
      <div style={{ width: '100%', height: '6px', backgroundColor: 'rgba(255, 255, 255, 0.08)', borderRadius: '999px', overflow: 'hidden', marginBottom: '14px' }}>
        <div
          style={{
            height: '100%',
            width: `${progressPercent}%`,
            background: 'linear-gradient(90deg, var(--primary), var(--accent-emerald))',
            transition: 'width 0.3s ease',
          }}
        />
      </div>

      {/* Checklist Items */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginBottom: '14px' }}>
        {checklist.map((item) => (
          <div
            key={item.id}
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '8px 12px',
              backgroundColor: 'rgba(15, 23, 42, 0.5)',
              borderRadius: 'var(--radius-sm)',
              border: '1px solid var(--border-color)',
            }}
          >
            <label style={{ display: 'flex', alignItems: 'center', gap: '10px', cursor: 'pointer', flex: 1 }}>
              <input
                type="checkbox"
                checked={item.is_completed}
                onChange={() => handleToggleItem(item.id)}
                style={{ accentColor: 'var(--primary)', width: '16px', height: '16px' }}
              />
              <span style={{ textDecoration: item.is_completed ? 'line-through' : 'none', color: item.is_completed ? 'var(--text-dim)' : 'var(--text-main)', fontSize: '0.88rem' }}>
                {item.title}
              </span>
            </label>
            <button className="btn btn-ghost" style={{ padding: '4px' }} onClick={() => handleDeleteItem(item.id)}>
              <Trash2 size={14} color="var(--accent-rose)" />
            </button>
          </div>
        ))}
      </div>

      {/* Add New Item Input */}
      <form onSubmit={handleAddItem} style={{ display: 'flex', gap: '8px' }}>
        <input
          type="text"
          className="input-field"
          placeholder="Adicionar novo item de verificação..."
          value={newItemTitle}
          onChange={(e) => setNewItemTitle(e.target.value)}
        />
        <button type="submit" className="btn btn-secondary">
          <Plus size={14} />
          <span>Add</span>
        </button>
      </form>
    </div>
  );
};
