import { Handler } from '@netlify/functions';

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
    const { card_id, file_name, file_size, file_type, file_data } = body;

    if (!file_name || !file_data) {
      return {
        statusCode: 400,
        headers,
        body: JSON.stringify({ success: false, error: 'O nome do arquivo e o conteúdo base64 são obrigatórios.' }),
      };
    }

    const attachment = {
      id: `att_${Date.now()}`,
      card_id: card_id || null,
      name: file_name,
      size: file_size || 0,
      type: file_type || 'application/octet-stream',
      url: file_data, // Data URL ou URL do Supabase Storage
      created_at: new Date().toISOString(),
    };

    // Notificar o n8n sobre o arquivo anexado
    const n8nWebhookUrl = process.env.N8N_WEBHOOK_URL;
    if (n8nWebhookUrl) {
      try {
        await fetch(n8nWebhookUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            event: 'card.file_attached',
            timestamp: new Date().toISOString(),
            attachment: {
              id: attachment.id,
              card_id: attachment.card_id,
              name: attachment.name,
              size: attachment.size,
              type: attachment.type,
            },
          }),
        });
      } catch (err) {
        console.error('Erro ao notificar webhook n8n sobre o arquivo:', err);
      }
    }

    return {
      statusCode: 201,
      headers,
      body: JSON.stringify({
        success: true,
        message: 'Arquivo processado e anexado com sucesso!',
        attachment,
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
