import React from 'react';
import { PaceOnLogo } from './PaceOnLogo';
import { User } from '../../types';
import { StickyNote, Cpu, Plus, LogOut } from 'lucide-react';

interface HeaderProps {
  user: User | null;
  onLogout: () => void;
  onOpenNotes: () => void;
  onOpenSettings: () => void;
  onNewBoard: () => void;
}

export const Header: React.FC<HeaderProps> = ({ user, onLogout, onOpenNotes, onOpenSettings, onNewBoard }) => {
  return (
    <header className="header">
      <div className="logo-section">
        <PaceOnLogo size="md" showText={true} />
      </div>

      <div className="header-actions">
        <button className="btn btn-secondary" onClick={onOpenNotes}>
          <StickyNote size={16} />
          <span>Notas Rápidas</span>
        </button>

        <button className="btn btn-secondary" onClick={onOpenSettings}>
          <Cpu size={16} />
          <span>Automações</span>
        </button>

        <button className="btn btn-primary" onClick={onNewBoard}>
          <Plus size={16} />
          <span>Novo Quadro</span>
        </button>

        {user && (
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginLeft: '12px', paddingLeft: '12px', borderLeft: '1px solid var(--border-color)' }}>
            <img
              src={user.avatar || `https://api.dicebear.com/7.x/bottts/svg?seed=${user.email}`}
              alt={user.name}
              style={{ width: '32px', height: '32px', borderRadius: '50%', border: '1px solid var(--primary)', backgroundColor: 'var(--bg-main)' }}
            />
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              <span style={{ fontSize: '0.82rem', fontWeight: 600, color: '#fff' }}>{user.name}</span>
              <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>{user.email}</span>
            </div>
            <button className="btn btn-ghost" style={{ padding: '6px' }} title="Sair da Conta" onClick={onLogout}>
              <LogOut size={16} color="var(--accent-rose)" />
            </button>
          </div>
        )}
      </div>
    </header>
  );
};
