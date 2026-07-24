import React from 'react';
import { Board } from '../../types';
import { Layout, Star, Plus } from 'lucide-react';

interface SidebarProps {
  boards: Board[];
  activeBoardId: string;
  onSelectBoard: (boardId: string) => void;
  onNewBoard: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ boards, activeBoardId, onSelectBoard, onNewBoard }) => {
  return (
    <aside className="sidebar">
      <div>
        <div className="sidebar-title">Seus Quadros</div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
          {boards.map((board) => (
            <button
              key={board.id}
              className={`board-nav-item ${board.id === activeBoardId ? 'active' : ''}`}
              onClick={() => onSelectBoard(board.id)}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <Layout size={16} />
                <span style={{ textOverflow: 'ellipsis', overflow: 'hidden', whiteSpace: 'nowrap', maxWidth: '160px' }}>
                  {board.title}
                </span>
              </div>
              {board.is_favorite && <Star size={14} color="#f59e0b" fill="#f59e0b" />}
            </button>
          ))}
        </div>
      </div>

      <button className="btn btn-secondary" style={{ width: '100%' }} onClick={onNewBoard}>
        <Plus size={16} />
        <span>Criar Quadro</span>
      </button>
    </aside>
  );
};
