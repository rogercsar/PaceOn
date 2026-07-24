import { callNetlifyFunction } from './api';

export async function sendWhatsAppNotification(cardTitle: string, dueDate?: string | null, customPhone?: string) {
  return await callNetlifyFunction('whatsapp-notify', {
    method: 'POST',
    body: JSON.stringify({
      phone_number: customPhone,
      card_title: cardTitle,
      due_date: dueDate,
      message: `🔔 *Alerta PaceOn*\nA tarefa *"${cardTitle}"* requer sua atenção.`,
    }),
  });
}
