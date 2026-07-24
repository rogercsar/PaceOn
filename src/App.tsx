import React, { useState } from 'react';
import { usePaceOnStore } from './store/usePaceOnStore';
import { Header } from './components/UI/Header';
import { Sidebar } from './components/UI/Sidebar';
import { BoardView } from './components/Board/BoardView';
import { CardModal } from './components/CardModal/CardModal';
import { QuickNotesModal } from './components/Notes/QuickNotesModal';
import { AutomationSettingsModal } from './components/Integrations/AutomationSettingsModal';
import { AuthScreen } from './components/Auth/AuthScreen';
import { Modal } from './components/UI/Modal';

export function App() {
  const {
    user,
    login,
    register,
    forgotPassword,
    logout,
    boards,
    activeBoard,
    activeBoardId,
    setActiveBoardId,
    addBoard,
    addList,
    addCard,
    updateCard,
    deleteCard,
    moveCard,
    notes,
    addNote,
    deleteNote,
    settings,
    setSettings,
    selectedCard,
    setSelectedCard,
    isNotesOpen,
    setIsNotesOpen,
    isSettingsOpen,
    setIsSettingsOpen,
    availableLabels,
  } = usePaceOnStore();

  const [isNewBoardModalOpen, setIsNewBoardModalOpen] = useState(false);
  const [newBoardTitle, setNewBoardTitle] = useState('');
  const [newBoardDesc, setNewBoardDesc] = useState('');

  // Conditional Rendering for Auth Screen
  if (!user) {
    return (
      <AuthScreen
        onLogin={login}
        onRegister={register}
        onForgotPassword={forgotPassword}
      />
    );
  }

  const handleCreateBoard = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newBoardTitle.trim()) return;

    addBoard(newBoardTitle.trim(), newBoardDesc.trim());
    setNewBoardTitle('');
    setNewBoardDesc('');
    setIsNewBoardModalOpen(false);
  };

  return (
    <div className="app-container">
      {/* Top Header Navigation */}
      <Header
        user={user}
        onLogout={logout}
        onOpenNotes={() => setIsNotesOpen(true)}
        onOpenSettings={() => setIsSettingsOpen(true)}
        onNewBoard={() => setIsNewBoardModalOpen(true)}
      />

      {/* Main Content (Sidebar + Kanban Workspace) */}
      <div className="main-content">
        <Sidebar
          boards={boards}
          activeBoardId={activeBoardId}
          onSelectBoard={setActiveBoardId}
          onNewBoard={() => setIsNewBoardModalOpen(true)}
        />

        {activeBoard ? (
          <BoardView
            board={activeBoard}
            onMoveCard={moveCard}
            onAddList={addList}
            onAddCard={addCard}
            onSelectCard={setSelectedCard}
          />
        ) : (
          <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-muted)' }}>
            Nenhum quadro selecionado.
          </div>
        )}
      </div>

      {/* Card Details & Edit Modal */}
      <CardModal
        card={selectedCard}
        isOpen={!!selectedCard}
        onClose={() => setSelectedCard(null)}
        onUpdateCard={updateCard}
        onDeleteCard={deleteCard}
        availableLabels={availableLabels}
      />

      {/* Quick Notes Modal */}
      <QuickNotesModal
        isOpen={isNotesOpen}
        onClose={() => setIsNotesOpen(false)}
        notes={notes}
        onAddNote={addNote}
        onDeleteNote={deleteNote}
      />

      {/* Integration & Automations Modal */}
      <AutomationSettingsModal
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
        settings={settings}
        onSaveSettings={setSettings}
      />

      {/* Create New Board Modal */}
      <Modal
        isOpen={isNewBoardModalOpen}
        onClose={() => setIsNewBoardModalOpen(false)}
        title="Criar Novo Quadro de Projeto"
      >
        <form onSubmit={handleCreateBoard} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div>
            <label style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '6px', display: 'block' }}>
              Título do Quadro:
            </label>
            <input
              type="text"
              className="input-field"
              placeholder="Ex: Campanha de Marketing 2026..."
              value={newBoardTitle}
              onChange={(e) => setNewBoardTitle(e.target.value)}
              required
            />
          </div>

          <div>
            <label style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '6px', display: 'block' }}>
              Descrição (opcional):
            </label>
            <textarea
              className="textarea-field"
              placeholder="Objetivos principais e diretrizes deste quadro..."
              value={newBoardDesc}
              onChange={(e) => setNewBoardDesc(e.target.value)}
            />
          </div>

          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px', marginTop: '10px' }}>
            <button type="button" className="btn btn-secondary" onClick={() => setIsNewBoardModalOpen(false)}>
              Cancelar
            </button>
            <button type="submit" className="btn btn-primary">
              Criar Quadro
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
