import React from 'react';
import { Label } from '../../types';
import { Tag } from 'lucide-react';

interface LabelPickerProps {
  availableLabels: Label[];
  selectedLabels: Label[];
  onToggleLabel: (label: Label) => void;
}

export const LabelPicker: React.FC<LabelPickerProps> = ({ availableLabels, selectedLabels, onToggleLabel }) => {
  return (
    <div>
      <div style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-muted)', marginBottom: '8px', display: 'flex', alignItems: 'center', gap: '6px' }}>
        <Tag size={14} />
        <span>Etiquetas / Categorias</span>
      </div>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
        {availableLabels.map((lbl) => {
          const isSelected = selectedLabels.some((l) => l.id === lbl.id);
          return (
            <button
              key={lbl.id}
              type="button"
              className="label-pill"
              style={{
                backgroundColor: lbl.color,
                opacity: isSelected ? 1 : 0.4,
                border: isSelected ? '2px solid #fff' : '2px solid transparent',
                cursor: 'pointer',
                transition: 'var(--transition-fast)',
              }}
              onClick={() => onToggleLabel(lbl)}
            >
              {lbl.name} {isSelected && '✓'}
            </button>
          );
        })}
      </div>
    </div>
  );
};
