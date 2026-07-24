import React, { useState } from 'react';
import { IntegrationSettings } from '../../types';
import { Modal } from '../UI/Modal';
import { triggerN8nWebhook } from '../../services/webhookService';
import { sendWhatsAppNotification } from '../../services/whatsappService';
import { Cpu, MessageSquare, Webhook, CheckCircle2, AlertCircle } from 'lucide-react';

interface AutomationSettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  settings: IntegrationSettings;
  onSaveSettings: (settings: IntegrationSettings) => void;
}

export const AutomationSettingsModal: React.FC<AutomationSettingsModalProps> = ({
  isOpen,
  onClose,
  settings,
  onSaveSettings,
}) => {
  const [n8nUrl, setN8nUrl] = useState(settings.n8n_webhook_url);
  const [whatsappPhone, setWhatsappPhone] = useState(settings.whatsapp_number);
  const [n8nEnabled, setN8nEnabled] = useState(settings.n8n_enabled);
  const [whatsappEnabled, setWhatsappEnabled] = useState(settings.whatsapp_enabled);
  const [notifyOverdue, setNotifyOverdue] = useState(settings.notify_on_overdue);

  const [testResult, setTestResult] = useState<string | null>(null);

  const handleSave = () => {
    onSaveSettings({
      n8n_webhook_url: n8nUrl.trim(),
      n8n_enabled: n8nEnabled,
      whatsapp_number: whatsappPhone.trim(),
      whatsapp_enabled: whatsappEnabled,
      notify_on_overdue: notifyOverdue,
      notify_on_new_card: settings.notify_on_new_card,
    });
    onClose();
  };

  const handleTestN8n = async () => {
    setTestResult('Enviando webhook de teste para n8n...');
    const res = await triggerN8nWebhook('test.ping', { message: 'PaceOn Webhook Connection Test' });
    if (res?.success) {
      setTestResult('✅ Conexão n8n testada com sucesso via Netlify Function!');
    } else {
      setTestResult('⚠️ Função acionada. Verifique se a URL do n8n está ativa.');
    }
  };

  const handleTestWhatsApp = async () => {
    setTestResult('Disparando notificação de teste para WhatsApp...');
    const res = await sendWhatsAppNotification('Tarefa de Teste PaceOn', new Date().toISOString(), whatsappPhone);
    if (res?.success) {
      setTestResult('✅ Alerta do WhatsApp enviado via Evolution API!');
    } else {
      setTestResult('⚠️ Função serverless executada em modo de teste.');
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Configuração de Integrações & Automações Serverless">
      <div style={{ display: 'flex', flexDirection: 'column', gap: '22px' }}>
        {/* n8n Section */}
        <div
          style={{
            background: 'rgba(15, 23, 42, 0.6)',
            padding: '16px',
            borderRadius: 'var(--radius-md)',
            border: '1px solid var(--border-color)',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '12px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <Webhook size={20} color="var(--accent-amber)" />
              <span style={{ fontWeight: 600, fontSize: '1rem', color: '#fff' }}>Integração n8n (Webhooks)</span>
            </div>
            <label style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer', fontSize: '0.85rem' }}>
              <input
                type="checkbox"
                checked={n8nEnabled}
                onChange={(e) => setN8nEnabled(e.target.checked)}
                style={{ accentColor: 'var(--primary)' }}
              />
              <span>Ativo</span>
            </label>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <label style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>URL do Webhook n8n (POST):</label>
            <input
              type="text"
              className="input-field"
              placeholder="https://n8n.seudominio.com/webhook/paceon-tasks"
              value={n8nUrl}
              onChange={(e) => setN8nUrl(e.target.value)}
            />
            <button className="btn btn-secondary" style={{ alignSelf: 'flex-start', marginTop: '6px' }} onClick={handleTestN8n}>
              <Cpu size={14} />
              <span>Testar Webhook n8n</span>
            </button>
          </div>
        </div>

        {/* WhatsApp Section */}
        <div
          style={{
            background: 'rgba(15, 23, 42, 0.6)',
            padding: '16px',
            borderRadius: 'var(--radius-md)',
            border: '1px solid var(--border-color)',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '12px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <MessageSquare size={20} color="var(--accent-emerald)" />
              <span style={{ fontWeight: 600, fontSize: '1rem', color: '#fff' }}>Notificações WhatsApp (Evolution API)</span>
            </div>
            <label style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer', fontSize: '0.85rem' }}>
              <input
                type="checkbox"
                checked={whatsappEnabled}
                onChange={(e) => setWhatsappEnabled(e.target.checked)}
                style={{ accentColor: 'var(--primary)' }}
              />
              <span>Ativo</span>
            </label>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <label style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Número de Destino (Com DDI e DDD):</label>
            <input
              type="text"
              className="input-field"
              placeholder="5511999999999"
              value={whatsappPhone}
              onChange={(e) => setWhatsappPhone(e.target.value)}
            />

            <label style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer', fontSize: '0.85rem', marginTop: '6px' }}>
              <input
                type="checkbox"
                checked={notifyOverdue}
                onChange={(e) => setNotifyOverdue(e.target.checked)}
                style={{ accentColor: 'var(--primary)' }}
              />
              <span>Notificar automaticamente quando um cartão estiver atrasado</span>
            </label>

            <button className="btn btn-secondary" style={{ alignSelf: 'flex-start', marginTop: '6px' }} onClick={handleTestWhatsApp}>
              <MessageSquare size={14} />
              <span>Testar Disparo WhatsApp</span>
            </button>
          </div>
        </div>

        {testResult && (
          <div style={{ padding: '10px 14px', background: 'rgba(99, 102, 241, 0.15)', borderRadius: 'var(--radius-sm)', border: '1px solid var(--primary)', fontSize: '0.85rem', color: '#a5b4fc', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <CheckCircle2 size={16} />
            <span>{testResult}</span>
          </div>
        )}

        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px', borderTop: '1px solid var(--border-color)', paddingTop: '16px' }}>
          <button className="btn btn-secondary" onClick={onClose}>
            Cancelar
          </button>
          <button className="btn btn-primary" onClick={handleSave}>
            Salvar Configurações
          </button>
        </div>
      </div>
    </Modal>
  );
};
