import { Handler } from '@netlify/functions';

/**
 * Netlify Function para disparo de mensagens e alertas no WhatsApp (via Evolution API / Meta Cloud API)
 */
export const handler: Handler = async (event, context) => {
  const headers = {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Headers': 'Content-Type, Authorization',
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    'Content-Type': 'application/json',
  };

  if (event.httpMethod === 'OPTIONS') {
    return { statusCode: 204, headers, body: '' };
  }

  if (event.httpMethod !== 'POST') {
    return {
      statusCode: 405,
      headers,
      body: JSON.stringify({ error: 'Método não permitido.' }),
    };
  }

  try {
    const body = event.body ? JSON.parse(event.body) : {};
    const { phone_number, message, card_title, due_date } = body;

    const whatsappApiUrl = process.env.WHATSAPP_API_URL;
    const whatsappApiKey = process.env.WHATSAPP_API_KEY;
    const targetPhone = phone_number || process.env.WHATSAPP_DEFAULT_RECIPIENT || '5511999999999';

    const formattedText = message || `🚨 *PaceOn Alerta de Tarefa*\n\n📌 *Tarefa:* ${card_title || 'Indefinida'}\n⏰ *Data de Entrega:* ${due_date ? new Date(due_date).toLocaleDateString('pt-BR') : 'Sem data'}\n\nPor favor, verifique o quadro no PaceOn.`;

    let apiResponse = null;

    if (whatsappApiUrl && whatsappApiKey) {
      // Disparo real via API externa (Evolution API / Meta API)
      const res = await fetch(whatsappApiUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'apikey': whatsappApiKey,
        },
        body: JSON.stringify({
          number: targetPhone,
          options: { delay: 1200, presence: 'composing' },
          textMessage: { text: formattedText },
        }),
      });
      apiResponse = await res.json();
    }

    return {
      statusCode: 200,
      headers,
      body: JSON.stringify({
        success: true,
        message: 'Notificação do WhatsApp agendada/enviada com sucesso.',
        recipient: targetPhone,
        content: formattedText,
        external_api: apiResponse ? 'Enviado para API' : 'Modo de simulação (configure WHATSAPP_API_URL no Netlify)',
      }),
    };
  } catch (error: any) {
    return {
      statusCode: 500,
      headers,
      body: JSON.stringify({ success: false, error: error.message }),
    };
  }
};
