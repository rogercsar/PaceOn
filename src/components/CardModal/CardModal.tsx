import React, { useState, useEffect } from 'react';
import { Card, Label, ChecklistItem, Attachment } from '../../types';
import { Modal } from '../UI/Modal';
import { LabelPicker } from './LabelPicker';
import { ChecklistSection } from './ChecklistSection';
import { AttachmentSection } from './AttachmentSection';
import { DueDateBadge } from './DueDateBadge';
import { sendWhatsAppNotification } from '../../services/whatsappService';
import { triggerN8nWebhook } from '../../services/webhookService';
import { Calendar, AlignLeft, Send, Trash2 } from 'lucide-react';

interface CardModalProps {
  card: Card | null;
  isOpen: boolean;
  onClose: () => void;
  onUpdateCard: (updatedCard: Card) => void;
  onDeleteCard: (cardId: string) => void;
  availableLabels: Label[];
}

export const CardModal: React.FC<CardModalProps> = ({
  card,
  isOpen,
  onClose,
  onUpdateCard,
  onDeleteCard,
  availableLabels,
}) => {
  if (!card) return null;

  const [title, setTitle] = useState(card.title);
  const [description, setDescription] = useState(card.description || '');
  const [dueDate, setDueDate] = useState(card.due_date ? card.due_date.split('T')[0] : '');
  const [selectedLabels, setSelectedLabels] = useState<Label[]>(card.labels || []);
  const [checklist, setChecklist] = useState<ChecklistItem[]>(card.checklist || []);
  const [attachments, setAttachments] = useState<Attachment[]>(card.attachments || []);
  const [isSendingNotification, setIsSendingNotification] = useState(false);
  const [notificationStatus, setNotificationStatus] = useState<string | null>(null);

  useEffect(() => {
    if (card) {
      setTitle(card.title);
      setDescription(card.description || '');
      setDueDate(card.due_date ? card.due_date.split('T')[0] : '');
      setSelectedLabels(card.labels || []);
      setChecklist(card.checklist || []);
      setAttachments(card.attachments || []);
      setNotificationStatus(null);
    }
  }, [card]);

  const handleSave = () => {
    const updatedCard: Card = {
      ...card,
      title: title.trim() || card.title,
      description: description.trim(),
      due_date: dueDate ? new Date(dueDate).toISOString() : null,
      labels: selectedLabels,
      checklist: checklist,
      attachments: attachments,
    };

    onUpdateCard(updatedCard);
    onClose();
  };

  const handleToggleLabel = (label: Label) => {
    const exists = selectedLabels.some((l) => l.id === label.id);
    if (exists) {
      setSelectedLabels(selectedLabels.filter((l) => l.id !== label.id));
    } else {
      setSelectedLabels([...selectedLabels, label]);
    }
  };

  const handleSendWhatsAppAlert = async () => {
    setIsSendingNotification(true);
    setNotificationStatus('Enviando alerta via Netlify Function...');

    const res = await sendWhatsAppNotification(title, dueDate);
    setIsSendingNotification(false);

    if (res?.success) {
      setNotificationStatus('✅ Alerta do WhatsApp enviado/simulado com sucesso!');
    } else {
      setNotificationStatus('⚠️ Webhook/Função executada.');
    }
  };

  const handleTriggerN8n = async () => {
    setNotificationStatus('Disparando payload para n8n...');
    const res = await triggerN8nWebhook('card.manual_trigger', { card_id: card.id, title });
    setNotificationStatus(res?.message || '✅ Evento disparado para n8n!');
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Detalhes da Tarefa">
      <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
        {/* Title Input */}
        <div>
          <input
            type="text"
            className="input-field"
            style={{ fontSize: '1.2rem', fontWeight: 'bold' }}
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
        </div>

        {/* Labels Selection */}
        <LabelPicker
          availableLabels={availableLabels}
          selectedLabels={selectedLabels}
          onToggleLabel={handleToggleLabel}
        />

        {/* Due Date & Badges */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '14px', flexWrap: 'wrap' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Calendar size={16} color="var(--text-muted)" />
            <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Data Limite:</span>
            <input
              type="date"
              className="input-field"
              style={{ width: 'auto', padding: '4px 10px' }}
              value={dueDate}
              onChange={(e) => setDueDate(e.target.value)}
            />
          </div>
          {card.due_date && <DueDateBadge dueDate={card.due_date} isCompleted={card.is_completed} />}
        </div>

        {/* Description */}
        <div>
          <div style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-muted)', marginBottom: '6px', display: 'flex', alignItems: 'center', gap: '6px' }}>
            <AlignLeft size={14} />
            <span>Descrição Completa</span>
          </div>
          <textarea
            className="textarea-field"
            placeholder="Adicione detalhes, especificações ou observações sobre esta tarefa..."
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
        </div>

        {/* Checklists */}
        <ChecklistSection checklist={checklist} onUpdateChecklist={setChecklist} />

        {/* Attachments Upload Section */}
        <AttachmentSection
          cardId={card.id}
          attachments={attachments}
          onUpdateAttachments={setAttachments}
        />

        {/* External Triggers (n8n / WhatsApp) */}
        <div style={{ borderTop: '1px solid var(--border-color)', paddingTop: '14px' }}>
          <div style={{ fontSize: '0.8rem', fontWeight: 'bold', color: 'var(--text-dim)', marginBottom: '8px', textTransform: 'uppercase' }}>
            Ações de Automação Serverless
          </div>
          <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
            <button className="btn btn-secondary" onClick={handleSendWhatsAppAlert} disabled={isSendingNotification}>
              <Send size={14} color="#10b981" />
              <span>Notificar via WhatsApp</span>
            </button>
            <button className="btn btn-secondary" onClick={handleTriggerN8n}>
              <Send size={14} color="#f59e0b" />
              <span>Enviar para n8n</span>
            </button>
          </div>
          {notificationStatus && (
            <div style={{ marginTop: '8px', fontSize: '0.8rem', color: '#a5b4fc' }}>
              {notificationStatus}
            </div>
          )}
        </div>

        {/* Modal Actions */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid var(--border-color)', paddingTop: '16px' }}>
          <button className="btn btn-danger" onClick={() => onDeleteCard(card.id)}>
            <Trash2 size={16} />
            <span>Excluir Cartão</span>
          </button>
          <div style={{ display: 'flex', gap: '10px' }}>
            <button className="btn btn-secondary" onClick={onClose}>
              Cancelar
            </button>
            <button className="btn btn-primary" onClick={handleSave}>
              Salvar Alterações
            </button>
          </div>
        </div>
      </div>
    </Modal>
  );
};
